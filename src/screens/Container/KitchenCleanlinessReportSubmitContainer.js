import React, { useEffect, useState ,useRef} from 'react';
import { View, Animated, BackHandler } from 'react-native'
import { connect } from 'react-redux';
import { useUser } from '../Utils/UserProvider';
import { useRoute, useNavigation, useFocusEffect, CommonActions } from '@react-navigation/native';
import * as KitchenCleanlinessReportAction from '../../Actions/KitchenCleanlinessReportActions';
import useCameraWithLocation from '../Utils/useCameraWithLocation';
import KitchenCleanlinessReportSubmitPresentaional from '../Presentational/KitchenCleanlinessReportSubmitPresentaional';
import { Alert } from 'react-native';
import ImageResizer from 'react-native-image-resizer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { syncOfflineData } from "../Utils/syncOfflineData";

const KitchenCleanlinessReportSubmitContainer = (props) => {
    const route = useRoute();
    const navigation = useNavigation();
    const { date, apiDate, hostel_id, mealType, meal_type_id, reportTime, viewQuestionId} = route.params;
    const [questionList, setQuestionList] = useState([]);
    const [Loading, setLoading] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const { hostel_Code , user_post_id, hostel_Id, level_id} = useUser();
    const { capturePhotoWithLocation, photoUri, location, setPhotoUri, setLocation , isCameraOpen, timestamp, canceledPermission, PermissionError} = useCameraWithLocation();
    const [photoConfirmed, setPhotoConfirmed] = useState(false);
    const imageContainerRef = useRef();
    const [viewLoading, setViewLoading] = useState(false);
    const [imgLoading, setImgLoading] = useState(false);
    const [answer, setAnswer] = useState(null);
    const [questionId, setQuestionId] = useState(0);
    const [isLastQuestion, setIsLastQuestion] = useState('');
    const [submitDisabled, setSubmitDisabled] = useState(false);
    const [slideAnim] = useState(new Animated.Value(0));
    const [description, setDescription] = useState('');
    const [oneTimeClickNext, setOneTimeClickNext] = useState(null);
    const [isPhotoDisplayed, setIsPhotoDisplayed] = useState(null);
    const [Hostel_ID, setHostel_ID] = useState(0);
    const [formDataLocally, setFormDataLocally] = useState();
    const dispatch = useDispatch();

      useEffect(() => {
        const checkAndSyncOfflineData = async () => {
          try {
            const storedPostId = await AsyncStorage.getItem("lastUserPostId");
            if (storedPostId && parseInt(storedPostId, 10) === user_post_id) {
              syncOfflineData(dispatch);
            }
          } catch (error) {
            // console.log("Error retrieving last user post ID:", error);
          }
        };
    
        checkAndSyncOfflineData();
    
      }, [user_post_id, dispatch]);

      useEffect(() => {
              const handleBackPress  = () => {
                if (submitDisabled) {
                  return true;
                }
                return false;
              };
            
              BackHandler.addEventListener('hardwareBackPress', handleBackPress);
            
              return () => {
                BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
            };
            }, [submitDisabled]);

    useFocusEffect(
      React.useCallback(() => {
        if ([1, 2, 3, 4].includes(level_id)){
          setHostel_ID(hostel_id)
        }
        setLoading(true);
        const fields = {
            hostel_id : [1, 2, 3, 4].includes(level_id) ? Hostel_ID : hostel_Id,
            kcm_id : meal_type_id,
            date : apiDate,
        }
        props.kitchenCleanlinessUploadPhotosForEachQuestions(fields);
    },[hostel_id, meal_type_id, apiDate]));

    useEffect(() => {
      if (canceledPermission) {
        navigation.navigate("Kitchen Cleanliness Report")
      }
    },[canceledPermission]);
  
    useEffect(() => {
        if(props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){
            const question_List = props.kitchenCleanlinessReportPhotoUploadForEachQuesModal.question_list;
            setQuestionList(question_List);
            setLoading(false);
        }
    },[props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess]);

    const handleNextQuestion = () => {
        if (currentQuestion < questionList?.length - 1) {
          // console.log("currentQuestion:",currentQuestion);

          if (questionList.answer === null || questionList.answer === undefined) {
            setImgLoading(false);
            setViewLoading(false);
            return;
        }
          setCurrentQuestion(currentQuestion + 1);

          setPhotoUri(null);
          setLocation(null);
          setPhotoConfirmed(false);
          setAnswer(null);
          setViewLoading(false);
        }
      };
    
      const handleBackQuestion = () => {
        if (currentQuestion > 0) {
          setCurrentQuestion(currentQuestion - 1);
        }
      };

      useEffect(() => {
          if (location && photoUri) {
            setViewLoading(false);
            setImgLoading(false);
              setIsPhotoDisplayed(false);
          }
        }, [location]);
      
        useEffect(() => {
          if (!isCameraOpen){
            setViewLoading(false);
            setImgLoading(false);
              setIsPhotoDisplayed(false);
          }
        }, [isCameraOpen]);

        const handleCapturePhoto = async () => {
          if (isPhotoDisplayed) return;
          try {
            setImgLoading(true);
            setIsPhotoDisplayed(true);
            await capturePhotoWithLocation();
          } catch (error) {
            setIsPhotoDisplayed(false);
            setImgLoading(false);
            // console.log("Error capturing photo Daily meal Details:", error);
          }
        };

      const [abc,setAbc] = useState(0)

      const handleSubmitButton = async () => {
        if (oneTimeClickNext) return;
        try {
          navigation.setOptions({ headerBackVisible: false, headerTitleAlign: "center" });
          // console.log("Submit button clicked");
          setOneTimeClickNext(true);
          setAbc(1)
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
                navigation.setOptions({ headerBackVisible: true });
                setOneTimeClickNext(false);
                setAbc(0)
                return;
              }
            }
          }
      
          if (answer === null || answer === undefined) {
            Alert.alert("Error", "Answer (Yes/No) is required.");
            setOneTimeClickNext(false);
            navigation.setOptions({ headerBackVisible: true });
            setAbc(0)
            return;
          }

          setViewLoading(true);
      
          const utcTime = new Date().getTime();
          const istOffset = 5.5 * 60 * 60 * 1000;
          const istDate = new Date(utcTime + istOffset);
          const formattedDate = `${istDate.getUTCFullYear()}-${String(istDate.getUTCMonth() + 1).padStart(2, '0')}-${String(istDate.getUTCDate()).padStart(2, '0')}T${String(istDate.getUTCHours()).padStart(2, '0')}:${String(istDate.getUTCMinutes()).padStart(2, '0')}:${String(istDate.getUTCSeconds()).padStart(2, '0')}`;
      
          const fields = {
            hostel_id: hostel_Id,
            report_type_id: meal_type_id,
            report_date: formattedDate,
            question_id: questionId,
            answer: answer,
            submit: isLastQuestion,
            created_by: user_post_id,
          };

          const jsonData = {
            hostel_id: hostel_Id,
            report_type_id: meal_type_id,
            report_date: formattedDate,
            question_id: questionId,
            answer: answer,
            submit: isLastQuestion,
            created_by: user_post_id,
            timestamp: utcTime,
          };
      
          if (finalUri) {
            jsonData.inspection_photo = {
              uri: finalUri,
              type: 'image/png',
              name: 'Img.png',
            };
          }
      
          setFormDataLocally(jsonData);
      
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
      
          // console.log("formData prepared for API:", formData);
      
          await props.kitchenCleanlinessUploadPhotos(formData);

          
        } catch (error) {
          setAbc(0)
          // console.log('kitchenCleanlinessReport Error in handleSubmitButton:', error);
          Alert.alert("kitchenCleanlinessReport Error", "Failed to submit photo.");
          setViewLoading(false);
          setOneTimeClickNext(false);
          setSubmitDisabled(false);
          navigation.setOptions({ headerBackVisible: true });
        }
      };

      useEffect(() => {
        setViewLoading(false);
        setSubmitDisabled(false);
    
        const handleOfflineStorage = async () => {
          if (props.kitchenCleanlinessReportPhotoUploadError?.message === "Network Error") {
            // console.log("No internet, saving data locally...");
    
            let offlineData = await AsyncStorage.getItem("offlineUploads");
            offlineData = offlineData ? JSON.parse(offlineData) : [];
    
            offlineData = offlineData.filter(item => item !== null);
  
            if (formDataLocally) {
              offlineData.push(formDataLocally);
            }
            
            await AsyncStorage.setItem("offlineUploads", JSON.stringify(offlineData));
    
            // console.log("Data saved for later upload.");
            Alert.alert("Data saved for later upload.");
          }
        };
    
        if (props.kitchenCleanlinessReportPhotoUploadError) {
          handleOfflineStorage();
          props.setkitchenCleanlinessUploadPhotosError();
        }
      }, [props.kitchenCleanlinessReportPhotoUploadError]);

  useEffect(() => {
    const firstUnansweredIndex = findFirstUnansweredQuestionIndex(questionList);
    if (firstUnansweredIndex !== -1) {
      setCurrentQuestion(firstUnansweredIndex);
    }
  }, [questionList]);

  const findFirstUnansweredQuestionIndex = (questions = []) => {
    if (!Array.isArray(questions) || questions.length === 0) {
        // console.log("Questions array is undefined or empty.");
        return -1;
    }
    return questions.findIndex(question => question?.answer === null);
};


  useEffect(() => {
    setIsLastQuestion(currentQuestion === questionList?.length - 1);
}, [currentQuestion, questionList]);
      
  useEffect(()=>{
    if (props.kitchenCleanlinessReportPhotoUploadSuccess && abc === 1) {

      const fields_For_view = {
        hostel_id : hostel_Id,
        kcm_id : meal_type_id,
        date : apiDate,
      }
  
      props.kitchenCleanlinessUploadPhotosForEachQuestions(fields_For_view);

    }
  },[props.kitchenCleanlinessReportPhotoUploadSuccess]);
  

      useEffect(()=>{
        if(props.kitchenCleanlinessReportPhotoUploadSuccess && abc === 1 && props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){
          setAbc(0)
          let status = 0;
          status = props.kitchenCleanlinessReportPhotoUploadModal.status_code;
          const message = props.kitchenCleanlinessReportPhotoUploadModal.status_message || "Something went wrong";
          setViewLoading(false);
          setSubmitDisabled(false);
          navigation.setOptions({ headerBackVisible: true, headerTitleAlign: "center" });
          if(status == 200) {
            setOneTimeClickNext(false);
            setPhotoUri(null);
            setLocation(null);
            setPhotoConfirmed(false);
            setAnswer(null);
            if(isLastQuestion && props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){

              const routes = navigation.getState()?.routes;
              const updatedRoutes = routes.filter(route => route.name !== "Kitchen Cleanliness Report Submit");
              navigation.dispatch(
                  CommonActions.reset({
                    index: updatedRoutes?.length - 1,
                    routes: updatedRoutes,
                  })
                );
            }
            status == 0;

            Animated.timing(slideAnim, {
              toValue: -400,
              duration: 300,
              useNativeDriver: true,
            }).start(() => {
              slideAnim.setValue(0);
              handleNextQuestion();
            });

          } else if (status == 202) {
            Alert.alert("Submission was not successful. Please Try again...", message);
            if(isLastQuestion && props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){

              const routes = navigation.getState()?.routes;
              const updatedRoutes = routes.filter(route => route.name !== "Kitchen Cleanliness Report Submit");
              navigation.dispatch(
                  CommonActions.reset({
                    index: updatedRoutes?.length - 1,
                    routes: updatedRoutes,
                  })
                );
            }
          } else {
            status == 0;
            setOneTimeClickNext(false);
            // console.log("kitchen Submission was not successful:-", message);
            Alert.alert("Submission was not successful. Please Try again...", message);
            setViewLoading(false);
          }
          props.setkitchenCleanlinessUploadPhotosForEachQuesSuccess();
        }
      },[props.kitchenCleanlinessReportPhotoUploadSuccess, props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess]);

      const handleAnswerChange = (selectedAnswer) => {
        setAnswer(selectedAnswer);
        if ([1, 2, 3, 4].includes(level_id)) {
          setQuestionId(questionList[currentQuestion].thirq_id);
        } else {
          setQuestionId(questionList[currentQuestion].question_id);
        }
    };

    const handleViewAnswers = () => {

        navigation.navigate("Kitchen Cleanliness Report View", {
        date: date,
        apiDate: apiDate,
        mealType: mealType,
        meal_type_id: meal_type_id,
        viewAnswer: true,
      });
    
    }

    return (
    <View>
      <KitchenCleanlinessReportSubmitPresentaional
      hostel_Code= { hostel_Code }
      hostel_Id = { hostel_Id }
      date = { date }
      mealType = { mealType }
      meal_type_id = { meal_type_id }
      reportTime = { reportTime }
      Loading={ Loading }
      currentQuestion = { currentQuestion}
      questionList= { questionList }
      handleNextQuestion = { handleNextQuestion }
      handleBackQuestion = { handleBackQuestion }
      capturePhotoWithLocation = { handleCapturePhoto }
      photoUri = { photoUri }
      location = { location }
      timestamp = { timestamp }
      viewLoading = { viewLoading}
      imgLoading = { imgLoading }
      setViewLoading = { setViewLoading }
      setPhotoUri = { setPhotoUri}
      setLocation = { setLocation }
      photoConfirmed = { photoConfirmed }
      answer = { answer }
      setAnswer = { setAnswer }
      handleSubmitButton = { handleSubmitButton }
      imageContainerRef = { imageContainerRef }
      questionId = { questionId }
      setQuestionId = { setQuestionId }
      submitDisabled = { submitDisabled }
      handleViewAnswers = { handleViewAnswers }
      viewQuestionId = { viewQuestionId }
      description = { description }
      setDescription = { setDescription }
      handleAnswerChange = {handleAnswerChange}
      oneTimeClickNext = { oneTimeClickNext }
      PermissionError = { PermissionError }
      kitchenCleanlinessReportPhotoUploadIn={props.kitchenCleanlinessReportPhotoUploadIn}
      />
    </View>
  )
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
    
    };
}

export default connect(mapStateToProps, mapDispatchToProps)(KitchenCleanlinessReportSubmitContainer);