import {
  Alert,
  BackHandler,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
  StatusBar, 
} from 'react-native';
import React, {useEffect} from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import DepartmentUserLoginContainer from './Container/DepartmentUserLogin';
import VendorLoginContainer from '../Container/VendorLoginContainer';
import CustomStatusBar from '../Utils/CustomStatusBar';

const Tab = createMaterialTopTabNavigator();
const {width} = Dimensions.get('window');
const TabNavigator = () => {
  useEffect(() => {
    const backAction = () => {
      Alert.alert('Hold on!', 'Are you sure you want to exit?', [
        {text: 'cancel', onPress: () => null, style: 'cancel'},
        {text: 'YES', onPress: () => BackHandler.exitApp()},
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  return (
    <View style={styles.container}>
      <CustomStatusBar backgroundColor="#183856" barStyle="light-content" />
      <View style={styles.header}>
        <Image
          source={require('../Asset/images/gvtlogo.png')} // Replace with your logo URL
          style={styles.logo}
        />
        <Text style={styles.title}>Nilaya</Text>
      </View>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#000',
          tabBarLabelStyle: {fontSize: 16 , fontStyle: 'italic'},
          tabBarStyle: {backgroundColor: '#537ca8'},
          tabBarInactiveTintColor: '#fff',
          tabBarIndicatorStyle: {backgroundColor: '#fff'},
        }}>
        <Tab.Screen 
          name="Department User"
          component={DepartmentUserLoginContainer}
        />
        <Tab.Screen name="Vendor" component={VendorLoginContainer} />
      </Tab.Navigator>
    </View>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight, // Add padding to avoid overlap with the status bar
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#255383', // Adjust the background color as needed
  },
  logo: {
    width: 80, // Adjust the width of the logo as needed
    height: 80, // Adjust the height of the logo as needed
    marginTop: 20,
  },
  title: {
    fontSize: 20, // Adjust the font size of the title as needed
    fontWeight: 'bold',
    color: '#fff',
    paddingStart: 10,
    paddingBottom: 10,
  },
});
