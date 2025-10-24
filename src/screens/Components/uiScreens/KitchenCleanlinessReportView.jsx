import React,{useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
  SafeAreaView
} from 'react-native';  
import LineDotsLoader from '../LineDotsLoader';
import { useTranslation } from 'react-i18next';
import ImageViewer from 'react-native-image-zoom-viewer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KitchenCleanlinessReportView = (props) => {
  const { t } = useTranslation();
  const [language, setLanguage] = useState('en'); 
  const ChangeLanguage = AsyncStorage.getItem('appLanguage')

  // Load language preference from AsyncStorage when the component mounts
  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        setLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [ChangeLanguage]);

  // Function to handle modal visibility
  const showImageModal = (imagePath) => {
    props.setPath(imagePath); // Set the image path
    props.setForceUpdate((prev) => prev + 1);
    props.setIsImgVisible(true); // Show the modal
  };

  const closeModal = () => {
    props.setIsImgVisible(false); // Hide the modal
    props.setUploadedPhotoUri(null);
  };

  const renderAnswer = (answer) => {
    if (answer === true) {
      return <Text style={styles.answerYes}>Yes</Text>;
    }
    if (answer === false) {
      return <Text style={styles.answerNo}>No</Text>;
    }
  };

  const renderItem = ({ item, index }) => (
    <View>
      {props.viewAnswer ? (
        <>
        {item.answer !== null ? (
        <View style={styles.card}>
        <Text style={styles.serialNumber}>
          {index + 1}. <Text style={styles.question}>{language === 'en' ? item?.question : item?.question_k}</Text>
        </Text>
        {/* </View> */}
  
        <View style={styles.row}>
        {renderAnswer(item.answer)}
  
        {item.photo_path && (
          <TouchableOpacity
            style={styles.viewImageButton}
            onPress={() => {
              showImageModal(item.photo_path);
              // console.log("data:-",item);
            }}
          >
            <Text style={styles.viewImageText}>{t('View_Image')}</Text>
          </TouchableOpacity>
        )}

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => props.handleEditOption(item.question_id)}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>
      ):null}
  </>
):(
  <>
  <View style={styles.card}>
    <View style={styles.rowBetween}>
    <Text style={styles.serialNumber}>
      {index + 1}. <Text style={styles.question}>{language === 'en' ? item?.question : item?.question_k}</Text>
    </Text>
    </View>

    <View style={styles.row}>
    {renderAnswer(item.answer)}

    {item.photo_path && (
      <TouchableOpacity
        style={styles.viewImageButton}
        onPress={() => {
          showImageModal(item.photo_path);
          // console.log("data:-",item);
        }}
      >
        <Text style={styles.viewImageText}>{t('View_Image')}</Text>
      </TouchableOpacity>
    )}
    </View>
  </View>
  </>
)}
  </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {props.Loading ? (
        <View style={styles.loading}>
          <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
        </View>
      ) : (
        <>
          {/* <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.label}>{t('meal_type')}:</Text>
              <Text style={styles.value}>{props.mealType}</Text>
            </View>

            <View style={styles.header}>
              <Text style={styles.label}>{t('Submission_Date_Time')}:</Text>
              <Text style={styles.value}>{props.SubmissionDateAndTime}</Text>
            </View>
          </View> */}

          <View style={styles.content}>
              <View style={styles.header}>
                <Text style={styles.label}>{t('meal_type')}</Text>
                <Text style={styles.colon}>:</Text>
                <Text style={styles.value}> {props.mealType}</Text>
              </View>

              <View style={styles.header}>
                <Text style={styles.label}>{t('Submission_Date_Time')}</Text>
                <Text style={styles.colon}>:</Text>
                <Text style={styles.value}> {props.SubmissionDateAndTime}</Text>
              </View>
          </View>

          <FlatList
            data={props.questionList}
            renderItem={renderItem}
            keyExtractor={(item) => item.question_id.toString()}
            contentContainerStyle={styles.flatList}
          />
         {props.viewAnswer ? (
          <TouchableOpacity style={styles.continueButton} onPress={props.handleContinue}>
                <Text style={styles.continueButtonText}>{t('continue')}</Text>
          </TouchableOpacity>
          ):null}
        </>
      )}

<Modal
  visible={props.isImgVisible}
  transparent={true}
  animationType="fade"
>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:10,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  content: {
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
    width: 120,
    lineHeight: 20,
  },
  colon: {
    marginHorizontal: 10,
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
    },
  value: {
    fontSize: 16,
    color: '#555',
    width: 160,
    lineHeight: 20,
    flexWrap: 'wrap',
  },
  card: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  serialNumber: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 8,
    color: 'blue',
  },
  editButton: {
    backgroundColor: '#094e85',
    borderRadius: 5,
    width: 60,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  question: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 8,
    alignSelf: 'center',
  },
  answerYes: {
    width: 60,
    height: 35,
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
    backgroundColor: '#fff',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 5,
  },
  answerNo: {
    width: 60,
    height: 35,
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
    backgroundColor: '#fff',
    textAlign: 'center',
    textAlignVertical: 'center',
    borderRadius: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },
  viewImageButton: {
    width: 120,
    height: 35,
    backgroundColor: '#fff',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  viewImageText: {
    color: 'blue',
    fontWeight: 'bold',
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'blue'
  },
  flatList: {
    marginTop: 10,
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 20,
  },
  continueButton: {
    backgroundColor: '#1772a9',
    padding: 10,
    width: 150,
    borderRadius: 8,
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 10,
},
continueButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
});

export default KitchenCleanlinessReportView;
