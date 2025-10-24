
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, BackHandler } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';

const InternetDisconnected = () => {
  const [isConnected, setIsConnected] = useState(true); // Assuming initially connected
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkInternetConnection = async () => {
      const isConnected = await NetInfo.fetch().then(state => state.isConnected);
      setIsConnected(isConnected);
      setLoading(false);
    };

    checkInternetConnection();

    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleTryAgain = () => {
    setLoading(true);
    NetInfo.fetch().then(state => {
      setIsConnected(state.isConnected);
      setLoading(false);
      if (state.isConnected) {
        resubmitOfflineData();
        setTimeout(() => {
          setIsConnected(true);
        }, 500);
      } else {
        BackHandler.exitApp();
      }
    });
  };

  // Function to Resubmit Offline Data
  const resubmitOfflineData = async () => {
      try {
          const storedData = await AsyncStorage.getItem('offlineSubmissions');
          if (storedData) {
              const dataQueue = JSON.parse(storedData);
              for (const data of dataQueue) {
                  await submitData(data);
              }
              await AsyncStorage.removeItem('offlineSubmissions'); // Clear stored data after success
          }
      } catch (error) {
          // console.log("Error resubmitting offline data:", error);
      }
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <Text>Loading...</Text>
      ) : (
        <>
          {!isConnected && (
            <View style={styles.container}>
         <Image
          source={require('../../Asset/images/noInternet.png')}
          style={styles.image}
        />
        <Text style={styles.text}>No Internet Connection</Text>
        <Text style={styles.subtext}>Please check your internet connection and try again.</Text>
        <View style={styles.tryAgainBtnStyle}>
        <TouchableOpacity onPress={handleTryAgain}>
          <Text style={styles.buttonText}>Try Again!</Text>
        </TouchableOpacity>
        </View>
      </View>
          ) }
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
      container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#fff', 
    },
    image: {
      width: 200,
      height: 200,
      resizeMode: 'contain',
      marginBottom: 20,
    },
    text: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 10,
    },
    subtext: {
      fontSize: 16,
      textAlign: 'center',
      paddingHorizontal: 20,
    },
    tryAgainBtnStyle: {
      backgroundColor: '#4CAF50',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 24,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    // textTransform: 'uppercase',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default InternetDisconnected;
