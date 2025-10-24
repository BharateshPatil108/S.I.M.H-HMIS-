import React, {useEffect, useState, useRef } from 'react';
import { useUser } from '../Utils/UserProvider';
import DailyMealDetailsPresentational from '../Presentational/DailyMealDetailsPresentational';
import { useRoute } from '@react-navigation/native';
import useCameraWithLocation from '../Utils/useCameraWithLocation';
import * as DailyMealReportActions from '../../Actions/DailyMealReportActions';
import { connect } from 'react-redux';
import { Alert } from 'react-native';
import { useNavigation, useFocusEffect, CommonActions } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import ImageResizer from 'react-native-image-resizer';
import Util from '../Utils/Util';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch } from 'react-redux';
import { syncOfflineData } from "../Utils/syncOfflineData";

const DailyMealDetailsContainer = (props) => {
    const navigation = useNavigation();
    const { hostel_Code , user_post_id , hostel_Id} = useUser();
    const route = useRoute();
    const currentDate = new Date();
    const { date, mealType, meal_type_id, value, tfpp_id, meals, meal_description, mealPic_path, Taluk_Name, verify_message, verify_otp, verify_number} = route.params;
    const [description, setDescription] = useState('');
    const { capturePhotoWithLocation, photoUri, location, setPhotoUri, setLocation, isCameraOpen, timestamp, canceledPermission, PermissionError } = useCameraWithLocation();
    const imageContainerRef = useRef();
    const preparedImageContainerRef = useRef();
    const [loading, setLoading] = useState(false);
    const [imgLoading, setImgLoading] = useState(false);
    const [photoConfirmed, setPhotoConfirmed] = useState(false);
    const [isUploadAlertShown, setIsUploadAlertShown] = useState(false);
    const [uploadedDateTime, setUploadedDateTime] = useState('');
    const [base64, setBase64] = useState("");
    const [prepareBase64, setPrepareBase64] = useState(false);
    const [uploadedPhotoUri, setUploadedPhotoUri] = useState(null);
    const [uploadedPreparedPhotoUri, setUploadedPreparedPhotoUri] = useState(null);
    const [viewLoading, setViewLoading] = useState(false);
    const [submitDisabled, setSubmitDisabled] = useState(false);
    const [isPhotoDisplayed, setIsPhotoDisplayed] = useState(null);
    const [formDataLocally, setFormDataLocally] = useState();
    const [descriptionError, setDescriptionError] = useState('');
    const dispatch = useDispatch();

    const [servedPhotoUri, setServedPhotoUri] = useState(null);
    const [servedPhotoLocation, setServedPhotoLocation] = useState(null);
    const [servedPhotoTimestamp, setServedPhotoTimestamp] = useState(null);

    const [preparedPhotoUri, setPreparedPhotoUri] = useState(null);
    const [preparedPhotoLocation, setPreparedPhotoLocation] = useState(null);
    const [preparedPhotoTimestamp, setPreparedPhotoTimestamp] = useState(null);
    const [preparedPhotoLoading, setPreparedPhotoLoading] = useState(false);
    const [toWardenSentOtp, setToWardenSentOtp] = useState(null);
    const [enteredOtp, setEnteredOtp] = useState('');
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [singleClick, setSingleClick] = useState(false);
    const [singleReSendClick, setSingleReSendClick] = useState(false);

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

  useEffect(() => {
    if (photoUri && location) {
      setLoading(false);
      setImgLoading(false);
      setIsPhotoDisplayed(false);
    }
  }, [photoUri,location]);

useEffect(() => {
  if (canceledPermission) {
    navigation.navigate("Daily Meal Report")
  }
},[canceledPermission]);

useEffect(() => {
    setPhotoUri(null);
  },[navigation]);

  useEffect(() => {

    if (!isCameraOpen){
      setLoading(false);
      setImgLoading(false);
      setIsPhotoDisplayed(false);
    }
  }, [isCameraOpen]);


  // const handleCapturePhoto = async (type) => {
  //   if (isPhotoDisplayed) return;
  //   setPhotoUri(null);
  //   setLocation(null);

  //   try {
  //     setLoading(true);
  //     setIsPhotoDisplayed(true);
  //     await capturePhotoWithLocation();
  //   } catch (error) {
  //     setIsPhotoDisplayed(false);
  //     // console.log("Error capturing photo Daily meal Details:", error);
  //   }
  // };

const handleCapturePhoto = async (type) => {
  if (isPhotoDisplayed) return;

  setPhotoUri(null);
  setLocation(null);

  // console.log("type:-", type);
  try {

     switch (type) {
        case 'serve':
          setLoading(true);
          break;
        case 'prepare':
          setPreparedPhotoLoading(true);
          break;
        default:
          break;
      }
    setIsPhotoDisplayed(true);

    const result = await capturePhotoWithLocation();

    // console.log("result:", result);

    if (result) {
      if (type === "serve") {
        setServedPhotoUri(result.photoUri);
        setServedPhotoLocation(result.location);
        setServedPhotoTimestamp(result.timestamp);
      } else if (type === "prepare") {
        setPreparedPhotoUri(result.photoUri);
        setPreparedPhotoLocation(result.location);
        setPreparedPhotoTimestamp(result.timestamp);
      }
    }

//  console.log(" good :", result);    

  } catch (error) {
    setIsPhotoDisplayed(false);
    // console.log("Error capturing photo:", error);
  } finally {
    setIsPhotoDisplayed(false);
    switch (type) {
        case 'serve':
          setLoading(false);
          break;
        case 'prepare':
          setPreparedPhotoLoading(false);
          break;
        default:
          break;
      }
  }
};

  const handleSubmitButton = async () => {
    try {
      // Hide the back button
      navigation.setOptions({ headerBackVisible: false, headerTitleAlign: "center" });

      if (submitDisabled) return;
      setSubmitDisabled(true);

      if (!imageContainerRef.current) {
        setSubmitDisabled(false);
        navigation.setOptions({ headerBackVisible: true });
        if (value === 'Submit') {
          Alert.alert("Error", "Image is mandatory. Please capture an image before submitting.");
        }
        return;
      }

      if (!preparedImageContainerRef.current) {
        setSubmitDisabled(false);
        navigation.setOptions({ headerBackVisible: true });
        if (value === 'Submit') {
          Alert.alert("Error", "Please capture an image before submitting.");
        }
        return;
      }

      const uri = await imageContainerRef.current.capture();
      const preparedUri = await preparedImageContainerRef.current?.capture();

      if (!uri && !preparedUri) {
        setSubmitDisabled(false);
        navigation.setOptions({ headerBackVisible: true });
        if (value === 'Submit') {
        Alert.alert("Error", "Image is mandatory. Please capture an image before submitting.");
        }
        return;
      }

      const resizedImageData = await ImageResizer.createResizedImage(uri, 800, 600, 'PNG', 100);
      let pngUri = resizedImageData.uri;
      let response = await fetch(pngUri);
      let imageBlob = await response.blob();

      if (imageBlob.size > 2 * 1024 * 1024) {
        const resizedAgainData = await ImageResizer.createResizedImage(pngUri, 600, 450, 'PNG', 80);
        pngUri = resizedAgainData.uri;
        response = await fetch(pngUri);
        imageBlob = await response.blob();

        if (imageBlob.size > 2 * 1024 * 1024) {
          setSubmitDisabled(false);
          navigation.setOptions({ headerBackVisible: true });
          if (value === 'Submit') {
          Alert.alert("Error", "Image size exceeds the limit of 2MB.");
          }
          return;
        }
      }

      const resizedPreparedUriImageData = await ImageResizer.createResizedImage(preparedUri, 800, 600, 'PNG', 100);
      let pngPreparedUri = resizedPreparedUriImageData.uri;
      let responsePreparedUri = await fetch(pngPreparedUri);
      let imageBlobPreparedUri = await responsePreparedUri.blob();

      if (imageBlobPreparedUri.size > 2 * 1024 * 1024) {
        const resizedAgainData = await ImageResizer.createResizedImage(pngPreparedUri, 600, 450, 'PNG', 80);
        pngUri = resizedAgainData.uri;
        response = await fetch(pngUri);
        imageBlob = await response.blob();

        if (imageBlob.size > 2 * 1024 * 1024) {
          setSubmitDisabled(false);
          navigation.setOptions({ headerBackVisible: true });
          if (value === 'Submit') {
          Alert.alert("Error", "Image size exceeds the limit of 2MB.");
          }
          return;
        }
      }

      if (!description) {
        setSubmitDisabled(false);
        navigation.setOptions({ headerBackVisible: true });
        if (value === 'Submit') {
        // Alert.alert("Error", "Description is required.");
        setDescriptionError(" Description is required.*")
        }
        return;
      }

      setImgLoading(true);

      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are 0-based
      const day = String(currentDate.getDate()).padStart(2, '0');
      const hours = String(currentDate.getHours()).padStart(2, '0');
      const minutes = String(currentDate.getMinutes()).padStart(2, '0');
      const seconds = String(currentDate.getSeconds()).padStart(2, '0');

      // Format the date as 'YYYY-MM-DDTHH:MM:SS
      const formattedDate = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;

      // console.log(formattedDate);

      const formData = new FormData();
      if(user_post_id){
        formData.append('postid', user_post_id);
      }
      formData.append('hostel_id', hostel_Id);
      formData.append('Desc', description);
      formData.append('timings', meal_type_id);
      formData.append('timings_id', meal_type_id);
      formData.append('UploadedDate', formattedDate);
      formData.append('photo', {
        uri: pngUri,
        type: 'image/png',
        name: 'Img.png',
      });
      formData.append('prepared_photo', {
        uri: pngPreparedUri,
        type: 'image/png',
        name: 'Img_prepared.png',
      });
      formData.append('longitude', servedPhotoLocation?.longitude);
      formData.append('latitude', servedPhotoLocation?.latitude);
      // console.log("FormData prepared for API:", pngUri);
      const jsonData = {
        postid: user_post_id,
        Desc: description,
        timings: meal_type_id,
        timings_id: meal_type_id,
        UploadedDate: formattedDate,
        photo: {
          uri: pngUri,
          name: "Img.png",
          type: "image/png",
        },
        prepared_photo: {
        uri: pngPreparedUri,
        type: 'image/png',
        name: 'Img_prepared.png',
          },
        timestamp: currentDate.getTime(),
        longitude: servedPhotoLocation?.longitude,
        latitude: servedPhotoLocation?.latitude,
      };

      setFormDataLocally(jsonData);

      // console.log("FormData prepared for API:", formData);
      try {
        await props.uploadPhotos(formData);
      } catch (error) {
        // console.log("Network error:", error);
        // Show an error message to the user
        Alert.alert("Network Error", "Failed to upload photos. Please check your connection and try again.");
      }

    } catch (error) {
      // console.log('Error in Daily handleSubmit:', error);
      if (value === 'Submit') {
      Alert.alert("Error", "Failed to submit photo.");
      }
    } finally {
      setLoading(false);
      navigation.setOptions({ headerBackVisible: true });
    }
  };

    useEffect(()=>{
      if(props.messManagementUploadPhotosSuccess ){
        const status = props.messManagementUploadPhotosModal.submittedStatus;
        const message = props.messManagementUploadPhotosModal.submittedStatusmsg ? props.messManagementUploadPhotosModal.submittedStatusmsg : "Something went wrong";
        setImgLoading(false);
        if(status == 200) {
          setSubmitDisabled(false);
              if(value !== 'View'){
                const routes = navigation.getState()?.routes;
                const updatedRoutes = routes.filter(route => route.name !== "Daily Meal Details");
                navigation.dispatch(
                  CommonActions.reset({
                    index: updatedRoutes?.length - 1,
                    routes: updatedRoutes,
                  })
                );
              }else {
                setPhotoUri(null);
                setLocation(null);
                setPhotoConfirmed(false);
                setIsUploadAlertShown(true);
              }
        } else if (status == 202) {
          Alert.alert("Submission was not successful. Please Try again...",message);
            const routes = navigation.getState()?.routes;
            const updatedRoutes = routes.filter(route => route.name !== "Daily Meal Details");
            navigation.dispatch(
              CommonActions.reset({
                index: updatedRoutes?.length - 1,
                routes: updatedRoutes,
              })
            );
        } else {
            // console.log("Daily Meal Submission was not successful:- ",message);
            if (value === 'Submit') {
                Alert.alert("Submission was not successful. Please Try again...",message);
            }
          setSubmitDisabled(false);
        }
        props.setUploadPhotosSuccess();
      }
    },[props.messManagementUploadPhotosSuccess, isUploadAlertShown]);

    useEffect(() => {
      setImgLoading(false);
      setSubmitDisabled(false);
  
      // ✅ Handle offline storage when there's a network error
      const handleOfflineStorage = async () => {
        if (props.messManagementUploadPhotosError?.message === "Network Error") {
          // console.log("No internet, saving data locally...");
  
          let offlineData = await AsyncStorage.getItem("offlineUploads");
          offlineData = offlineData ? JSON.parse(offlineData) : [];
  
          offlineData = offlineData.filter(item => item !== null); // Remove null values

          if (formDataLocally) {
            offlineData.push(formDataLocally);
          }
          
          await AsyncStorage.setItem("offlineUploads", JSON.stringify(offlineData));
  
          // console.log("Data saved for later upload.");
          Alert.alert("Data saved for later upload.");
        }
      };
  
      if (props.messManagementUploadPhotosError) {
        handleOfflineStorage();
        props.setUploadPhotosError();
      }
    }, [props.messManagementUploadPhotosError]);

    useFocusEffect(
      React.useCallback(() => {
      // console.log("get tfpp ID:-",tfpp_id);
      props.setGetUploadedPhotoError();
      props.setGetUploadedPhotoSuccess();

      if (tfpp_id !== null) {
        setUploadedDateTime('');
        setViewLoading(true);
        setUploadedPhotoUri(null);
        setDescription('');
        setBase64('');

        props.setGetUploadedPhotoError();
        props.setGetUploadedPhotoSuccess();

        const fields = {
          tfpp_id : tfpp_id
        }
        props.getUploadedPhoto(fields);
      }
    },[value, tfpp_id]));


    useEffect(() => {
      if(props.isGetUploadedPhotoSuccess){
        let status;
        let message;
        status = props.getUploadedPhotoModel.status_code;
        message = props.getUploadedPhotoModel.status_message ? props.getUploadedPhotoModel.status_message : 'Something Went Wrong';
        if(status === 200){
        const ViewUploadedMealDetails = props.getUploadedPhotoModel;
        setUploadedDateTime(Util.formatDateTime(ViewUploadedMealDetails.uploaded_date_time));
        setBase64(ViewUploadedMealDetails.uploaded_meal_pic);
        setPrepareBase64(ViewUploadedMealDetails.uploaded_prepared_pic);
        setDescription(ViewUploadedMealDetails.meal_description);
        // console.log("View Uploaded Meal Details",props.getUploadedPhotoModel);
      } else {
        if (value !== 'View'){
        Alert.alert("View Meal Details Error. Please Try again...",message);
        }
      }
      setViewLoading(false);
      props.setGetUploadedPhotoSuccess();
      } 
      
      if(props.getUploadedPhotoError) {
        setViewLoading(false);
        props.setGetUploadedPhotoError();
      }
    },[props.isGetUploadedPhotoSuccess, props.getUploadedPhotoError]);

    useEffect(() => {
      setIsUploadAlertShown(false);
    }, [meal_type_id, photoUri]);

    const handleViewImage = (type) => {
  if (type === "serve") {
    if (base64) {
      const imageUri = `data:image/png;base64,${base64}`;
      setUploadedPhotoUri(imageUri);
    } else {
      Alert.alert("Error", "No uploaded Food Serve Photo found.");
    }
  }

  if (type === "prepare") {
    if (prepareBase64) {
      const imageUri = `data:image/png;base64,${prepareBase64}`;
      setUploadedPreparedPhotoUri(imageUri);
    } else {
      Alert.alert("Error", "No uploaded Food Prepared Photo found.");
    }
  }
};

    useEffect(() => {
      if (value === 'View' && (!uploadedPhotoUri && !uploadedPreparedPhotoUri && !uploadedDateTime) ) {
        setViewLoading(true);
      } else {
        setViewLoading(false);
      }
    }, [value, uploadedPhotoUri, uploadedPreparedPhotoUri, uploadedDateTime]);

    const handleSendOtp = () => {
      setSingleClick(true);
      const fields = {
        number: verify_number,
        meal_type_id: meal_type_id,
        hostel_id: hostel_Id,
      }

      console.log("Sent OTP", fields);
      props.sendOtpToWarden(fields);
    }

    const handleReSendOtp = () => {
      setSingleReSendClick(true);
      setEnteredOtp('');
      handleSendOtp();
    }

    useEffect(() => {
      if(props.isSendOtpToWardenSuccess && props.sendOtpToWardenModel){
        // console.log("Send OTP Api response", props.sendOtpToWardenModel);
        let statusCode = props.sendOtpToWardenModel?.statusCode;
        if(statusCode === 200){
          setToWardenSentOtp(true);
        } else {
          Alert.alert("Error", "Failed to send OTP to warden");
          setToWardenSentOtp(false);
        }
        setSingleClick(false);
        setSingleReSendClick(false);
        props.setSendOtpToWardenSuccess();
      }
    },[props.isSendOtpToWardenSuccess]);

    const handleVerifyOtp = () => {

      if(enteredOtp === ''){
        Alert.alert("Error", "Please enter OTP");
        return;
      }

      let fields = {
        number: verify_number,
        otp: enteredOtp
      }

      // console.log("Verify OTP", fields);
      props.verifyOtpToWarden(fields);
    }

    useEffect(() => {
      if(props.isVerifyOtpWardenSuccess && props.verifyOtpWardenModel){
        // console.log("verify OTP Api response", props.verifyOtpWardenModel);
        let statusCode = props.verifyOtpWardenModel?.statusCode;
        if(statusCode === 200){
          setToWardenSentOtp(true);
          setIsOtpVerified(true);
        } else {
          Alert.alert("Error", "Failed to Verify OTP");
          setIsOtpVerified(false);
        }
        props.setVerifyOtpToWardenSuccess();
      }
    },[props.isVerifyOtpWardenSuccess]);


  return (

    <DailyMealDetailsPresentational
        hostel_Code={hostel_Code}
        date={date}
        value={value}
        mealType={mealType}
        menu={meals}
        description={description}
        mealPic_path={mealPic_path}
        Taluk_Name={Taluk_Name}
        setDescription={setDescription}
        capturePhotoWithLocation={()=> handleCapturePhoto('serve')}
        imageContainerRef={imageContainerRef}
        photoUri={photoUri}
        location={location}
        timestamp = { timestamp }
        loading={loading}
        imgLoading = {imgLoading}
        setLoading={setLoading}
        useActionToShowOrHide={value === "Submit"}
        handleSubmitButton={handleSubmitButton}
        handleViewImage={handleViewImage}
        photoConfirmed={photoConfirmed}
        setPhotoConfirmed={setPhotoConfirmed}
        uploadedDateTime={uploadedDateTime}
        uploadedPhotoUri={uploadedPhotoUri}
        uploadedPreparedPhotoUri={uploadedPreparedPhotoUri}
        viewLoading={viewLoading}
        setViewLoading={setViewLoading}
        submitDisabled = {submitDisabled}
        isPhotoDisplayed = {isPhotoDisplayed}
        PermissionError = {PermissionError}
        descriptionError = {descriptionError}
        setDescriptionError = {setDescriptionError}
        handleCapturePreparedPhoto={() => handleCapturePhoto('prepare')}
        messManagementUploadPhotosIn={props.messManagementUploadPhotosIn}
        servedPhotoUri={servedPhotoUri}
        servedPhotoLocation={servedPhotoLocation}
        servedPhotoTimestamp={servedPhotoTimestamp}
        preparedPhotoUri={preparedPhotoUri}
        preparedPhotoLocation={preparedPhotoLocation}
        preparedPhotoTimestamp={preparedPhotoTimestamp}
        preparedImageContainerRef={preparedImageContainerRef}
        preparedPhotoLoading={preparedPhotoLoading}
        verify_otp={verify_otp}
        handleSendOtp={handleSendOtp}
        toWardenSentOtp={toWardenSentOtp}
        handleVerifyOtp={handleVerifyOtp}
        enteredOtp={enteredOtp}
        setEnteredOtp={setEnteredOtp}
        isOtpVerified={isOtpVerified}
        handleReSendOtp={handleReSendOtp}
        singleClick={singleClick}
        singleReSendClick={singleReSendClick}
    />
  )

}

