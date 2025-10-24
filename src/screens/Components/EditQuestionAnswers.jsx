import React, { useEffect, useState, useRef } from 'react';
import { View, 
  Text, 
  TouchableOpacity, 
  Image, 
  StyleSheet, 
  Animated, 
  ScrollView, 
  ActivityIndicator, 
  TextInput, 
  SafeAreaView,
  Modal,
  TouchableWithoutFeedback,
 } from 'react-native';
 import LineDotsLoader from '../Components/LineDotsLoader';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ViewShot from 'react-native-view-shot';
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import { useUser } from '../Utils/UserProvider';
import { useRoute, useNavigation, useFocusEffect, CommonActions } from '@react-navigation/native';
import * as KitchenCleanlinessReportAction from '../../Actions/KitchenCleanlinessReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import useCameraWithLocation from '../Utils/useCameraWithLocation';
import { Alert } from 'react-native';
import ImageResizer from 'react-native-image-resizer';
import ImageViewer from 'react-native-image-zoom-viewer';

const EditQuestionAnswers = (props) => {
    const { t } = useTranslation();
    const route = useRoute();
    const navigation = useNavigation();
    const { date, apiDate, hostel_id, mealType, meal_type_id, viewQuestionId, QuestionList} = route.params;
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const { hostel_Code , user_post_id, hostel_Id, level_id} = useUser();
    const { capturePhotoWithLocation, photoUri, location, setPhotoUri, setLocation , isCameraOpen, timestamp, canceledPermission, PermissionError} = useCameraWithLocation();
    const imageContainerRef = useRef();
    const [viewLoading, setViewLoading] = useState(null);
    const [imgLoading, setImgLoading] = useState(null);
    const [answer, setAnswer] = useState(null);
    const [questionId, setQuestionId] = useState(0);
    const [isLastQuestion, setIsLastQuestion] = useState('');
    const [submitDisabled, setSubmitDisabled] = useState(false);
    const [slideAnim] = useState(new Animated.Value(0));
    const [currentQuestionList, setCurrentQuestionList] = useState([]);
    const [path, setPath] = useState('');
    const [forceUpdate, setForceUpdate] = useState(0);
    const [uploadedPhotoUri, setUploadedPhotoUri] = useState(null);
    const [isImgVisible, setIsImgVisible] = useState(false);
    const [xyz, setXyz] = useState(0);
    const oneTimeClickNextRef = useRef(false);

    useEffect(() => {
        if (viewQuestionId && QuestionList) {
            if (viewQuestionId && QuestionList) {
              const questionsArray = Array.isArray(QuestionList) ? QuestionList : QuestionList.questions;
      
              if (questionsArray && Array.isArray(questionsArray)) {
                  const index = questionsArray.findIndex(question => question.question_id === viewQuestionId);
                  if (index !== -1) {
                      setCurrentQuestionList(questionsArray[index]);
                      if (index === QuestionList?.length - 1) {
                                setIsLastQuestion(true);
                              } else {
                                setIsLastQuestion(false);
                              }
                            setCurrentQuestion(index);
                  }
              } else {
                  // console.log('QuestionList does not contain a valid array of questions.');
              }
          }
        }
    }, [viewQuestionId, QuestionList]);

    const getCurrentQuestion = () => {
        if (QuestionList && QuestionList[currentQuestion]) {
            return QuestionList[currentQuestion].question;
        }
        return '';
    };


    useEffect(() => {
              if (location && photoUri) {
                setViewLoading(false);
                setImgLoading(false);
              }
            }, [location]);
          
            useEffect(() => {
              if (!isCameraOpen){
                setViewLoading(false);
              }
            }, [isCameraOpen]);


      useFocusEffect(
        React.useCallback(() => {
            if (canceledPermission) {
              const routes = navigation.getState()?.routes;
              const updatedRoutes = routes
                .filter(route => route.name !== "Edit Answers")
                ?.map(route => ({
                  ...route,
                  params: {
                    ...route.params,
                    date: date,
                    apiDate: apiDate,
                    mealType: mealType,
                    meal_type_id: meal_type_id,
                    viewAnswer: true,
                  },
                }));
              
              navigation.dispatch(
                CommonActions.reset({
                  index: updatedRoutes?.length - 1,
                  routes: updatedRoutes,
                })
              );

            }
          },[canceledPermission]));

    const [abc, setAbc] = useState(0);

  const handleSubmitButton = async () => {
    if (oneTimeClickNextRef.current) return;
    oneTimeClickNextRef.current = true;
    try {
        setAbc(2);
        setSubmitDisabled(true);
      let finalUri = null;
      let finalBlob = null;
  
      const uri = await imageContainerRef.current?.capture();
  
      if (uri) {
        const resizedImageData = await ImageResizer.createResizedImage(uri, 800, 600, 'PNG', 100);
        finalUri = resizedImageData.uri;
  
        const response = await fetch(finalUri);
        finalBlob = await response.blob();
  
        if (finalBlob.size > 2 * 1024 * 1024) { 
          const resizedAgainData = await ImageResizer.createResizedImage(uri, 600, 450, 'PNG', 80);
          finalUri = resizedAgainData.uri;
          const newResponse = await fetch(finalUri);
          finalBlob = await newResponse.blob();
  
          if (finalBlob.size > 2 * 1024 * 1024) {
            Alert.alert("Error", "Image size exceeds the limit of 2MB.");
            oneTimeClickNextRef.current = false;
            return;
          }
        }
      }
  
      if (answer === null && !photoUri && !location) {
        Alert.alert("Error", "Answer (Yes/No OR Image) is required.");
        oneTimeClickNextRef.current = false;
        return;
      }
  
      setImgLoading(true);
  
      const utcTime = new Date().getTime();
      const istOffset = 5.5 * 60 * 60 * 1000;
      const istDate = new Date(utcTime + istOffset);
      const formattedDate = `${istDate.getUTCFullYear()}-${String(istDate.getUTCMonth() + 1).padStart(2, '0')}-${String(istDate.getUTCDate()).padStart(2, '0')}T${String(istDate.getUTCHours()).padStart(2, '0')}:${String(istDate.getUTCMinutes()).padStart(2, '0')}:${String(istDate.getUTCSeconds()).padStart(2, '0')}`;
  
      const fields = {
        hostel_id: hostel_Id,
        report_type_id: meal_type_id,
        report_date: formattedDate,
        question_id: viewQuestionId,
        answer: answer === null ? currentQuestionList?.answer : answer,
        submit: isLastQuestion,
        created_by: user_post_id,
      };
  
      const formData = new FormData();
      for (const key in fields) {
        formData.append(key, fields[key]);
      }
  
      if (finalUri) {
        formData.append('inspection_photo', {
          uri: finalUri,
          type: 'image/png',
          name: 'Img.png',
        });
      } else {
        formData.append('inspection_photo', null);
      }
  
      // console.log("formData prepared for Edit screen API:", formData);
  
      await props.kitchenCleanlinessUploadPhotos(formData);

      const fields_For_view = {
        hostel_id : hostel_Id,
        kcm_id : meal_type_id,
        date : apiDate,
    }

    props.kitchenCleanlinessUploadPhotosForEachQuestions(fields_For_view);
    } catch (error) {
      // console.log('Edit screen Error in handleSubmitButton:', error);
      Alert.alert("Edit screen Error", "Failed to submit photo.");
      setViewLoading(false);
      setImgLoading(false);
      setSubmitDisabled(false);
      oneTimeClickNextRef.current = false;
    }
  };


  useEffect(()=>{
    if(props.kitchenCleanlinessReportPhotoUploadSuccess && abc===2 && props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){
        setAbc(0)
      const status = props.kitchenCleanlinessReportPhotoUploadModal.status_code;
      const message = props.kitchenCleanlinessReportPhotoUploadModal.status_message || "Something went wrong";
      setImgLoading(false);
      setSubmitDisabled(false);
      if(status == 200) {
        oneTimeClickNextRef.current = false;
        setPhotoUri(null);
        setLocation(null);

        const routes = navigation.getState()?.routes;
              const updatedRoutes = routes
                .filter(route => route.name !== "Edit Answers")
                ?.map(route => ({
                  ...route,
                  params: {
                    ...route.params,
                    date: date,
                    apiDate: apiDate,
                    hostel_id: hostel_id,
                    mealType: mealType,
                    meal_type_id: meal_type_id,
                    viewAnswer: true,
                  },
                }));
              
              navigation.dispatch(
                CommonActions.reset({
                  index: updatedRoutes?.length - 1,
                  routes: updatedRoutes,
                })
              );

      } else {
        setImgLoading(false);
        oneTimeClickNextRef.current = false;
        setSubmitDisabled(false);
        // console.log("Edit Submission was not successful", message);
          Alert.alert("Submission failed. Please try again...", message);
      }
    }
  },[props.kitchenCleanlinessReportPhotoUploadSuccess,props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess]);

    const showImageModal = (imagePath) => {
        setPath(imagePath);
        setIsImgVisible(true);
    };

  useEffect(()=> {
          if (path !== undefined && path !== '') {
              // console.log("image path Edit:-",path);
              let fields = {
                  path: path
              };
              setXyz(2);
              props.getUploadDocumnetMobile(fields);
          }
      },[path, forceUpdate]);
  
      useEffect(() => {
          if(props.isGetUploadDocumnetMobileSuccess && xyz === 2){
              const Base64 = props.getUploadDocumnetMobileModel?.data;
              setXyz(0)
              if (Base64) {
                handleViewImage(Base64);
            } else {
                // console.log("Invalid Base64 data received.");
            }
              props.setGetUploadDocumnetMobileSuccess();
          }
      },[props.isGetUploadDocumnetMobileSuccess, forceUpdate]);
  
      const handleViewImage = (base64) => {
          if (base64) {
            const imageUri = `data:image/png;base64,${base64}`;
            setUploadedPhotoUri(imageUri);
        } else {
            Alert.alert("Error", "No uploaded photo found.");
        }
        }
  
    const closeModal = () => {
      setIsImgVisible(false);
      setUploadedPhotoUri(null);
    };


    const renderAnswer = (answer) => {
      if (answer === true) {
        return <Text style={styles.answerYes}>Yes</Text>;
      }
      if (answer === false) {
        return <Text style={styles.answerNo}>No</Text>;
      }
    };
    
    return (
        <SafeAreaView>
            <View style={styles.header}>
    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('hostelcode')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ hostel_Code }</Text>
    </View>

    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('date')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ date }</Text>
    </View>

    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('Report_Time')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ mealType}</Text>
    </View>
    </View>
    <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 , paddingBottom: 130}} keyboardShouldPersistTaps="handled">
          <Animated.View style={{ transform: [{ translateX: slideAnim }] }}>

          <View style={styles.questionContainer}>
            <Text style={styles.questionIndex}>
                Question {currentQuestion + 1}
            </Text>
            <Text style={styles.questionText}>{getCurrentQuestion()}</Text>
            
            <View style={styles.row}>
                
              <Text style={styles.PrivesQues}>Current Answers :-</Text>

                    {renderAnswer(currentQuestionList?.answer)}
              
                    {currentQuestionList.photo_path && (
                      <TouchableOpacity
                        style={styles.viewImageButton}
                        onPress={() => {
                          showImageModal(currentQuestionList.photo_path);
                          setForceUpdate((prev) => prev + 1);
                          // console.log("data:-",currentQuestionList);
                        }}
                      >
                        <Text style={styles.viewImageText}>{t('View_Image')}</Text>
                      </TouchableOpacity>
                    )}
          
              </View>
            {/* Answer Section */}
            <View style={styles.answerContainer}>
              <TouchableOpacity onPress={() => {
                setAnswer(true)
                if ([1, 2, 3, 4].includes(level_id)) {
                  setQuestionId(QuestionList.thirq_id);
                } else {
                  setQuestionId(QuestionList.question_id);
                }
              }} style={[styles.yesAnswerButton ,answer === true && styles.selectedAnswer]}>
                <Icon name="check" size={30} color={answer === true ? "#fff" : "green"} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {
                setAnswer(false)
                if ([1, 2, 3, 4].includes(level_id)) {
                  setQuestionId(QuestionList.thirq_id);
                } else {
                  setQuestionId(QuestionList.question_id);
                }
              }} style={[styles.noAnswerButton,answer === false && styles.answer]}>
                <Icon name="close" size={30} color={answer === false ? "#fff" : "red"} />
              </TouchableOpacity>
            </View>
      
            {[1, 2, 3, 4].includes(level_id) ? (
              <View style={styles.infoRow}>
                <Text style={styles.label}>{t('remarks')} :</Text>
                <TextInput  
                    style={styles.input}
                    value={inspectionRemarks}
                    onChangeText={setInspectionRemarks}
                    maxLength={150}
                    numberOfLines={3}
                    placeholder={`Enter remark for question ${currentQuestion + 1}`}
                    placeholderTextColor="#888"
                />
              </View>
            ) : null}
      
            {!photoUri && !location && (
                  <TouchableOpacity onPress={() => {
                        capturePhotoWithLocation();
                        setViewLoading(true);
                      }}
                      disabled={viewLoading || imgLoading}
                      style={[viewLoading || imgLoading ? styles.disabledButton : styles.captureButton]}>
                    <Text style={styles.captureButtonText}>{t('capture')}</Text>
                    <Icon name="camera-alt" size={30} color={viewLoading || imgLoading ? 'gray' : 'white'} />
                  </TouchableOpacity>
              )}
      
            {viewLoading || imgLoading ? (
              <View style={styles.loadingOverlay}>
                <ActivityIndicator size="large" color="#285b90" style={styles.loadingIndicator} />
                <Text style={styles.loadingText}>Loading..</Text>
              </View>
            ) : photoUri && location ? (
              <>
                <TouchableOpacity onPress={()=> {
                    capturePhotoWithLocation();
                    setViewLoading(true);
                  }} style={styles.reCaptureButton}>
                  <Text style={styles.captureButtonText}>{t('re_capture')}</Text>
                  <Icon name="camera-alt" size={30} color="white" />
                </TouchableOpacity>

                <ViewShot style={styles.imageContainer} ref={imageContainerRef}>
                  <Image 
                    style={styles.capturedImage} 
                    source={{ uri: photoUri }}
                  />
                  <View style={styles.textOverlay}>
                    <Text style={styles.locationText}>Latitude: {location.latitude}</Text>
                    <Text style={styles.locationText}>Longitude: {location.longitude}</Text>
                    <Text style={styles.locationText}>TimeStamp: {timestamp}</Text>
                  </View>
                </ViewShot>
      
              </>
            ) : null}
      
            {isLastQuestion && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>{t('final_Description')} :</Text>
                <TextInput
                  style={[styles.input, { marginTop: 10 }]}
                  value={description}
                  onChangeText={setDescription}
                  maxLength={150}
                  numberOfLines={3}
                  placeholder="Enter final description"
                  placeholderTextColor="#888"
                />
              </View>
            )}

              { (answer != null || photoUri || location) && (
                <TouchableOpacity
                style={[
                  styles.submitContainer,
                  oneTimeClickNextRef.current || viewLoading || imgLoading ? { backgroundColor: "#ccc" } : { backgroundColor: "#1772a9" },
                ]}
                onPress={handleSubmitButton}
                disabled={ oneTimeClickNextRef.current || viewLoading || imgLoading}
              >
                <Text style={[styles.submitText, viewLoading || imgLoading || oneTimeClickNextRef.current && { color: '#999' }]}>{t('save')}</Text>
              </TouchableOpacity>
              )}

              <Modal
                visible={isImgVisible}
                transparent={true}
                animationType="fade"
              >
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
              
              {PermissionError && (
                    <Text style={styles.errorText}>{PermissionError}</Text>
                  )}
    
              </View>
              </Animated.View>
      </ScrollView>
      </SafeAreaView>
      );
}

