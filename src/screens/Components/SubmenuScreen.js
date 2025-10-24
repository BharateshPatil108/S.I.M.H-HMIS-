import React, { useState, useEffect } from 'react';
import { FlatList, TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SubmenuScreen = ({ route }) => {
  const { menu } = route.params;
  const [openSubmenuId, setOpenSubmenuId] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigation = useNavigation();

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setCurrentLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, []);

  const handleSubmenuPress = (submenu) => {
    const id = submenu.group_id || submenu.sub_Menu_id;
    setOpenSubmenuId(prevId => (prevId === id ? null : id));
    if (!submenu.sub_menu || submenu.sub_menu?.length === 0) {
      handleNavigate(submenu.sub_Menu_id);
    }
  };

  const handleNavigate = (sub_Menu_id) => {
    switch (sub_Menu_id) {
      case 1: 
        navigation.navigate('Daily Meal Report');
        break;
      case 2: 
        navigation.navigate('Kitchen Cleanliness Report');
        break;
      case 3: 
        navigation.navigate('Submit Hostel Inspection Report');
        break;
      case 4:
        navigation.navigate('List of Hostel Inspection Report');
        break;
      case 5:
        navigation.navigate('Food Inventory Stock Details');
        break;
      default:
        // console.log(`No component found for ${sub_Menu_id}`);
    }
  };

  const renderSubmenu = ({ item }) => {
    const id = item.group_id || item.sub_Menu_id;
    const isOpen = openSubmenuId === id;
    const displayText = currentLanguage === 'kn' ? item.group_kname || item.sub_Menu_kname : item.group_ename || item.sub_Menu_ename;

    return (
      <View>
        <TouchableOpacity style={styles.card} onPress={() => handleSubmenuPress(item)}>
          <Text style={styles.cardText}>{displayText}</Text>
          {item.sub_menu && item.sub_menu?.length > 0 && (
            <Icon name={isOpen ? 'chevron-up-outline' : 'chevron-down-outline'} size={24} color="#333" />
          )}
        </TouchableOpacity>
        {isOpen && item.sub_menu && item.sub_menu?.length > 0 && (
          <FlatList
            data={item.sub_menu}
            keyExtractor={(subItem) => subItem.sub_Menu_id.toString()}
            renderItem={({ item: subItem }) => (
              <TouchableOpacity
                style={styles.submenuItem}
                onPress={() => {
                  if (subItem.sub_menu && subItem.sub_menu?.length > 0) {
                    handleSubmenuPress(subItem);
                  } else {
                    handleNavigate(subItem.sub_Menu_id);
                  }
                }}
              >
                <Text style={styles.submenuText}>
                  {currentLanguage === 'kn' ? subItem.sub_Menu_kname : subItem.sub_Menu_ename}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
    );
  };

  const dataToDisplay = menu.sub_menu_group?.length > 0 ? menu.sub_menu_group : menu.sub_Menu_Responce_List;

  return (
    <View style={styles.container}>

      <LinearGradient
        colors={['#f7f4ef', '#daeeef', '#b6e7ec']}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        <FlatList
          data={dataToDisplay}
          keyExtractor={(item) => item.group_id?.toString() || item.sub_Menu_id?.toString()}
          renderItem={renderSubmenu}
        />
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
  },
  card: {
    backgroundColor: '#F3E0DF',
    padding: 10,
    marginVertical: 5,
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    alignSelf: 'center',
    lineHeight: 30,
  },
  submenuItem: {
    paddingLeft: 20,
    paddingVertical: 10,
    backgroundColor: '#E6DDDD',
    borderRadius: 5,
    marginVertical: 5,
  },
  submenuText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 30,
  },
});

export default SubmenuScreen;