const mapToProps = function (state) {

  return {
    messManagementUploadPhotosModal: state.Daily_Meal_Report.messManagementUploadPhotosModal,
    messManagementUploadPhotosIn: state.Daily_Meal_Report.messManagementUploadPhotosIn,
    messManagementUploadPhotosSuccess: state.Daily_Meal_Report.messManagementUploadPhotosSuccess,
    messManagementUploadPhotosError: state.Daily_Meal_Report.messManagementUploadPhotosError,

    getUploadedPhotoModel: state.Daily_Meal_Report.getUploadedPhotoModel,
    isGetUploadedPhotoIn: state.Daily_Meal_Report.isGetUploadedPhotoIn,
    isGetUploadedPhotoSuccess: state.Daily_Meal_Report.isGetUploadedPhotoSuccess,
    getUploadedPhotoError: state.Daily_Meal_Report.getUploadedPhotoError,

    sendOtpToWardenModel: state.Daily_Meal_Report.sendOtpToWardenModel,
    isSendOtpToWardenIn: state.Daily_Meal_Report.isSendOtpToWardenIn,
    isSendOtpToWardenSuccess: state.Daily_Meal_Report.isSendOtpToWardenSuccess,
    sendOtpToWardenError: state.Daily_Meal_Report.sendOtpToWardenError,

    verifyOtpWardenModel: state.Daily_Meal_Report.verifyOtpWardenModel,
    isVerifyOtpWardenIn: state.Daily_Meal_Report.isVerifyOtpWardenIn,
    isVerifyOtpWardenSuccess: state.Daily_Meal_Report.isVerifyOtpWardenSuccess,
    verifyOtpWardenError: state.Daily_Meal_Report.verifyOtpWardenError,

  }

}