function mapStateToProps(state) {
    return {
        kitchenCleanlinessReportPhotoUploadModal: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadModal,
        kitchenCleanlinessReportPhotoUploadIn: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadIn,
        kitchenCleanlinessReportPhotoUploadSuccess: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadSuccess,
        kitchenCleanlinessReportPhotoUploadError: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadError,
    
        kitchenCleanlinessReportPhotoUploadForEachQuesModal: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadForEachQuesModal,
        kitchenCleanlinessReportPhotoUploadForEachQuesIn: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadForEachQuesIn,
        kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess,
        kitchenCleanlinessReportPhotoUploadForEachQuesError: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadForEachQuesError,

        getUploadDocumnetModel: state.Comman_Api_Reducer.getUploadDocumnetModel,
        isGetUploadDocumnetIn: state.Comman_Api_Reducer.isGetUploadDocumnetIn,
        isGetUploadDocumnetSuccess: state.Comman_Api_Reducer.isGetUploadDocumnetSuccess,
        getUploadDocumnetError: state.Comman_Api_Reducer.getUploadDocumnetError,

        isGetUploadDocumnetMobileIn: state.Comman_Api_Reducer.isGetUploadDocumnetMobileIn,
        isGetUploadDocumnetMobileSuccess: state.Comman_Api_Reducer.isGetUploadDocumnetMobileSuccess,
        getUploadDocumnetMobileModel: state.Comman_Api_Reducer.getUploadDocumnetMobileModel,
        getUploadDocumnetMobileError: state.Comman_Api_Reducer.getUploadDocumnetMobileError,
    };
}

