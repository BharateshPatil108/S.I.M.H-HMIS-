import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useUser } from '../Utils/UserProvider';

const CustomDrawerContent = (props) => {
  const { t } = useTranslation();
  const navigationForNext = useNavigation();
  const [menuList, setMenuList] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [openSubMenuId, setOpenSubMenuId] = useState(null);
  const [openGroupId, setOpenGroupId] = useState(null);
  const [language, setLanguage] = useState('en'); 
  const {
      setUsernameContext,
      setDesignationId,
      setDesignationName,
      setDesignation_kName,
      setUser_post_id,
      setUser_post_name,
      setEmployeed_id,
      setEmployeed_name,
      setEmployeed_KGID_number,
      setEmployee_posting_id,
      setDistrict_Id,
      setDistrict_Name,
      setDept_Name,
      setDept_Id,
      setTaluk_Id,
      setHostel_Id,
      setToken,
      setLevel_id,
      setTaluk_Name,
      setLogInState,
    } = useUser();

  const ChangeLanguage = AsyncStorage.getItem('appLanguage')

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [ChangeLanguage]);

  const handleProfileBtnPress =() => {
    props.navigation.closeDrawer();
    navigationForNext.navigate('Profile');
  };

  useEffect(() => {
    const fetchMenuList = async () => {
      try {
        const value = await AsyncStorage.getItem('menuList');
        if (value !== null) {
          const storedMenuList = JSON.parse(value);
          setMenuList(storedMenuList);
        }
      } catch (error) {
        // console.log('Failed to retrieve menu list from AsyncStorage', error);
      }
    };

    fetchMenuList();
  }, []);

  const toggleMenu = (menuId) => {
    if (openMenuId === menuId) {
      setOpenMenuId(null);
      setOpenSubMenuId(null); // Close all submenus
      setOpenGroupId(null);   // Close all nested submenus
    } else {
      setOpenMenuId(menuId);
      setOpenSubMenuId(null);
      setOpenGroupId(null);
    }
  };

  const toggleSubMenu = (subMenuId) => {
    if (openSubMenuId === subMenuId) {
      setOpenSubMenuId(null);
    } else {
      setOpenSubMenuId(subMenuId);
    }
  };

  const toggleGroup = (groupId) => {
    if (openGroupId === groupId) {
      setOpenGroupId(null);
    } else {
      setOpenGroupId(groupId);
    }
  };

  const handleLogout = () => {
    setLogInState(false);
    setUsernameContext('');
    setDesignationId(null);
    setDesignationName('');
    setDesignation_kName('');
    setUser_post_id(null);
    setUser_post_name('');
    setEmployeed_id(null);
    setEmployeed_name('');
    setEmployeed_KGID_number(null);
    setEmployee_posting_id(null);
    setDistrict_Id(null);
    setDistrict_Name('');
    setDept_Name('');
    setDept_Id(null);
    setTaluk_Id(null);
    setTaluk_Name('');
    setHostel_Id(null);
    setToken('');
    setLevel_id('');
    AsyncStorage.setItem('userToken', '');
    
    navigationForNext.navigate('AuthStack', { screen: 'LoginScreen' });
  };

  const renderDeepSubMenu = (subMenus) => {
    return subMenus?.map((subMenu) => (
      <TouchableOpacity
        key={subMenu.sub_Menu_id}
        style={styles.deepSubMenu}
        onPress={navigateToScreen}
      >
        <Text style={styles.deepSubMenuText}>{subMenu.sub_Menu_ename}</Text>
      </TouchableOpacity>
    ));
  };

  const renderSubMenu = (subMenus) => {
    return subMenus?.map((subMenu) => {
      const hasNestedMenus = subMenu.sub_menu_group?.length > 0 || subMenu.sub_Menu_Responce_List?.length > 0;
      const navigateToScreen = () => {
        switch (subMenu.sub_Menu_id) {
          case 1: 
            navigationForNext.navigate('Daily Meal Report');
            break;
          case 2: 
            navigationForNext.navigate('Kitchen Cleanliness Report');
            break;
          case 3: 
            navigationForNext.navigate('Submit Hostel Inspection Report');
            break;
          case 4:
            navigationForNext.navigate('List of Hostel Inspection Report');
            break;
          case 5:
            navigationForNext.navigate('Food Inventory Stock Details');
            break;
          default: 
              // console.log(`No component found for ${subMenu.sub_Menu_id}`);
            return;
        }
      };

      return (
        <View key={subMenu.sub_Menu_id}>
          <TouchableOpacity
            style={styles.subMenu}
            onPress={() => {
              if (hasNestedMenus) {
                toggleSubMenu(subMenu.sub_Menu_id);
              } else {
                navigateToScreen();
              }
            }}
          >
            <Text style={styles.subMenuText}>{language === 'en' ? subMenu.sub_Menu_ename : subMenu.sub_Menu_kname}</Text>
            {hasNestedMenus && (
              <Icon
                name={openSubMenuId === subMenu.sub_Menu_id ? 'chevron-up' : 'chevron-down'}
                size={10}
                color="#000"
              />
            )}
          </TouchableOpacity>
          {hasNestedMenus && openSubMenuId === subMenu.sub_Menu_id && (
            <View>
              {subMenu.sub_Menu_Responce_List && renderDeepSubMenu(subMenu.sub_Menu_Responce_List)}
              {subMenu.sub_menu_group && subMenu.sub_menu_group?.map((group) => (
                <View key={group.group_id} style={styles.groupContainer}>
                  <TouchableOpacity
                    style={styles.groupHeader}
                    onPress={() => toggleGroup(group.group_id)}
                  >
                    <Text style={styles.groupTitle}>{language === 'en' ? group.group_ename : group.group_kname}</Text>
                    {group.sub_menu && (
                      <Icon
                        name={openGroupId === group.group_id ? 'chevron-up' : 'chevron-down'}
                        size={20}
                        color="#000"
                      />
                    )}
                  </TouchableOpacity>
                  {openGroupId === group.group_id && (
                    <View style={styles.groupContent}>
                      {renderSubMenu(group.sub_menu)}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
      );
    });
  };

  const renderMenu = (menus) => {
    return menus?.map((menu) => (
      <View key={menu.menu_id} style={styles.card}>
        <TouchableOpacity
          style={styles.menuHeader}
          onPress={() => toggleMenu(menu.menu_id)}
        >
          <Text style={styles.menuTitle}>{language === 'en' ? menu.menu_ename : menu.menu_kname}</Text>
          <Icon
            name={openMenuId === menu.menu_id ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#000"
          />
        </TouchableOpacity>
        {openMenuId === menu.menu_id && (
          <View>
            {menu.sub_Menu_Responce_List && renderSubMenu(menu.sub_Menu_Responce_List)}
            {menu.sub_menu_group && menu.sub_menu_group?.map((group) => (
              <View key={group.group_id} style={styles.groupContainer}>
                <TouchableOpacity
                  style={styles.groupHeader}
                  onPress={() => toggleGroup(group.group_id)}
                >
                  <Text style={styles.groupTitle}>{language === 'en' ? group.group_ename : group.group_kname}</Text>
                  {group.sub_menu && (
                    <Icon
                      name={openGroupId === group.group_id ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color="#000"
                    />
                  )}
                </TouchableOpacity>
                {openGroupId === group.group_id && (
                  <View style={styles.groupContent}>
                    {renderSubMenu(group.sub_menu)}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}
      </View>
    ));
  };

  return (
    <DrawerContentScrollView {...props} style={styles.drawerContent}>
      <View style={styles.headerContainer}>
        <TouchableOpacity 
          style={styles.profileContainer} 
          onPress={handleProfileBtnPress} 
        >
          <MaterialCommunityIcons name="account-circle-outline" size={50} color="#6200EE" />
          <Text style={styles.profileText}>{t('profile')}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logoutText}>{t('log_out')}</Text>
        </TouchableOpacity>
      </View>

      {/* Menu List */}
      {menuList?.length > 0 ? renderMenu(menuList) : <Text style={styles.noMenuText}>No Menu Available</Text>}
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  drawerContent: {
    backgroundColor: '#F0F4F8',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f7f7f7',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  profileContainer: {
    alignItems: 'center',
  },
  profileText: {
    fontSize: 16,
    color: '#9878DD',
    fontWeight: 'bold',
    lineHeight: 25,
    marginTop: 5,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF0000',
  },
  noMenuText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#666',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 8,
    elevation: 5,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    height: 30,
  },
  subMenu: {
    padding: 10,
    paddingLeft: 20,
  },
  subMenuText: {
    fontSize: 14,
    color: '#666',
    height: 35,
  },
  deepSubMenu: {
    paddingLeft: 30,
  },
  deepSubMenuText: {
    fontSize: 12,
    color: '#666',
    height: 35,
  },
  groupContainer: {
    marginTop: 5,
    paddingLeft: 10,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 5,
    marginBottom: 5,
  },
  groupTitle: {
    fontSize: 14,
    color: '#000',
    fontWeight: 'bold',
  },
  groupContent: {
    paddingLeft: 10,
  },
});

export default CustomDrawerContent;