const mapDispatchToProps = function (dispatch) {

  return {
    uploadPhotos: (fields) => dispatch(DailyMealReportActions.uploadPhotos(fields)),
    setUploadPhotosSuccess: () => dispatch(DailyMealReportActions.setUploadPhotosSuccess()),
    setUploadPhotosError: () => dispatch(DailyMealReportActions.setUploadPhotosError()),

    getUploadedPhoto: (fields) => dispatch(DailyMealReportActions.getUploadedPhoto(fields)),
    setGetUploadedPhotoSuccess: () => dispatch(DailyMealReportActions.setGetUploadedPhotoSuccess()),
    setGetUploadedPhotoError: () => dispatch(DailyMealReportActions.setGetUploadedPhotoError()),

    sendOtpToWarden: (fields) => dispatch(DailyMealReportActions.sendOtpToWarden(fields)),
    setSendOtpToWardenSuccess: () => dispatch(DailyMealReportActions.setSendOtpToWardenSuccess()),
    setSendOtpToWardenError: () => dispatch(DailyMealReportActions.setSendOtpToWardenError()),

    verifyOtpToWarden: (fields) => dispatch(DailyMealReportActions.verifyOtpToWarden(fields)),
    setVerifyOtpToWardenSuccess: () => dispatch(DailyMealReportActions.setVerifyOtpToWardenSuccess()),
    setVerifyOtpToWardenError: () => dispatch(DailyMealReportActions.setVerifyOtpToWardenError()),

  }

}


export default connect(mapToProps, mapDispatchToProps)(DailyMealDetailsContainer)