function mapDispatchToProps(dispatch) {
    return { 
        kitchenCleanlinessUploadPhotos: (fields) => dispatch(KitchenCleanlinessReportAction.kitchenCleanlinessUploadPhotos(fields)),
        setkitchenCleanlinessUploadPhotosSuccess: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosSuccess()),
        setkitchenCleanlinessUploadPhotosError: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosError()),

        kitchenCleanlinessUploadPhotosForEachQuestions: (fields) => dispatch(KitchenCleanlinessReportAction.kitchenCleanlinessUploadPhotosForEachQuestions(fields)),
        setkitchenCleanlinessUploadPhotosForEachQuesSuccess: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosForEachQuesSuccess()),
        setkitchenCleanlinessUploadPhotosForEachQuesError: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosForEachQuesError()),
    
        getUploadDocumnet: (fields) => dispatch(CommanApiActions.getUploadDocumnet(fields)),
        setGetUploadDocumnetSuccess: () => dispatch(CommanApiActions.setGetUploadDocumnetSuccess()),
        setGetUploadDocumnetError: () => dispatch(CommanApiActions.setGetUploadDocumnetError()),

        getUploadDocumnetMobile:(fields) => dispatch(CommanApiActions.getUploadDocumnetMobile(fields)),
        setGetUploadDocumnetMobileSuccess:(fields) => dispatch(CommanApiActions.setGetUploadDocumnetMobileSuccess(fields)),
        
    };
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContainer: {
      flexGrow: 1,
      justifyContent: 'space-between',
      marginTop: 20,
      padding: 20,
    },
    header: {
        alignSelf: 'center',
        marginTop: 10,
        },
      infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        },
      label: {
        fontSize: 16,
        color: 'blue',
        fontWeight: '600',
        width: 120,
        height: 30,
        },
      value: {
        fontSize: 16,
        color: '#000',
        height: 30,
        },
      colon: {
        marginHorizontal: 10,
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
        height: 30,
        },
    questionContainer: {
      marginBottom: 20,
      padding: 20,
      backgroundColor: '#F7F7F7',
      borderRadius: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },  
      shadowOpacity: 0.3,                     
      shadowRadius: 10,                       
      elevation: 10,                          
    },
    questionIndex: {
      fontSize: 16,
      fontWeight: '600',
      color: '#4081EC',
      marginBottom: 10,
    },
    PrivesQues: {
      width: 120,
      fontSize: 18,
      fontWeight: '600',
      color: 'blue',
      alignSelf: 'center',
    },
    questionText: {
      fontSize: 20,
      fontWeight: 'bold',
      marginBottom: 10,
      color: '#333',
    },
    answerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
      marginTop: 20,
    },
    yesAnswerButton: {
      padding: 5,
      borderRadius: 40,
      width: 80,
      height: 80,
      backgroundColor: '#E7EFF9',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#285b90',
    },
    noAnswerButton: {
      padding: 5,
      borderRadius: 40,
      width: 80,
      height: 80,
      backgroundColor: '#E7EFF9',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: '#285b90',
    },
    answer: {
      backgroundColor: 'red',
    },
    selectedAnswer: {
      backgroundColor: 'green',
    },
    captureButton: {
      backgroundColor: '#285b90',
      padding: 10,
      borderRadius: 30,
      alignSelf:'center',
      alignItems: 'center',
      flexDirection: 'row', // Align icon and text in a row
      justifyContent: 'center',
      marginTop:30,
      marginBottom: 20,
    },
    disabledButton: {
      backgroundColor: 'gray',
      padding: 10,
      borderRadius: 30,
      alignSelf:'center',
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop:30,
      marginBottom: 20,
      opacity: 0.6,
    },
    imageContainer: {
      width: 250,
      height: 250,
      alignSelf: 'center',
      position: 'relative',
      borderRadius: 10,
      borderColor: '#285b90',
      borderWidth: 1,
      overflow: 'hidden',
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
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: 5,
      borderRadius: 5,
    },
    locationText: {
      color: '#fff',
      fontSize: 10,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#ddd',
      borderRadius: 8,
      padding: 10,
      color: '#333',
    },
    captureButtonText: {
      color: '#fff',
      fontWeight: 'bold',
      paddingRight: 10,
    },
    reCaptureButton: {
      backgroundColor: '#285b90',
      padding: 10,
      borderRadius: 30,
      alignSelf:'center',
      alignItems: 'center',
      flexDirection: 'row', // Align icon and text in a row
      justifyContent: 'center',
      marginTop:30,
      marginBottom: 20,
    },
    submitContainer:{
      paddingHorizontal: 30,
      paddingVertical: 15,
      backgroundColor: '#1772a9',
      alignItems: 'center',
      alignSelf: 'center',
      top: 20,
      borderRadius: 10,
      marginBottom: 20,
    },
    submitText:{
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold'
    },
    highlight: {
      backgroundColor: 'green', // Highlighted color when ready
    },
    arrowContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 30,
    },
    flexSpacer: {
      flex: 1,
    },
    arrowBackButton: {
        flex: 0,
        marginRight: 20,
    },
    nextIcon: {
      transform: [{ rotate: '180deg' }],
    },
    arrowNextButton: {
      flex: 0,
    },
    loadingIndicator: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 20,
    },
    loadingOverlay: {
      position: 'static',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    loadingText: {
      marginTop: 10,
      color: '#285b90',
      fontSize: 16,
      fontWeight: 'bold',
    },
    arrowText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'blue',
    },
    errorText : {
      marginTop: 20,
      color: 'red',
      justifyContent: 'center',
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: 16,
    },
    answerYes: {
      width: 60,
      height: 35,
      fontSize: 18,
      fontWeight: 'bold',
      color: 'green',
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
      textAlign: 'center',
      textAlignVertical: 'center',
      borderRadius: 5,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 10,
      marginBottom: 10,
    },
    viewImageButton: {
      width: 120,
      height: 35,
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
    // image: {
    //   width: '100%',
    //   height: '100%',
    // },
    imageLoadingContainer: {
      position: 'absolute',
      top: '50%',
      zIndex: 2,
    },
  });

export default connect(mapStateToProps, mapDispatchToProps)(EditQuestionAnswers);
