import React, {useEffect, useState} from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import QuickLinkCard from './QuickLinkCard';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QuickLinksData = (props) => {
  const ChangeLanguage = AsyncStorage.getItem('appLanguage');
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [ChangeLanguage]);

  const renderItem = ({ item }) => (
    <QuickLinkCard
      group_id={item.group_id}
      text={language === 'en' ? item.group_name : item.group_name_k}
      onPress={() => {
        props.setSelectedGroupId(item.group_id)
        props.handlePress(item.group_id);
      }}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={props.groupList}
        renderItem={renderItem}
        keyExtractor={(item) => item.group_id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderRadius: 10,
  },
});

export default QuickLinksData;
