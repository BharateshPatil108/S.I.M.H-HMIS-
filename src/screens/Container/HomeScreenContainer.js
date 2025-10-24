import React, { useEffect, useState, useCallback  } from 'react';
import {BackHandler, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import HomeScreenPresentation from '../Presentational/HomeScreenPresentation';
import { useUser } from '../Utils/UserProvider';
import i18n from '../Utils/i18n';
import { useTranslation } from 'react-i18next';

const HomeScreenContainer = () => {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const { username, employeed_name, user_post_id, user_post_name } = useUser();
  const [menuList, setMenuList] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [visible, setVisible] = useState(false);
  const [isInfoVisible, setInfoVisible] = useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);
  
     const toggleLanguage = async () => {
      const newLanguage = currentLanguage === 'en' ? 'kn' : 'en';
      i18n.changeLanguage(newLanguage);
      setCurrentLanguage(newLanguage);
      await AsyncStorage.setItem('appLanguage', newLanguage);
      setVisible(false);
    };

    useFocusEffect(
      useCallback(() => {
        const backAction = () => {
          Alert.alert('',t('exit'),[
            {
              text: t('cancel'),
              onPress: () => null,
              style: 'cancel',
            },
            { text: t('yes'), onPress: () => BackHandler.exitApp() },
          ]);
          return true;
        };
  
        const backHandler = BackHandler.addEventListener(
          'hardwareBackPress',
          backAction
        );
  
        return () => backHandler.remove();
      }, [])
    );

    useEffect(() => {
      const loadLanguagePreference = async () => {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');
        if (savedLanguage) {
          await i18n.changeLanguage(savedLanguage);
          setCurrentLanguage(savedLanguage);
        }
      };
      loadLanguagePreference();
    }, []);

  useEffect(() => {
    const loadMenuList = async () => {
      try {
        const storedMenuList = await AsyncStorage.getItem('menuList');
        if (storedMenuList !== null) {
          setMenuList(JSON.parse(storedMenuList));
          // console.log('Menu list retrieved successfully');
        } else {
          // console.log('No menu list found in AsyncStorage');
        }
      } catch (error) {
        // console.log('Failed to retrieve menu list from AsyncStorage', error);
      }
    };

    loadMenuList();
  }, []);

  const handleMenuPress = () => {
    navigation.openDrawer();
};

  const handleMenuPressQuickLinks = (menu) => {
  
    if (menu.sub_menu_group?.length > 0) {
      navigation.navigate('SubmenuScreen', { menu });
    } else {
      navigation.navigate('SubmenuScreen', { menu });
    }
  };

  return (
    <HomeScreenPresentation 
      username={username}
      employeed_name= {user_post_name}
      menuList={menuList}
      menuListDummy={menuList}
      onMenuPress={handleMenuPress}
      handleMenuPressQuickLinks={handleMenuPressQuickLinks}
      toggleLanguage={toggleLanguage}
      currentLanguage={currentLanguage}
      setCurrentLanguage={setCurrentLanguage}
      visible = {visible}
      setVisible = {setVisible}
      isInfoVisible = {isInfoVisible}
      setInfoVisible = {setInfoVisible}
      openMenu={openMenu}
      closeMenu={closeMenu}
    />
  );
};

export default HomeScreenContainer;
