import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, FlatList, SafeAreaView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTranslation } from 'react-i18next';
import { Menu, Provider } from 'react-native-paper';
import InfoIcon from '../Utils/InfoIcon';


const HomeScreenPresentation = ({ username, employeed_name, menuList, handleMenuPressQuickLinks, onMenuPress, toggleLanguage, 
  currentLanguage, visible, setVisible ,isInfoVisible, setInfoVisible, openMenu, closeMenu }) => {
    
  const numColumns = 3;
  const { t } = useTranslation();

  const toggleInfoModal = () => {
    setInfoVisible(!isInfoVisible);
    setVisible(false);
  }

  const colors = ['#FF5733', '#33FF57', '#3357FF', '#F4C542', '#D94F6F', '#5D4F8C'];

  const getColorForIndex = (index) => {
    return colors[index % colors?.length];
  };

  useEffect(() => {
    setVisible(false);
  }, []);

  const renderMenuItem = ({ item, index }) => {
    const menuIcons = {
      11: require('../../Asset/images/Daily_Meal.png'),
      8: require('../../Asset/images/Inspection.png'),
      3: require('../../Asset/images/Food_Inventory.png'),
    };
    const menuName = currentLanguage === 'en' ? item.menu_ename : item.menu_kname || 'N/A';
    const backgroundColor = getColorForIndex(index);

    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => handleMenuPressQuickLinks(item)}
      >
          <View style={[styles.avatar, { backgroundColor }]}>
            {/* <Text style={styles.avatarText}>{menuName.charAt(0).toUpperCase()}</Text> */}
            <Image
              source={menuIcons[item.menu_id] || "NA"}
              style={{ width: 30, height: 30, resizeMode: 'contain' }}
            />
          </View>

        <View style={styles.textContainer}>
          <Text style={styles.cardText} numberOfLines={2} ellipsizeMode="tail">
            {menuName}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const formatData = (data, numColumns) => {
    const numberOfFullRows = Math.floor(data?.length / numColumns);

    let numberOfElementsLastRow = data?.length - (numberOfFullRows * numColumns);
    while (numberOfElementsLastRow !== numColumns && numberOfElementsLastRow !== 0) {
      data.push({ key: `blank-${numberOfElementsLastRow}`, empty: true });
      numberOfElementsLastRow++;
    }

    return data;
  };

  return (
    <Provider>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuIcon} onPress={onMenuPress}>
            <Icon name="menu-outline" size={30} color="#fff" />
          </TouchableOpacity>

          <Menu
            visible={visible}
            onDismiss={closeMenu}
            anchor={
              <TouchableOpacity onPress={openMenu}>
                <Icon name="ellipsis-vertical-outline" size={24} color="#fff" />
              </TouchableOpacity>
            }
          >
            <Menu.Item
              onPress={toggleLanguage}
              title={currentLanguage === 'en' ? 'ಕನ್ನಡ' : 'English'}
            />

            <Menu.Item onPress={toggleInfoModal} title={t('info')} />
          </Menu>
        </View>

        <View style={styles.hostelInfoContainer}>
          <View style={[styles.hostelCodeCard, {alignSelf: 'flex-end', padding: 5}]}>
            <Text style={styles.hostelInfoText}>
              {t('user')}  : <Text style={styles.hostelCode}> {employeed_name}</Text>
            </Text>
          </View>
        </View>

        <View style={{ backgroundColor: '#ffe4ff', borderRadius: 15, margin: 15 }}>
          <FlatList
            data={formatData(menuList, numColumns)}
            keyExtractor={(item) => item.menu_id?.toString() || item.key}
            renderItem={({ item, index }) => {
              if (item.empty) {
                return <View style={[styles.card, styles.invisible]} />;
              }
              return renderMenuItem({ item, index });
            }}
            numColumns={numColumns}
            contentContainerStyle={styles.menuList}
            columnWrapperStyle={styles.columnWrapper}
          />
        </View>

        <InfoIcon isModalVisible={isInfoVisible} toggleModal={toggleInfoModal} />
      </SafeAreaView>
    </Provider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    marginTop: 10,
    backgroundColor: '#183856',
    padding: 15,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuIcon: {
    padding: 10,
  },
  hostelInfoContainer: {
    padding: 10,
  },
  hostelCodeCard: {
    backgroundColor: '#f7eeed',
    paddingLeft: 10,
    borderRadius: 8,
    shadowColor: '#000',
  },
  hostelInfoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  hostelCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#44bcd8',
  },
    card: {
      backgroundColor: '#ffe4ff',
      padding: 10,
      margin: 10,
      borderRadius: 50,
      flex: 1,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-start',
      height: 120,
      width: 100,
    },
    avatar: {
      height: 50,
      width: 50,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 5,
    },
    avatarText: {
      color: '#fff',
      fontSize: 18,
      fontWeight: 'bold',
      textAlign: 'center',
    },
    textContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 5,
    },
    cardText: {
      fontSize: 12,
      fontWeight: '500',
      color: '#333',
      textAlign: 'center',
      lineHeight: 18,
      flexShrink: 1,
    },
  
  invisible: {
    backgroundColor: 'transparent',
  },
  menuList: {
    paddingHorizontal: 10,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
});

export default HomeScreenPresentation;