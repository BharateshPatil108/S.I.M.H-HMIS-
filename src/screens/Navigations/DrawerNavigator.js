import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreenContainer from "../Container/HomeScreenContainer";
import CustomDrawerContent from '../Components/CustomDrawerContent';
import { useTranslation } from 'react-i18next';

const Drawer = createDrawerNavigator();

const DrawerNavigator = ({ menuList }) => {
  const { t } = useTranslation();

  return (
    <Drawer.Navigator
      initialRouteName="HomeScreen"
      drawerContent={(props) => <CustomDrawerContent {...props} menuList={menuList} />}
    >
      <Drawer.Screen 
        name="HomeScreen" 
        component={HomeScreenContainer} 
        options={{ headerShown: false }} 
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
