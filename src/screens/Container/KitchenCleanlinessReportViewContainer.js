import React, { useEffect, useState } from 'react'
import { useUser } from '../Utils/UserProvider';
import { useRoute, useFocusEffect } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { connect } from 'react-redux';
import * as KitchenCleanlinessReportAction from '../../Actions/KitchenCleanlinessReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import KitchenCleanlinessReportViewPresentational from '../Presentational/KitchenCleanlinessReportViewPresentational';
import Util from '../Utils/Util';

const KitchenCleanlinessReportViewContainer = (props) => {
    const route = useRoute();
    const navigation = useNavigation();
    const { hostel_Id, level_id} = useUser();
    const { date, apiDate, hostel_id, mealType, meal_type_id, viewAnswer } = route.params;
    const [SubmissionDateAndTime, setSubmissionDateAndTime] = useState('');
    const [questionList, setQuestionList] = useState([]);
    const [Loading, setLoading] = useState(false);
    const [path, setPath] = useState('');
    const [uploadedPhotoUri, setUploadedPhotoUri] = useState(null);
    const [isImgVisible, setIsImgVisible] = useState(false);
    const [isImageLoading, setIsImageLoading] = React.useState(false);
    const [forceUpdate, setForceUpdate] = useState(0);
    const [ViewAnswer, setViewAnswer] = useState(null);
    const [xyz, setXyz] = useState(0);

    useEffect(
        // React.useCallback(
            () => {
            setQuestionList([]);
            setLoading(true);
            setViewAnswer(viewAnswer);
            const fields = {
                hostel_id : [1,2,3,4].includes(level_id) ? hostel_id : hostel_Id,
                kcm_id : meal_type_id,
                date : apiDate,
            }

            // console.log("fields :-",fields)
            props.kitchenCleanlinessUploadPhotosForEachQuestions(fields);

            return () => {
                setQuestionList([]);
                setLoading(false);
              };

        },[hostel_id, meal_type_id, apiDate, ViewAnswer]
    ); 

    useEffect(() => {
        if(props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){
            const question_List = props.kitchenCleanlinessReportPhotoUploadForEachQuesModal.question_list;
            // console.log("question_List:-",question_List);
            setQuestionList(question_List);
            setSubmissionDateAndTime(Util.formatDateTime(props.kitchenCleanlinessReportPhotoUploadForEachQuesModal.date));
            setLoading(false);
        }

    },[props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess]);

    useFocusEffect(
        React.useCallback(() => {
        if(ViewAnswer && props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess){
            const question_List = props.kitchenCleanlinessReportPhotoUploadForEachQuesModal.question_list;
            // console.log("question_List for viewAnswer:-",question_List);
            setQuestionList(question_List);
            setSubmissionDateAndTime(Util.formatDateTime(props.kitchenCleanlinessReportPhotoUploadForEachQuesModal.date));
            setLoading(false);
        }
    },[ViewAnswer, props.kitchenCleanlinessReportPhotoUploadForEachQuesSuccess]));

    const handleContinue = () => {
        navigation.goBack();
    };

   const handleEditOption = (questionId) => {

    navigation.navigate("Edit Answers", {
        date: date,
        apiDate: apiDate,
        hostel_id: hostel_id,
        mealType: mealType,
        meal_type_id: meal_type_id,
        viewQuestionId: questionId,
        QuestionList: questionList,
    });
   }

    useEffect(()=> {
        if (path !== undefined && path !== '') {
            // console.log("image path:-",path);
            let fields = {
                path: path
            };
            setXyz(1);
            props.getUploadDocumnetMobile(fields);
        }
        // forceUpdate is used for multi time image view.
    },[path, forceUpdate]);

    
    useEffect(() => {
        if(props.isGetUploadDocumnetMobileSuccess && xyz === 1){
            const Base64 = props.getUploadDocumnetMobileModel?.data;
            setXyz(0);
            if (Base64) {
                handleViewImage(Base64);
            } else {
                // console.log("Invalid Base64 data received.");
            }
            props.setGetUploadDocumnetMobileSuccess();
        } else {
            setLoading(false);
        }
    },[props.isGetUploadDocumnetMobileSuccess]);

    const handleViewImage = (base64) => {
        if (base64) {
            const trimmedBase64 = base64.trim();
            // console.log("Base64 Data:", trimmedBase64.substring(0, 100));
          const imageUri = `data:image/png;base64,${trimmedBase64}`;
          setUploadedPhotoUri(imageUri);
      } else {
          Alert.alert("Error", "No uploaded photo found.");
      }
      }

      useEffect(()=> {
        if(ViewAnswer) {
            setLoading(false);
        }
    },[ViewAnswer]);

  return (
    <KitchenCleanlinessReportViewPresentational
        mealType = { mealType }
        meal_type_id = { meal_type_id }
        questionList = { questionList }
        Loading = { Loading }
        SubmissionDateAndTime = { SubmissionDateAndTime }
        setPath = { setPath }
        isImgVisible = { isImgVisible }
        setIsImgVisible = { setIsImgVisible }
        uploadedPhotoUri = { uploadedPhotoUri }
        setUploadedPhotoUri = { setUploadedPhotoUri }
        isImageLoading={ isImageLoading }
        setIsImageLoading={ setIsImageLoading }
        viewAnswer = { ViewAnswer }
        handleEditOption = { handleEditOption }
        handleContinue = { handleContinue }
        setForceUpdate = {setForceUpdate}
    />
  )
}

const mapToProps = function (state) {
    return {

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
    }
}

const mapDispatchToProps = function (dispatch) {
    return {

        kitchenCleanlinessUploadPhotosForEachQuestions: (fields) => dispatch(KitchenCleanlinessReportAction.kitchenCleanlinessUploadPhotosForEachQuestions(fields)),
        setkitchenCleanlinessUploadPhotosForEachQuesSuccess: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosForEachQuesSuccess()),
        setkitchenCleanlinessUploadPhotosForEachQuesError: () => dispatch(KitchenCleanlinessReportAction.setkitchenCleanlinessUploadPhotosForEachQuesError()),

        getUploadDocumnet: (fields) => dispatch(CommanApiActions.getUploadDocumnet(fields)),
        setGetUploadDocumnetSuccess: () => dispatch(CommanApiActions.setGetUploadDocumnetSuccess()),
        setGetUploadDocumnetError: () => dispatch(CommanApiActions.setGetUploadDocumnetError()),

        getUploadDocumnetMobile:(fields) => dispatch(CommanApiActions.getUploadDocumnetMobile(fields)),
        setGetUploadDocumnetMobileSuccess:(fields) => dispatch(CommanApiActions.setGetUploadDocumnetMobileSuccess(fields)),
    }
}

export default connect(mapToProps, mapDispatchToProps)(KitchenCleanlinessReportViewContainer);