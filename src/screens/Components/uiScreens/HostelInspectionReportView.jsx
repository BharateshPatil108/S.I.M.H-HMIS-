import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  TouchableWithoutFeedback,
  ScrollView,
  ActivityIndicator,
  TextInput
} from 'react-native';
import LineDotsLoader from '../LineDotsLoader';
import { useTranslation } from 'react-i18next';
import ImageViewer from 'react-native-image-zoom-viewer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HostelInspectionReportView = (props) => {
  const { t } = useTranslation();
  const [language, setLanguage] = useState('en'); 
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

  const showImageModal = (imagePath) => {
    props.setViewMode('view');
    props.setPath(imagePath);
    props.setIsImgVisible(true);
  };

  const handleDownloadFile = (item) => {
    if (!item.output_upload_file) return;
    props.setDownloadMode('download');
    props.setIsDownloading(true);
    props.setDownloadingQuestionId(item.question_id);
    props.setPath(item.output_upload_file);
  };

  const closeModal = () => {
    props.setIsImgVisible(false);
    props.setUploadedPhotoUri(null);
  };

  const renderOptions = (item) => {
    const { answer, answerOptions } = item;
    
    if (!answerOptions || answerOptions?.length === 0) return null;

    return (
      <View style={styles.optionsContainer}>
        {answerOptions.map((option, idx) => {
          const optionText = language === 'en' ? option.name : option.name_k;
          
          return (
            <View key={idx} style={styles.optionItem}>
              <View style={[
                styles.optionBullet,
                styles.selectedOptionBullet
              ]}>
                <Icon name="check" size={14} color="white" />
              </View>
              <Text style={styles.optionText}>{optionText}</Text>
            </View>
          );
        })}
      </View>
    );
  };

  const isImageFile = (filePath) => {
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];
    const extension = filePath?.split('.').pop()?.toLowerCase();
    return imageExtensions.includes(extension);
  };

  const renderAnswer = (item) => {
    const { answer, answer_type_id, answerOptions } = item;
    
    switch(answer_type_id) {
      case 2: // Text
        return <Text style={styles.answerText}>{answer}</Text>;
      
      case 3: // Single Select
      return (
        answerOptions?.map(option => (
           <View key={option.id} style={styles.optionItem}>
              <View style={[
                styles.singleSelect,
                styles.selectedSingleBullet
              ]}>
                <Icon name="check" size={16} color="#094e85" />
              </View>
              <Text style={styles.optionText}>{language === 'en' ? option.name : option.name_k}</Text>
            </View>
        ))
      )

      case 4: // Multi Select
        return renderOptions(item);
      
      case 5: // DateTime
        return <Text style={styles.answerText}>{answer}</Text>;
      
      case 6: // Yes/No
        if (answer === 'Yes') {
          return <Text style={styles.answerYes}>{t('yes')}</Text>;
        } else if (answer === 'ಹೌದು'){
          return <Text style={styles.answerYes}>{t('yes')}</Text>;
        }
        if (answer === 'No') {
          return <Text style={styles.answerNo}>{t('no')}</Text>;
        } else if (answer === 'ಇಲ್ಲ') {
          return <Text style={styles.answerNo}>{t('no')}</Text>;
        }
        return <Text style={styles.answerText}>{answer}</Text>;
      
      default:
        return <Text style={styles.answerText}>{answer}</Text>;
    }
  };

  const renderFileAttachment = (item) => {
    const { output_capture_photo, output_upload_file } = item;
    
    return (
      <View style={styles.attachmentsRow}>
        {output_capture_photo && (
          <TouchableOpacity
            style={[styles.viewImageButton, props.downloadingQuestionId !== null && {opacity: 0.5}]}
            onPress={() => showImageModal(output_capture_photo)}
            disabled={props.downloadingQuestionId !== null}
          >
            <Text style={styles.viewImageText}>{t('View_Image')}</Text>
          </TouchableOpacity>
        )}
        
        {/* {output_upload_file && (
          <TouchableOpacity 
            style={styles.fileContainer}
            onPress={() => props.handleDownloadFile(output_upload_file)}
          >
            <Icon name="insert-drive-file" size={20} color="#094e85" />
            <Text style={styles.fileName} numberOfLines={1}>
              {output_upload_file.split('/').pop()}
            </Text>
            <Icon name="download" size={20} color="#094e85" />
          </TouchableOpacity>
        )} */}
        {output_upload_file && (
        isImageFile(output_upload_file) ? (
          <TouchableOpacity
            style={[styles.viewImageButton, props.downloadingQuestionId !== null && {opacity: 0.5}]}
            onPress={() => showImageModal(output_upload_file)}
            disabled={props.downloadingQuestionId !== null}
          >
            <Text style={styles.viewImageText}>{t('View_Image')}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.fileContainer, props.downloadingQuestionId === item.question_id && {opacity: 0.5}]}
            onPress={() => handleDownloadFile(item)}
            disabled={props.downloadingQuestionId === item.question_id}
          >
            {props.downloadingQuestionId === item.question_id ? (
              <ActivityIndicator size={'small'} color='#094e85'/>
            ):(
              <Icon name="insert-drive-file" size={20} color="#094e85" />
            )}
            <Text style={styles.fileName} numberOfLines={1}>
              {output_upload_file.split('/').pop()}
            </Text>
            <Icon name="download" size={20} color="#094e85" />
          </TouchableOpacity>
        )
      )}
      </View>
    );
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.card}>
      <Text style={styles.serialNumber}>
        {index + 1}. <Text style={styles.question}>{language === 'en' ? item?.question_e : item?.question_k}</Text>
      </Text>
      
      <View style={styles.answerContainer}>
        {renderAnswer(item)}
      </View>
      
      {renderFileAttachment(item)}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {props.Loading ? (
        <View style={styles.loading}>
          <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <>
          <FlatList
            data={props.selectedViewInspectionReport}
            renderItem={renderItem}
            keyExtractor={(item) => item.question_id.toString()}
            contentContainerStyle={styles.flatList}
            scrollEnabled={false}
          />

      <View style={[{marginBottom: 20, margin: 20, flexDirection: 'row', alignItems: 'center'}, styles.card]}>
        <Text style={{color: 'blue', fontWeight: 'bold', fontSize: 16}}>
              {t('final_rmk')} :
            </Text>
            <TextInput style={styles.remarkText} 
              editable={false} 
              multiline={true}
            >
              {props.finalComment}
            </TextInput>
      </View>
          </>
        </ScrollView>
      )}

      <Modal visible={props.isImgVisible} transparent={true} animationType="fade">
        <TouchableWithoutFeedback onPress={closeModal}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              {props.uploadedPhotoUri ? (
                <ImageViewer
                  imageUrls={[{ url: props.uploadedPhotoUri }]}
                  enableSwipeDown={true}
                  onSwipeDown={closeModal}
                  renderIndicator={() => null}
                />
              ) : (
                <View style={styles.imageLoadingContainer}>
                  <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
                </View>
              )}
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default HostelInspectionReportView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 15,
  },
  card: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  serialNumber: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 8,
    color: 'blue',
  },
  remarkText:{
    color: '#000', 
    marginLeft: 15, 
    padding: 10, 
    fontSize: 16, 
    borderColor: '#ccc', 
    borderWidth: 1, 
    borderRadius: 10, 
    flex: 1
  },
  question: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 8,
    alignSelf: 'center',
    lineHeight: 25,
  },
  answerContainer: {
    marginBottom: 10,
  },
  answerText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  multiSelectContainer: {
    marginTop: 5,
  },
  multiSelectOption: {
    fontSize: 16,
    color: '#333',
    marginBottom: 3,
  },
  answerYes: {
    fontSize: 16,
    color: 'green',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 5,
  },
  answerNo: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 5,
  },
  attachmentsRow: {
    flexDirection: 'row',
    marginTop: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewImageButton: {
    width: 120,
    height: 35,
    backgroundColor: '#094e85',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginBottom: 5,
  },
  viewImageText: {
    color: '#fff',
  },
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    padding: 8,
    marginRight: 10,
    marginBottom: 5,
    maxWidth: '50%',
  },
  fileName: {
    marginLeft: 5,
    marginRight: 5,
    color: '#094e85',
    flexShrink: 1,
  },
  flatList: {
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    height: '70%',
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
  },
  imageLoadingContainer: {
    position: 'absolute',
    top: '50%',
    zIndex: 2,
  },
  optionsContainer: {
    marginTop: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  optionBullet: {
    width: 20,
    height: 20,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  singleSelect: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedSingleBullet: {
    backgroundColor: '#ccc',
    borderColor: '#ccc',
  },
  selectedOptionBullet: {
    backgroundColor: '#094e85',
    borderColor: '#094e85',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
});