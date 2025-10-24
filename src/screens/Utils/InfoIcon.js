import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import DeviceInfo from 'react-native-device-info';
import LinearGradient from 'react-native-linear-gradient'; // Importing LinearGradient
import { useTranslation } from 'react-i18next';

const InfoIcon = ({ isModalVisible, toggleModal }) => {
  const { t } = useTranslation(); // Hook to access translation
  const appVersion = DeviceInfo.getVersion();

  return (
    <View style={styles.container}>
      <Modal 
        isVisible={isModalVisible} 
        onBackdropPress={toggleModal}
        backdropOpacity={0.7} // Dimming effect for the backdrop
        animationIn="fadeIn"
        animationOut="fadeOut"
      >
        <LinearGradient 
          colors={['#ffffff', '#f0f4f7']} 
          style={styles.modalContent}
          start={{ x: 0, y: 0 }} 
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.title}>{t('app_info')}</Text>
          <Text style={styles.text}>{t('app_ver')} : <Text style={styles.boldText}>{appVersion}</Text></Text>
          <Text style={styles.text}>{t('footerLineOne')}</Text>
          <Text style={styles.text}>{t('footerLineTwo')}</Text> 
          
          <TouchableOpacity onPress={toggleModal} style={styles.closeButton} activeOpacity={0.8}>
            <LinearGradient 
              colors={['#5981A6', '#4b738c']} 
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }} 
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.closeButtonText}>{t('close')}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </LinearGradient>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalContent: {
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000', // Adding shadow for elevation
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#285b90',
    marginBottom: 15,
    textDecorationLine: 'underline',
  },
  text: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
    textAlign: 'center', // Center-align text
    lineHeight: 22,
  },
  boldText: {
    fontWeight: 'bold',
    color: '#285b90',
  },
  closeButton: {
    marginTop: 20,
    borderRadius: 25,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default InfoIcon;
