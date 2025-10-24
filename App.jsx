import { enableScreens } from 'react-native-screens';
enableScreens();

import { 
  StyleSheet, 
  View, 
  Text, 
  PermissionsAndroid, 
  AppState, 
  Modal, 
  TouchableOpacity, 
  Linking,
  BackHandler,
  NativeModules,
  Platform
} from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import AppNavigator from './src/screens/Navigations/AppNavigator';
import NetInfo from '@react-native-community/netinfo';
import CustomStatusBar from './src/screens/Utils/CustomStatusBar';

const App = () => {
  const [isConnected, setIsConnected] = useState(null);
  const [shouldRedirectToLogin, setShouldRedirectToLogin] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const appState = useRef(AppState.currentState);
  const comingFromSettings = useRef(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      if (!state.isConnected) {
        setWasOffline(true);
        setShouldRedirectToLogin(false);
      } else if (wasOffline) {
        setShouldRedirectToLogin(true);
        setShowSnackbar(true);
        setTimeout(() => setShowSnackbar(false), 4000);
        setWasOffline(false);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [wasOffline, isConnected]);

  // useEffect(() => {
  //   // Initial permission check
  //   checkPermissions();

  //   const handleAppStateChange = async (nextAppState) => {
  //     console.log('App state changed from', appState.current, 'to', nextAppState);
      
  //     if (nextAppState === 'active') {
  //       // App came to foreground
  //       if (comingFromSettings.current) {
  //         comingFromSettings.current = false;
  //         const werePermissionsRevoked = await checkPermissions();
  //         if (werePermissionsRevoked) {
  //           setShowPermissionModal(true);
  //         }
  //       } else {
  //         await checkPermissions();
  //       }
  //     }

  //     appState.current = nextAppState;
  //   };

  //   const subscription = AppState.addEventListener('change', handleAppStateChange);

  //   return () => {
  //     subscription.remove();
  //   };
  // }, []);

  // useEffect(() => {
  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     async () => {
  //       if (comingFromSettings.current) {
  //         const werePermissionsRevoked = await arePermissionsRevoked();
  //         if (werePermissionsRevoked) {
  //           setShowPermissionModal(true);
  //           return true; // Prevent default back behavior
  //         }
  //       }
  //       return false;
  //     }
  //   );

  //   return () => backHandler.remove();
  // }, []);

  // const arePermissionsRevoked = async () => {
  //   try {
  //     const cameraPermission = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
  //     const locationPermission = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
  //     return !cameraPermission || !locationPermission;
  //   } catch (error) {
  //     console.error('Error checking permissions:', error);
  //     return false;
  //   }
  // };

  // const checkPermissions = async () => {
  //   try {
  //     const permissionsRevoked = await arePermissionsRevoked();
  //     if (permissionsRevoked) {
  //       setShowPermissionModal(true);
  //     }
  //     return permissionsRevoked;
  //   } catch (error) {
  //     console.error('Error checking permissions:', error);
  //     return false;
  //   }
  // };

  // const restartApp = () => {
  //   if (Platform.OS === 'android') {
  //     NativeModules.DevSettings.reload();
  //   }
  // };

  // const openAppSettings = async () => {
  //   comingFromSettings.current = true;
  //   setShowPermissionModal(false);
  //   await Linking.openSettings();
  // };

  // const handleExitApp = () => {
  //   setShowPermissionModal(false);
  //   // BackHandler.exitApp();
  // };

  return (
    <View style={[styles.container, !isConnected && { paddingBottom: 20 }]}>
      <CustomStatusBar backgroundColor="#92b5d6" barStyle="light-content" />

      {!isConnected &&  
        <View style={[styles.offlineBanner, { backgroundColor: 'red' }]}>
          <Text style={styles.offlineText}>You are Offline..</Text>
        </View>
      }
      
      {showSnackbar && 
        <View style={[styles.offlineBanner, { backgroundColor: 'green' }]}>
          <Text style={styles.offlineText}>You are online now..</Text>
        </View>
      }

      {/* Permission Modal */}
      {/* <Modal
        animationType="slide"
        transparent={true}
        visible={showPermissionModal}
        onRequestClose={() => setShowPermissionModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Permission Required</Text>
            <Text style={styles.modalMessage}>
              The app requires camera and location permissions to function properly. 
              Please enable them in settings to continue using the app.
            </Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[styles.modalButton, { backgroundColor: '#e0e0e0' }]} 
                onPress={handleExitApp}
              >
                <Text style={[styles.buttonText, { color: '#333' }]}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, { backgroundColor: '#007bff' }]} 
                onPress={openAppSettings}
              >
                <Text style={styles.buttonText}>Open Settings</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal> */}

      <AppNavigator shouldRedirectToLogin={shouldRedirectToLogin}/>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  offlineBanner: {
    width: '100%',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 1000,
  },
  offlineText: {
    color: 'white',
    fontWeight: 'light',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
    lineHeight: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginHorizontal: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});