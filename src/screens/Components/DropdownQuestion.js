import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useTranslation } from 'react-i18next';

const DropdownQuestion = ({ question, answers, language, handleInputChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { t } = useTranslation();

  const selectedOption = answers[question.question_id]?.answer;

  const handleSelect = (opt) => {
    handleInputChange(question.question_id, { answer: opt });
    setShowDropdown(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setShowDropdown(true)}
      >
        <Text style={styles.selectedText}>
          {language === 'en' ? (selectedOption?.name || t('select')) : (selectedOption?.name_k || t('select'))}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={showDropdown}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDropdown(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPressOut={() => setShowDropdown(false)}
        >
          <View style={styles.dropdown}>
            <FlatList
              data={question.options}
              keyExtractor={(item) => item.id?.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => handleSelect(item)}
                >
                  <Text style={styles.optionText}>{language === 'en' ? item.name : item.name_k}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default DropdownQuestion;

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    zIndex: 1,
  },
  dropdownButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  selectedText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  dropdown: {
    backgroundColor: '#fff',
    marginHorizontal: 30,
    borderRadius: 6,
    maxHeight: 200,
    padding: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
    flexDirection: 'row',
  },
  optionText: {
    fontSize: 16,
    color: '#000',
    alignSelf: 'center',
    flexShrink: 1,
    flexWrap: 'wrap',
  },
});
