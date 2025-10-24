import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Image,
  Modal,
  TouchableWithoutFeedback,
  ActivityIndicator
} from 'react-native';
import DropdownQuestion from './DropdownQuestion';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ViewShot from 'react-native-view-shot';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useTranslation } from 'react-i18next';
import LineDotsLoader from '../Components/LineDotsLoader';
import ImageViewer from 'react-native-image-zoom-viewer';
import Icons from 'react-native-vector-icons/MaterialIcons';
import ImageResizer from 'react-native-image-resizer';

const InspectQuestionComponent = ({ 
                                    questions, 
                                    onAnswerChange, 
                                    capturePhotoWithLocation, 
                                    photoUri, 
                                    location, 
                                    timestamp, 
                                    setPhotoUri, 
                                    setLocation, 
                                    pickDocument,
                                    selectedDocumentName,
                                    setSelectedDocumentName,
                                    captureLoading,
                                    setCaptureLoading,
                                    language,
                                    hideNextSubmitButton,
                                    initialAnswers,
                                    setPath,
                                    uploadedPhotoUri,
                                    setUploadedPhotoUri,
                                    setDownloadMode,
                                    setViewMode,
                                    isImgVisible,
                                    setIsImgVisible,
                                    setIsDownloading,
                                    downloadingQuestionId,
                                    setDownloadingQuestionId,
                                    PermissionError,
                                  }) => {   

  const [answers, setAnswers] = useState(initialAnswers || {});
  const viewShotRefs = useRef({});
  const [questionPhotos, setQuestionPhotos] = useState({});
  const [questionTimestamps, setQuestionTimestamps] = useState({});
  const { t } = useTranslation();
  const [isPhotoDisplayed, setIsPhotoDisplayed] = useState(false);

  const handleCapturePhoto = async (questionId) => {
    if (isPhotoDisplayed) return;

    try {
      setIsPhotoDisplayed(true);
      setCaptureLoading((prev) => ({ ...prev, [questionId]: true }));
      
      const result = await capturePhotoWithLocation();
      
      if (result?.photoUri) {

      handleInputChange(questionId, {
        photoUri: result.photoUri,
        originalPhotoUri: result.photoUri,
        timestamp: result.timestamp,
        location: result.location,
        mimeType: 'image/jpeg',
        fileName: `inspection_${questionId}.jpg`
      });

        setQuestionPhotos((prev) => ({
          ...prev,
          [questionId]: result.photoUri,
        }));

        setQuestionTimestamps((prev) => ({
          ...prev,
          [questionId]: result.timestamp,
        }));

        await new Promise(resolve => setTimeout(resolve, 300));

        const viewShotRef = getViewShotRef(questionId);
        if (viewShotRef?.current) {
          try {
          const screenshotUri = await viewShotRef.current.capture();
          
          const resizedImageData = await ImageResizer.createResizedImage(
            screenshotUri, 
            800, 
            600, 
            'JPEG', 
            85
          );

          // Update answers with the resized screenshot
          handleInputChange(questionId, {
            photoUri: resizedImageData.uri,
            originalPhotoUri: result.photoUri,
          });

          } catch (shotErr) {
          console.warn("Screenshot failed, using raw image:", shotErr);
        }
        }
      }
    } catch (error) {
      // console.log("Error capturing photo:", error);
      Alert.alert("Error", "Failed to capture and process image");
    } finally {
      setIsPhotoDisplayed(false);
      setCaptureLoading((prev) => ({ ...prev, [questionId]: false }));
    }
  };

  const closeModal = () => {
    setIsImgVisible(false);
    setUploadedPhotoUri(null);
  };

  useEffect(() => {
    viewShotRefs.current = {};
  }, [questions]);

   useEffect(() => {
    if (initialAnswers) {
      setAnswers(prev => {
        if (JSON.stringify(prev) !== JSON.stringify(initialAnswers)) {
          return initialAnswers;
        }
        return prev;
      });
    }
  }, [initialAnswers]);

  const getViewShotRef = (questionId) => {
    if (!viewShotRefs.current[questionId]) {
      viewShotRefs.current[questionId] = React.createRef();
    }
    return viewShotRefs.current[questionId];
  };

const handleInputChange = (questionId, newData) => {
  setAnswers((prevAnswers) => {
    const updated = {
      ...prevAnswers[questionId],
      ...newData,
    };
    const newAll = {
      ...prevAnswers,
      [questionId]: updated,
    };
    return newAll;
  });
};

useEffect(() => {
  onAnswerChange(answers);
}, [answers]);


 const renderQuestion = (question) => {
  const components = [];

  switch (question.answer_type_id) {

    // Textbox
    case 2: 
      components.push(
        <TextInput
          key={`textbox-${question.question_id}`}
          style={styles.textInput}
          value={answers[question.question_id]?.answer || ''}
          onChangeText={(text) => {
            const cleanedText = text.replace(/^\s+/, '');
            handleInputChange(question.question_id, { answer: cleanedText })
          }}
          placeholder={t('en_yr_ans')}
          placeholderTextColor="#888"
        />
      );
      break;

    // Single Select
    case 3:
      components.push(
        <DropdownQuestion
          key={`dropdown-${question?.question_id}`}
          question={question}
          answers={answers}
          language={language}
          handleInputChange={handleInputChange}
        />
      );
      break;

    // Multi Select
    case 4: 
      const selected = Array.isArray(answers[question.question_id]?.answer)
                    ? answers[question.question_id]?.answer
                    : answers[question.question_id]?.answer 
                      ? [answers[question.question_id]?.answer]
                      : [];

      question.options.forEach((opt, optionIndex) => {
        const isChecked = selected.some((sel) => sel.id === opt.id);
        components.push(
          <TouchableOpacity
            key={`multi-${question.question_id}-${opt.id}-${optionIndex}`}
            onPress={() => {
              const updated = isChecked
                ? selected.filter((item) => item.id !== opt.id)
                : [...selected, opt];
              handleInputChange(question.question_id, { answer: updated });
            }}
            style={styles.checkboxContainer}
          >
            <View
              style={[
                styles.checkbox,
                isChecked && { backgroundColor: '#fff' },
              ]}
            >
              {isChecked && <Text style={styles.checkmark}>✔</Text>}
            </View>
            <Text style={styles.optionLabel}>{language === 'en' ? opt.name: opt.name_k}</Text>
          </TouchableOpacity>
        );
      });
      break;

    // DateTime
    case 5:
      const formatDateTime = (date) => {
        if (!date) return '';

        const dateObj = date instanceof Date ? date : new Date(date);

        // Check if valid date
        if (isNaN(dateObj.getTime())) return '';

        // Format as DD-MM-YYYY HH:mm:ss
        const day = String(dateObj.getDate()).padStart(2, '0');
        const month = String(dateObj.getMonth() + 1).padStart(2, '0');
        const year = dateObj.getFullYear();
        // const hours = String(dateObj.getHours()).padStart(2, '0');
        // const minutes = String(dateObj.getMinutes()).padStart(2, '0');
        // const seconds = String(dateObj.getSeconds()).padStart(2, '0');

        return `${day}-${month}-${year}`; // ${hours}:${minutes}:${seconds}
      };    
      
      const showDatePicker = (questionId) => {
          let initialDate = new Date();
          const maxDate = new Date();

          if (answers[questionId]?.answer) {
            const parts = answers[questionId].answer.split("-");
            if (parts.length === 3) {
              const [day, month, year] = parts;
              initialDate = new Date(year, month - 1, day);
            }
          }
        
          DateTimePickerAndroid.open({
            value: initialDate,
            mode: "date",
            maximumDate: maxDate,
            onChange: (event, date) => {
              if (event.type === "dismissed") {
                return;
              }
              if (date) {
                handleInputChange(questionId, { 
                  answer: formatDateTime(date),
                  formattedAnswer: formatDateTime(date)
                });
              }
            }
          });
      };

      const currentAnswer = answers[question.question_id]?.answer;

      const displayValue = currentAnswer 
        ? currentAnswer
        : 'Select Date & Time';   

      components.push(
        <TouchableOpacity
          key={`datetime-${question.question_id}`}
          onPress={() => showDatePicker(question.question_id)}
          style={styles.dateButton}
        >
          <Text style={styles.optionLabel}>
            {displayValue}
          </Text>
        </TouchableOpacity>
      );
      break;

    // Yes/No
    case 6: 
    const yesOptions = ['Yes', 'ಹೌದು'];
    const noOptions = ['No', 'ಇಲ್ಲ'];
      [t('yes'), t('no')].forEach((opt, optionIndex) => {
        components.push(
          <TouchableOpacity
            key={`yesno-${question.question_id}-${opt}-${optionIndex}`}
            onPress={() => handleInputChange(question.question_id, { answer: opt })}
            style={styles.radioContainer}
          >
            <View
              style={[
                styles.radioOuter,
                (
                  (yesOptions.includes(answers[question.question_id]?.answer) && opt === t('yes')) ||
                  (noOptions.includes(answers[question.question_id]?.answer) && opt === t('no'))
                ) && styles.radioSelected,
              ]}
            />
            <Text style={styles.optionLabel}>{opt}</Text>
          </TouchableOpacity>
        );
      });
      break;

      // Capture photo
      case 7: {
          const currentPhotoUri = questionPhotos[question.question_id];           
          const submittedPhotoUri = answers[question.question_id]?.output_photoUri;

          components.push(
            <View key={`capture-${question.question_id}`} style={styles.questionBlock}>
              <TouchableOpacity
                style={[styles.captureButton, (captureLoading[question.question_id] || downloadingQuestionId !== null) && { opacity: 0.6 }]}
                disabled={captureLoading[question.question_id] || downloadingQuestionId !== null}
                onPress={() => 
                  handleCapturePhoto(question.question_id)
                }
              >
                {captureLoading[question.question_id] ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Icon name="camera" size={20} color="#fff" />
                )}
                <Text style={styles.captureButtonText}>
                  {(currentPhotoUri || submittedPhotoUri) ? t('re_capture') : t('capture')}
                </Text>
                
              </TouchableOpacity> 

      {submittedPhotoUri && !currentPhotoUri && (
          <TouchableOpacity 
            style={[styles.secondaryButton, downloadingQuestionId !== null && {opacity: 0.5}]}
            onPress={() => {
              // console.log('View photo:', submittedPhotoUri);
              setIsImgVisible(true);
              setViewMode('view');
              setPath(submittedPhotoUri);
            }}
            disabled={downloadingQuestionId !== null}
          >
            <Text style={styles.secondaryButtonText}>{t('View_Image')}</Text>
          </TouchableOpacity>
      )}          

              {currentPhotoUri && (
                <ViewShot
                  style={styles.imageContainer}
                  ref={getViewShotRef(question.question_id)}
                >
                  <Image
                    style={styles.capturedImage}
                    source={{ uri: currentPhotoUri }}
                  />
                  <View style={styles.textOverlay}>
                    <Text style={styles.locationText}>{questionTimestamps[question.question_id] || timestamp}</Text>
                  </View>
                </ViewShot>
              )}

              {PermissionError && (
                  <Text style={styles.errorText}>{PermissionError}</Text>
              )}
            </View>
            );
          break;
          }

        // upload file
        case 8:
          const submittedFileUri = answers[question.question_id]?.output_fileData;
        return (
          <View key={`upload-${question.question_id}`} style={styles.uploadContainer}>
          {selectedDocumentName[question?.question_id] ? (
            <Text style={styles.fileNameText} numberOfLines={1} ellipsizeMode="middle">
              {selectedDocumentName[question?.question_id]}
            </Text>
          ) : null}
          <TouchableOpacity
            style={[styles.captureButton, downloadingQuestionId !== null && {opacity: 0.5}]}
            onPress={() => {
              // console.log('Upload file clicked for question:', question.question_id);
              pickDocument(question.question_id, (fileData) => {
                  handleInputChange(question.question_id, { fileData });
                });
            }}
            disabled={downloadingQuestionId !== null}
          > 
            <Icon name="file-upload-outline" size={28} color="#fff" />
            <Text style={styles.captureButtonText}>{t('upload_file')}</Text>
          </TouchableOpacity>

      {submittedFileUri && !selectedDocumentName[question?.question_id] && (
          <TouchableOpacity
            style={[styles.fileContainer, downloadingQuestionId === question.question_id && {opacity: 0.5}]}
            onPress={() => {
                    // console.log('download File:', submittedFileUri);
                    setDownloadMode('download');
                    setDownloadingQuestionId(question?.question_id);
                    setPath(submittedFileUri);
                    setIsDownloading(true);
            }}
            disabled={downloadingQuestionId === question.question_id}
          >
              {downloadingQuestionId === question.question_id ? (
                <ActivityIndicator size={'small'} color='#094e85'/>
              ):(
                <Icons name="insert-drive-file" size={20} color="#094e85" />
              )}
              <Text style={styles.fileName} numberOfLines={1}>
                {submittedFileUri.split('/').pop()}
              </Text>
              <Icons name="download" size={20} color="#094e85" />
          </TouchableOpacity>
      )}
        </View>
        );

    default:
      components.push(
        <Text key="unsupported" style={{ color: 'red' }}>
          Unsupported question type
        </Text>
      );
  }

if (question.capture_photo) {
  const currentPhotoUri = questionPhotos[question.question_id];
  const submittedPhotoUri = answers[question.question_id]?.output_photoUri;

  components.push(
    <View key={`photo-section-${question.question_id}`}>
      <View key={`capture-row-${question.question_id}`} style={styles.rowContainer}>
      <Text style={styles.label}>{t('capture_photo')}: {question.is_mandatory_photo === true && <Text style={{color: 'red'}}> *</Text>}</Text>
      <TouchableOpacity
        style={[styles.captureButton, (captureLoading[question.question_id] || downloadingQuestionId !== null) && { opacity: 0.6 }]}
        disabled={captureLoading[question.question_id] || downloadingQuestionId !== null}
        onPress={() => {
          handleCapturePhoto(question.question_id)
        }}
      >
        {captureLoading[question.question_id] ? (
            <ActivityIndicator color="#fff" />
        ) : (
            <Icon name="camera" size={20} color="#fff" />
        )}
          <Text style={styles.captureButtonText}>
              {(currentPhotoUri || submittedPhotoUri) ? t('re_capture') : t('capture')}
          </Text>
      </TouchableOpacity>
    </View>

    {submittedPhotoUri && !currentPhotoUri && (
          <TouchableOpacity 
            style={[styles.secondaryButton, downloadingQuestionId !== null && {opacity: 0.5},{ marginLeft : 60}]}
            onPress={() => {
              // console.log('View photo:', submittedPhotoUri);
              setIsImgVisible(true);
              setViewMode('view');
              setPath(submittedPhotoUri);
            }}
            disabled={downloadingQuestionId !== null}
          >
            <Text style={styles.secondaryButtonText}>{t('View_Image')}</Text>
          </TouchableOpacity>
      )}

    {currentPhotoUri && (
        <ViewShot
          style={styles.imageContainer}
          ref={getViewShotRef(question.question_id)}
        >
          <Image
            style={styles.capturedImage}
            source={{ uri: currentPhotoUri }}
          />
          <View style={styles.textOverlay}>
            <Text style={styles.locationText}>
             {questionTimestamps[question.question_id] || timestamp}
            </Text>
          </View>
        </ViewShot>
      )}

      {PermissionError && (
          <Text style={styles.errorText}>{PermissionError}</Text>
      )}
    </View>
  );
}


if (question.upload_file) {
  const submittedFileUri = answers[question.question_id]?.output_fileData;

  components.push(
    <>
    <View key={`upload-${question.question_id}`} style={styles.rowContainer}>
      <Text style={styles.label}>{t('upload_file')}: {question.is_mandatory_file === true && <Text style={{color: 'red'}}> *</Text>}</Text>
      {selectedDocumentName[question?.question_id] ? (
        <Text style={styles.fileNameText} numberOfLines={1} ellipsizeMode="middle">
          {selectedDocumentName[question?.question_id]}
        </Text>
      ) : null}
      <TouchableOpacity
        style={[styles.captureButton, downloadingQuestionId !== null && {opacity: 0.5}]}
        onPress={() => {
          // console.log('Upload file clicked for question:', question?.question_id);
           pickDocument(question.question_id, (fileData) => {
                  handleInputChange(question.question_id, { fileData });
                });
        }}
        disabled={downloadingQuestionId !== null}
      >
        <Icon name="file-upload-outline" size={20} color="#fff" />
        <Text style={styles.captureButtonText}>{t('upload_file')}</Text>
      </TouchableOpacity>
    </View>

    {submittedFileUri && !selectedDocumentName[question?.question_id] && (
          <TouchableOpacity
            style={[styles.fileContainer, downloadingQuestionId === question.question_id && {opacity: 0.5}, { marginLeft: 15 }]}
            onPress={() => {
                    // console.log('download File:', submittedFileUri);
                    setDownloadMode('download');
                    setDownloadingQuestionId(question?.question_id);
                    setPath(submittedFileUri);
                    setIsDownloading(true);
            }}
            disabled={downloadingQuestionId === question.question_id}
          >
              {downloadingQuestionId === question.question_id ? (
                <ActivityIndicator size={'small'} color='#094e85'/>
              ):(
                <Icons name="insert-drive-file" size={20} color="#094e85" />
              )}
              <Text style={styles.fileName} numberOfLines={1}>
                {submittedFileUri.split('/').pop()}
              </Text>
              <Icons name="download" size={20} color="#094e85" />
          </TouchableOpacity>
      )}
      </>
  );
}

  return components;
};

  const renderSection = ({ item, index }) => (
    <View key={index} style={styles.sectionCard}>
      {item.map((question, questionIndex) => (
        <View key={question.question_id} style={styles.questionBlock}>
          <Text style={styles.questionText}>
            {`${index * 5 + questionIndex + 1}. ${language === 'en' ? question.question_name : question.question_name_k}`}
            <Text style={{color: 'red'}}> *</Text>
          </Text>
          {renderQuestion(question)}

          <Modal visible={isImgVisible} transparent={true} animationType="fade">
                  <TouchableWithoutFeedback onPress={closeModal}>
                    <View style={styles.modalOverlay}>
                      <View style={styles.modalContent}>
                        {uploadedPhotoUri ? (
                          <ImageViewer
                            imageUrls={[{ url: uploadedPhotoUri }]}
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
        </View>
      ))}
    </View>
  );

  const groupedQuestions = [];
  for (let i = 0; i < questions?.length; i += 10) {
    groupedQuestions.push(questions.slice(i, i + 10));
  }

  return (
    <FlatList
      data={groupedQuestions}
      renderItem={renderSection}
      nestedScrollEnabled={true}
      keyExtractor={(_, idx) => `section-${idx}`}
      contentContainerStyle={{ paddingBottom: 15, paddingTop: 15 }}
    />
  );
};

export default InspectQuestionComponent;

const styles = StyleSheet.create({
  sectionCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderColor: '#eee',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
  },
  questionBlock: {
    marginBottom: 12,
  },
  questionText: {
    fontSize: 16,
    marginBottom: 6,
    fontWeight: '500',
    color: '#000',
    lineHeight: 25,
  },
  answeredIndicator: {
  color: 'green',
  fontWeight: 'bold',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    fontSize: 15,
    backgroundColor: '#fafafa',
    color: '#000'
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#666',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkmark: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  optionLabel: {
    fontSize: 15,
    color: '#333',
    lineHeight: 20,
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  radioOuter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#666',
    marginRight: 10,
  },
  radioSelected: {
    backgroundColor: '#2196f3',
  },
  dateButton: {
  padding: 12,
  backgroundColor: '#f3f3f3',
  borderWidth: 1,
  borderColor: '#bbb',
  borderRadius: 6,
  alignItems: 'center',
  marginVertical: 8,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  placeholder: {
    fontStyle: 'italic',
    color: '#888',
    padding: 8,
  },
  rowContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  marginVertical: 8,
  gap: 10,
  flexWrap: 'wrap'
  },
label: {
  fontSize: 16,
  marginRight: 10,
  color: 'blue'
},
  captureButton: {
    backgroundColor: '#285b90',
    padding: 10,
    borderRadius: 30,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 5,
    marginTop: 5,
  },
  captureButtonText: {
    color: '#fff',
    fontWeight: '600',
    paddingLeft: 10,
  },
  captureIconContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 8,
},
captureText: {
  fontSize: 16,
  color: '#007aff',
  marginLeft: 8,
},
imageContainer: {
    width: 250,
    height: 250,
    marginTop: 20,
    alignSelf: 'center',
    position: 'relative',
    borderRadius: 10,
    borderColor: '#285b90',
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
  },
  capturedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  textOverlay: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    padding: 5,
    borderRadius: 5,
  },
  locationText: {
    color: 'white',
    fontSize: 12,
  },
fileNameText: {
  flex: 1,
  fontSize: 12,
  color: '#000',
  padding: 8,
  // backgroundColor: '#f5f5f5',
  // borderRadius: 5,
  // borderWidth: 1,
  // borderColor: '#ddd',
},
  errorText : {
      marginTop: 20,
      color: 'red',
      justifyContent: 'center',
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: 16,
      lineHeight: 25,
  },
 modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(98, 94, 94, 0.5)',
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
  fileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    padding: 8,
    marginBottom: 10,
    maxWidth: '50%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  fileName: {
    marginLeft: 5,
    marginRight: 5,
    color: '#094e85',
    flexShrink: 1,
  },
secondaryButton: {
  backgroundColor: '#094e85',
  padding: 10,
  borderRadius: 25,
  alignSelf: 'center',
  alignItems: 'center',
  flexDirection: 'row',
  justifyContent: 'center',
  marginTop: 5,
},
secondaryButtonText: {
  color: '#fff',
  fontWeight: 'bold',
},
});
