import React, { useState, useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert, TextInput, Platform, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { connect } from 'react-redux';
import { useRoute, useNavigation, CommonActions } from '@react-navigation/native';
import InspectQuestionComponent from '../Components/InspectQuestionComponent';
import useCameraWithLocation from '../Utils/useCameraWithLocation';
import { pick, types } from '@react-native-documents/picker';
import * as HostelInspectionReportActions from '../../Actions/HostelInspectionReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import { useUser } from '../Utils/UserProvider';
import LineDotsLoader from '../Components/LineDotsLoader';
import RNFS from 'react-native-fs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, { AndroidImportance, AndroidCategory, AndroidVisibility } from '@notifee/react-native';
import notificationIcon from '../../Asset/images/HMISLogo.png';

const InspectionActivityQuestions = (props) => {
  const { t } = useTranslation();
  const { user_post_id } = useUser();
  const route = useRoute();
  const navigation = useNavigation();
  const { hostel_code, selected_hostel_Id, edit_Value, report_id, hostelCode, hostelId} = route.params;
  const { capturePhotoWithLocation, photoUri, location, setPhotoUri, setLocation , timestamp, PermissionError} = useCameraWithLocation();
  const [currentSection, setCurrentSection] = useState(0);
  const [allAnswers, setAllAnswers] = useState({});
  const QUESTIONS_PER_SECTION = 10;
  const groupedQuestions = [];
  const [selectedDocumentName, setSelectedDocumentName] = useState({});
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes
  const [captureLoading, setCaptureLoading] = useState({});
  const [inspectionOfficerName, setInspectionOfficerName] = useState("");
  const [designation_Id, setDesignation_Id] = useState('');
  const [employeed_Id, setEmployee_Id] = useState();
  const [questionListOfInsp, setQuestionListOfInsp] = useState([]);
  const [loading, setLoading] = useState(false);
  const [finalComment, setFinalComment] = useState('');
  const [SubmittedAnswerId, setSubmittedAnswerId] = useState(0);
  const ChangeLanguage = AsyncStorage.getItem('appLanguage');
  const [language, setLanguage] = useState('en');
  const [hideNextSubmitButton, setHideNextSubmitButton] = useState(false);
  const [answeredQuestionList, setAnsweredQuestionList] = useState([]);
  const [editLoading, setEditLoading] = useState(false);
  const [path, setPath] = useState('');
  const [uploadedPhotoUri, setUploadedPhotoUri] = useState(null);
  const [downloadMode, setDownloadMode] = useState(null);
  const [viewMode, setViewMode] = useState(null);
  const [isImgVisible, setIsImgVisible] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [originalAnswers, setOriginalAnswers] = useState({});
  const [downloadingQuestionId, setDownloadingQuestionId] = useState(null);
  const DOWNLOAD_NOTIFICATION_ID = 'File-Download-ID';
  const yesOptions = ['Yes', 'ಹೌದು'];
  const noOptions = ['No', 'ಇಲ್ಲ'];
  const [atrRequired, setAtrRequired] = useState(null);

  const handleYesNoSelection = (value) => {
    setAtrRequired(value);
  };

  useEffect(() => {
    if (answeredQuestionList?.length && questionListOfInsp?.length) {
      // jumpToFirstIncompleteSection();

      populateAnswersFromSubmitted(0);
    }
  }, [answeredQuestionList, questionListOfInsp]);

  const jumpToFirstIncompleteSection = () => {
    if (!answeredQuestionList?.length && !questionListOfInsp?.length) return;

    const groupedQuestionsTemp = [];
    for (let i = 0; i < questionListOfInsp?.length; i += QUESTIONS_PER_SECTION) {
      groupedQuestionsTemp.push(questionListOfInsp.slice(i, i + QUESTIONS_PER_SECTION));
    }

    const answeredIds = answeredQuestionList.map(a => a.question_id);

    let sectionIndex = 0;
    for (let i = 0; i < groupedQuestionsTemp?.length; i++) {
      const section = groupedQuestionsTemp[i];
      const allAnswered = section.every(q => answeredIds.includes(q.question_id));
      if (!allAnswered) {
        sectionIndex = i;
        break;
      }
    }

    setCurrentSection(sectionIndex);
    // setEditLoading(false);
  };

const hasSectionChanges = (sectionQuestions) => {
  return sectionQuestions.some(question => {
    const current = allAnswers[question.question_id];
    const original = originalAnswers[question.question_id];

    if (!original) return true;

    if (JSON.stringify(current?.answer) !== JSON.stringify(original?.answer)) {
      return true;
    }

    // Compare photos
    if (question.capture_photo) {
      const currentPhoto = current?.photoUri || '';
      const originalPhoto = original?.output_photoUri ? original?.photoUri : original?.output_photoUri || '';

      const currentPhotoName = currentPhoto.split('/').pop();
      const originalPhotoName = originalPhoto.split('/').pop();

      // console.log("currentPhotoName,originalPhotoName:-",currentPhotoName, originalPhotoName);

      if (currentPhotoName !== originalPhotoName) {
        return true;
      }
    }

    if (question.upload_file) {
      let currentFileName = '';
      if (current?.fileData && typeof current.fileData === 'object' && current.fileData.fileName) {
        currentFileName = current.fileData.fileName;
      } else if (current?.output_fileData) {
        currentFileName = current.output_fileData.split('/').pop();
      }

      let originalFileName = '';
      if (original?.fileData && typeof original.fileData === 'object' && original.fileData.fileName) {
        originalFileName = original.fileData.fileName;
      } else if (original?.output_fileData) {
        originalFileName = original.output_fileData.split('/').pop();
      } else if (original?.fileData === '') {
        originalFileName = '';
      }

      // console.log("currentFileName, originalFileName:-", currentFileName, originalFileName);

      if (currentFileName !== originalFileName) {
        // console.log("File changed:", {
        //   currentFileName, 
        //   originalFileName,
        //   currentFileData: current?.fileData,
        //   originalFileData: original?.fileData
        // });
        return true;
      }
    }

    return false;
  });
};

  for (let i = 0; i < questionListOfInsp?.length; i += QUESTIONS_PER_SECTION) {
    groupedQuestions.push(questionListOfInsp.slice(i, i + QUESTIONS_PER_SECTION));
  }

  let isLastSection = currentSection === groupedQuestions?.length - 1;
  let isFirstSection = currentSection === 0;

    useEffect(()=>{
      setEditLoading(true);
       if(report_id) {
        props.InspectionReportView(report_id);
        // console.log("report_id",report_id);
      } else {
        props.InspectionReportView(SubmittedAnswerId);
        // console.log("SubmittedAnswerId",SubmittedAnswerId);
      }
    },[edit_Value, report_id, SubmittedAnswerId, currentSection]);

    useEffect(()=> {
      if(props.isinspectionReportViewByReportIdSuccess){
       let viewInspectionList = props.inspectionReportViewByReportIdModel?.answer_result;
       setAnsweredQuestionList(viewInspectionList);
      //  console.log("inspectionReport ViewBy ReportId Edit scr data:- ",props.inspectionReportViewByReportIdModel);
       props.setInspectionReportViewSuccess();
      }
    },[props.isinspectionReportViewByReportIdSuccess]);

    useEffect(() => {
      const loadLanguagePreference = async () => {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');
        if (savedLanguage) {
          setLanguage(savedLanguage);
        }
      };
      loadLanguagePreference();
    }, [ChangeLanguage]);

   useEffect(()=> {
        setLoading(true);

        props.InspectionReportQuestionsByPostId({
          HostelCode: edit_Value === true ? hostelCode : hostel_code,
          post_id: user_post_id,
          is_edit: edit_Value === true ? edit_Value : false,
        });
    },[user_post_id, hostel_code, hostelCode, edit_Value]);

  useEffect(()=> {
    if(props.isInspectionQuestionsSuccess){
      setLoading(false);

      const status_Code = props.inspectionQuestionsModel?.statusCode;
                  const msg = props.inspectionQuestionsModel?.message;
                  if (status_Code === 202) {
                  Alert.alert(
                    "Please Check!!",
                    msg,
                    [
                      {
                        text: "OK",
                        onPress: () => {
                          navigation.replace("List of Hostel Inspection Report");
                        },
                      },
                    ],
                    { cancelable: false }
                  );
                  return;
                }
      const inspectionReportByHostelDetails = props.inspectionQuestionsModel?.data;

      setDesignation_Id(inspectionReportByHostelDetails?.emp_details?.designation_id);
      setEmployee_Id(inspectionReportByHostelDetails?.emp_details?.employee_id); 
      setInspectionOfficerName(inspectionReportByHostelDetails?.emp_details?.employee_name);
      setQuestionListOfInsp(inspectionReportByHostelDetails?.question_details);
      // console.log("inspectionReportByHostelCodeModel:- ",props.inspectionQuestionsModel);
      props.setInspectionReportQuestionsByPostIdSuccess();

    } else if (props.inspectionQuestionsError) {
      // console.log("Inspection questions error: ", props.inspectionQuestionsError);
      setLoading(false);
      Alert.alert(t('fetch_Ques_error_header'), t('fetch_Ques_error'));
      props.setInspectionReportQuestionsByPostIdError();
    }
  },[props.isInspectionQuestionsSuccess, props.inspectionQuestionsError]);

const populateAnswersFromSubmitted = (sectionIndex) => {
  const sectionQuestions = groupedQuestions[sectionIndex];
  const sectionAnswers = {};

  sectionQuestions.forEach((question) => {
    const submitted = answeredQuestionList.find(
      a => a.question_id === question.question_id
    );

    if (submitted) {
      let parsedAnswer = '';

      if (Array.isArray(submitted.answerOptions) && submitted.answerOptions?.length > 0) {
        if (submitted.answerOptions?.length === 1) {
          // Single-select dropdown
          parsedAnswer = submitted.answerOptions[0];
        } else {
          // Multi-select checkbox
          parsedAnswer = submitted.answerOptions;
        }
      } else {
        parsedAnswer = submitted.answer || '';
      }

      sectionAnswers[question.question_id] = {
        answer: parsedAnswer,
        photoUri: submitted.input_capture_photo || '',
        fileData: submitted.input_upload_file || '',
        output_photoUri: submitted.output_capture_photo || '',
        output_fileData: submitted.output_upload_file || ''
      };
    }
  });
  // console.log("populateAnswersFromSubmitted answers:-", sectionAnswers);

  setOriginalAnswers(prev => ({ ...prev, ...sectionAnswers }));
  setAllAnswers(prev => ({ ...prev, ...sectionAnswers }));
  // console.log("Submitted answers from API:-", allAnswers);
  setEditLoading(false);
};

const handleNext = async () => {
  // console.log('Next Pressed:', allAnswers);

  navigation.setOptions({ headerBackVisible: false, headerTitleAlign: "center" });
  setHideNextSubmitButton(true);

  if (!isCurrentSectionComplete()) {
    setHideNextSubmitButton(false);
    navigation.setOptions({ headerBackVisible: true });
    Alert.alert(t('incom_head_data'), t('incomplete_data')); 
    return;
  }

  const currentQuestions = groupedQuestions[currentSection];
  
 let sectionHasChanges = hasSectionChanges(currentQuestions);

//  console.log("sectionHasChanges",sectionHasChanges);

  if (!sectionHasChanges) {
    setCurrentSection(currentSection + 1);
    setHideNextSubmitButton(false);
    populateAnswersFromSubmitted(currentSection + 1);
    navigation.setOptions({ headerBackVisible: true });
    return;
  }

  let formDataArray = transformAnswersToFormData(
    allAnswers, 
    questionListOfInsp,
    true,
    currentSection,
  );
  
  const fields = {
    status_code: '',
    status_msg: '',
    dwhir_id: report_id ? report_id : SubmittedAnswerId ? SubmittedAnswerId : 0,
    emp_id: employeed_Id,
    emp_name: inspectionOfficerName,
    emp_desg_id: designation_Id,
    hostel_id: selected_hostel_Id ? selected_hostel_Id : hostelId ? hostelId : 0,
    post_id: user_post_id,
    final_comment: finalComment,
    completed_status: isLastSection ? true : false,
  };

  const formData = new FormData();
  for (const key in fields) {
    formData.append(key, fields[key]);
  }

 formDataArray.forEach((item, index) => {
  formData.append(`answer_result[${index}].question_id`, item.question_id);
  formData.append(`answer_result[${index}].question_e`, item.question_e);
  formData.append(`answer_result[${index}].question_k`, item.question_k);
  formData.append(`answer_result[${index}].answer_type_id`, item.answer_type_id);
  formData.append(`answer_result[${index}].answer`, item.answer);

  if (Array.isArray(item.answerOptions)) {
    item.answerOptions.forEach((opt, optIndex) => {
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].id`, opt.id);
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].name`, opt.name);
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].name_k`, opt.name_k);
    });
  }

  if (item.input_capture_photo?.uri) {
    formData.append(`answer_result[${index}].input_capture_photo`, {
      uri: item.input_capture_photo.uri,
      type: item.input_capture_photo.mimeType,
      name: item.input_capture_photo.fileName,
    });
  }

  if (item.input_upload_file?.uri) {
    formData.append(`answer_result[${index}].input_upload_file`, {
      uri: item.input_upload_file.uri,
      type: item.input_upload_file.mimeType,
      name: item.input_upload_file.fileName,
    });
  }

  formData.append(`answer_result[${index}].output_capture_photo`, '');
  formData.append(`answer_result[${index}].output_upload_file`, '');
});

  // console.log('Next formdata:', formData);
  const fileValidation = await Promise.all(
      formDataArray.map(async (item) => {
        if (item.input_upload_file?.uri) {
          const exists = await RNFS.exists(item.input_upload_file.uri);
          if (!exists) {
            return `File not found for question ${item.question_id}`;
          }
        }
        return null;
      })
    );

    const errors = fileValidation.filter(Boolean);
    if (errors?.length > 0) {
      setHideNextSubmitButton(false);
      navigation.setOptions({ headerBackVisible: true });
      Alert.alert('File Error', errors.join('\n'));
      return;
    }
  props.setSubmitAllAnswerTypeInspectionReportSuccess();
  props.SubmitAllAnswerTypeInspectionReport(formData);
};

const isCurrentSectionComplete = () => {
  const currentQuestions = groupedQuestions[currentSection];

  // First check if all answers exist in the submitted answers
  const allSubmitted = currentQuestions.every(question => {
    const submittedAnswer = answeredQuestionList?.find(a => a.question_id === question.question_id);
    return submittedAnswer !== undefined;
  });

  if (allSubmitted) {
    return true;
  }

  return currentQuestions.every((question) => {
    const answerData = allAnswers[question.question_id];
    const submittedAnswer = answeredQuestionList?.find(a => a.question_id === question.question_id);
    
    // If we have a submitted answer, consider it complete
    if (submittedAnswer) {
      return true;
    }

    // Otherwise check the current answer data
    if (!answerData) {
      return false;
    }

    const { answer, photoUri, fileData } = answerData;

    const isPhotoRequired = question.capture_photo && question.is_mandatory_photo;
    const hasPhoto = !!photoUri;

    const isFileRequired = question.upload_file && question.is_mandatory_file;
    const hasFile = !!(fileData && fileData.fileUri);

    let hasValidAnswer = false;
    
    switch (question.answer_type_id) {
      case 2: // Text
      case 5: // DateTime
      case 6: // Yes/No
        hasValidAnswer = !!answer;
        break;
        
      case 3: // Single Select
        hasValidAnswer = !!(answer && (answer.name || answer.id));
        break;
        
      case 4: // Multi Select
        hasValidAnswer = Array.isArray(answer) && answer?.length > 0;
        break;
        
      case 7: // Photo only
        hasValidAnswer = hasPhoto;
        break;
        
      case 8: // File only
        hasValidAnswer = hasFile;
        break;
        
      default:
        hasValidAnswer = !!answer;
    }

    if (isPhotoRequired && isFileRequired) {
      return hasValidAnswer && hasPhoto && hasFile;
    }
    else if (isPhotoRequired) {
      return hasValidAnswer && hasPhoto;
    }
    else if (isFileRequired) {
      return hasValidAnswer && hasFile;
    }
    else {
      return hasValidAnswer;
    }
  });
};

const isSectionFullyAnswered = (sectionIndex) => {
  const sectionQuestions = groupedQuestions[sectionIndex];

  return sectionQuestions.every((question) => {
    const answerData = allAnswers[question.question_id];
    if (!answerData) return false;

    const { answer, photoUri, fileData } = answerData;

    const isPhotoRequired = question.capture_photo && question.is_mandatory_photo;
    const hasPhoto = !!photoUri;

    const isFileRequired = question.upload_file && question.is_mandatory_file;
    const hasFile = !!(fileData && fileData.fileUri);

    let hasValidAnswer = false;
    
    switch (question.answer_type_id) {
      case 2: // Text
      case 5: // DateTime
      case 6: // Yes/No
        hasValidAnswer = !!answer;
        break;
        
      case 3: // Single Select
        hasValidAnswer = !!(answer && (answer.name || answer.id));
        break;
        
      case 4: // Multi Select
        hasValidAnswer = Array.isArray(answer) && answer?.length > 0;
        break;
        
      case 7: // Photo only
        hasValidAnswer = hasPhoto;
        break;
        
      case 8: // File only
        hasValidAnswer = hasFile;
        break;
        
      default:
        hasValidAnswer = !!answer;
    }

    if (isPhotoRequired && isFileRequired) {
      return hasValidAnswer && hasPhoto && hasFile;
    }
    else if (isPhotoRequired) {
      return hasValidAnswer && hasPhoto;
    }
    else if (isFileRequired) {
      return hasValidAnswer && hasFile;
    }
    else {
      return hasValidAnswer;
    }
  });
};

const transformAnswersToFormData = (answers, questionsList, currentSectionOnly = false, currentSectionIndex = 0) => {
   return questionsList
    .map((question, index) => {

      if (currentSectionOnly) {
        const sectionStart = currentSectionIndex * QUESTIONS_PER_SECTION;
        const sectionEnd = sectionStart + QUESTIONS_PER_SECTION;
        // console.log("data getting:-",sectionStart, sectionEnd);
        if (index < sectionStart || index >= sectionEnd) {
          return null;
        }
      }

    const questionId = question.question_id;
    const response = answers[questionId] || {};

    let answer = '';
    let answerOptions = [];
    let input_capture_photo = null;
    let input_upload_file = null;

    if ((question.capture_photo || response.photoUri) && response.photoUri) {
      input_capture_photo = {
        uri: response.photoUri,
        mimeType: response.mimeType || 'image/jpeg',
        fileName: response.fileName || `photo_${questionId}.jpg`
      };
    } else {
        // console.log(`Photo file not found: ${response?.photoUri}`);
    }

    if ((question.upload_file || response.fileData?.fileUri) && response.fileData?.fileUri) {
      input_upload_file = {
        uri: response.fileData?.fileUri,
        mimeType: response.fileData.mimeType || 'application/octet-stream',
        fileName: response.fileData.fileName || `file_${questionId}`
      };
    } else {
        // console.log(`File not found: ${response?.fileData?.fileUri}`);
      }

    switch (question.answer_type_id) {
      case 2:
      case 5:
      case 6:
        answer = response.answer || '';
        break;

      case 3:
        answer = response.answer?.name || '';
        answerOptions = response.answer
          ? [{ id : response.answer.id, name: response.answer.name, name_k: response.answer.name_k }]
          : [];
        break;

      case 4:
        answerOptions = Array.isArray(response.answer)
          ? response.answer.map((opt) => ({
              id : opt.id,
              name: opt.name,
              name_k: opt.name_k,
            }))
          : [];
        answer = Array.isArray(response.answer)
          ? response.answer.map((opt) => opt.name).join(', ')
          : '';
        break;

      default:
        answer = response.answer || '';
    }

    return {
      question_id: question.question_id,
      question_e: question.question_name,
      question_k: question.question_name_k || '',
      answer_type_id: question.answer_type_id,
      answer,
      answerOptions,
      input_capture_photo,
      input_upload_file,
      output_capture_photo:'',
      output_upload_file: ''
    };
  }).filter(item => item !== null && (
      item.answer !== '' ||
      (item.answerOptions && item.answerOptions?.length > 0) ||
      item.input_capture_photo?.uri ||
      item.input_upload_file?.uri
  ));
};

  const handlePrevious = () => {
    if (!isFirstSection) {
      const prevSectionIndex = currentSection - 1;
      populateAnswersFromSubmitted(prevSectionIndex);
      setCurrentSection(currentSection - 1);
    }
  };

const handleSubmitConfirmation = () => {

  if (!isSectionFullyAnswered(currentSection)) {
    Alert.alert(t('incom_head_data'), t('incomplete_data')); 
    return;
  }

  Alert.alert(
    t('conf_head_msg'),
    t('conf_head_msg_data'),
    [
      {
        text: t('cancel'),
        style: "cancel",
        // onPress: () => {
        //   console.log("Submission cancelled");
        // }
      },
      {
        text: t('yes'),
        onPress: () => handleSubmit()
      }
    ],
    { cancelable: false }
  );
};

const handleSubmit = async () => {
  // console.log('Submit Pressed:', allAnswers);

  navigation.setOptions({ headerBackVisible: false, headerTitleAlign: "center" });

  setHideNextSubmitButton(true);
  if (!isSectionFullyAnswered(currentSection)) {
    setHideNextSubmitButton(false);
    navigation.setOptions({ headerBackVisible: true });
    Alert.alert(t('incom_head_data'), t('incomplete_data')); 
    return;
  }

  if (!finalComment){
    setHideNextSubmitButton(false);
    navigation.setOptions({ headerBackVisible: true });
    Alert.alert(t('final_cmt_miss'), t('final_cmt_miss_data'));
    return;
  }

  const completed_status = true;

  let formDataArray = transformAnswersToFormData(
    allAnswers, 
    questionListOfInsp,
    true,
    currentSection,
  );

  // console.log('formDataArray:- ', formDataArray);
  const fields = {
    status_code: '',
    status_msg: '',
    dwhir_id: report_id ? report_id : SubmittedAnswerId ? SubmittedAnswerId : 0,
    emp_id: employeed_Id,
    emp_name: inspectionOfficerName,
    emp_desg_id: designation_Id,
    hostel_id: selected_hostel_Id,
    post_id: user_post_id,
    final_comment: finalComment,
    completed_status: completed_status,
    ATR_required: yesOptions.includes(atrRequired) ? true : false,
  };

  const formData = new FormData();
  for (const key in fields) {
    formData.append(key, fields[key]);
  }

 formDataArray.forEach((item, index) => {
  formData.append(`answer_result[${index}].question_id`, item.question_id);
  formData.append(`answer_result[${index}].question_e`, item.question_e);
  formData.append(`answer_result[${index}].question_k`, item.question_k);
  formData.append(`answer_result[${index}].answer_type_id`, item.answer_type_id);
  formData.append(`answer_result[${index}].answer`, item.answer);

  if (Array.isArray(item.answerOptions)) {
    item.answerOptions.forEach((opt, optIndex) => {
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].id`, opt.id);
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].name`, opt.name);
      formData.append(`answer_result[${index}].answerOptions[${optIndex}].name_k`, opt.name_k);
    });
  }

  if (item.input_capture_photo?.uri) {
    const fileObj = {
      uri: item.input_capture_photo?.uri,
      type: item.input_capture_photo?.mimeType || "image/jpeg",
      name: item.input_capture_photo?.fileName || `photo_${item.question_id}.jpg`,
    };
    // console.log("Appending capture photo:", fileObj);
    formData.append(`answer_result[${index}].input_capture_photo`, fileObj);
  }

  if (item.input_upload_file?.uri) {
  const resolvedUri = item.input_upload_file.uri.startsWith("file://")
    ? item.input_upload_file.uri
    : `file://${item.input_upload_file.uri}`;

  const fileObj = {
    uri: resolvedUri,
    type: item.input_upload_file.mimeType || "application/octet-stream",
    name: item.input_upload_file.fileName || `file_${item.question_id}`,
  };

  // console.log("Appending upload file:", fileObj);
  formData.append(`answer_result[${index}].input_upload_file`, fileObj);
}

  formData.append(`answer_result[${index}].output_capture_photo`, '');
  formData.append(`answer_result[${index}].output_upload_file`, '');
});

  // console.log('Submitting:', formData );
  const fileValidation = await Promise.all(
      formDataArray.map(async (item) => {
        if (item.input_upload_file?.uri) {
          const exists = await RNFS.exists(item.input_upload_file.uri);
          if (!exists) {
            return `File not found for question ${item.question_id}`;
          }
        }
        return null;
      })
    );

    const errors = fileValidation.filter(Boolean);
    if (errors?.length > 0) {
      navigation.setOptions({ headerBackVisible: true });
      setHideNextSubmitButton(false);
      Alert.alert('File Error', errors.join('\n'));
      return;
    }

  props.SubmitAllAnswerTypeInspectionReport(formData);
};

useEffect(() => {
  if (props.isAllAnswerTypeInspectionReportSubmitSuccess) {
    // console.log("Submitted Response:-", props.AllAnswerTypeInspectionReportSubmitModel);
    const response = props.AllAnswerTypeInspectionReportSubmitModel;
    const status_code = response?.status_code;
    const status_msg = response?.status_msg;

    setHideNextSubmitButton(false);
    navigation.setOptions({ headerBackVisible: true });

    if (response?.error) {
      const msg =  response?.error ? response?.error ? response?.error === "Failed to connect to /106.51.236.149:8443" ? t('error_msg') : response?.error : response?.error : response?.error;
      Alert.alert(t('error_msg_head'), msg);
    } 

    if(status_code === 200) {

      setSubmittedAnswerId(props.AllAnswerTypeInspectionReportSubmitModel?.dwhir_id);

      if (!isLastSection) {
        // setCurrentSection(currentSection + 1);
        setCurrentSection(prev => prev + 1);
      } else {
        Alert.alert(
          t('success'), 
          t('success_msg'),
          [
            {
              text: t('yes'),
              onPress: () => {
                const routes = navigation.getState()?.routes;
                const updatedRoutes = routes.filter(
                  route => route.name !== "Inspection Activity Questions"
                );
                navigation.dispatch(
                  CommonActions.reset({
                    index: updatedRoutes?.length - 1,
                    routes: updatedRoutes,
                  })
                );
              }
            }
          ]
        );
      }
      } else if (status_code){
        Alert.alert(t('fail_msg_head'), status_msg);
        setHideNextSubmitButton(false);
      }
      props.setSubmitAllAnswerTypeInspectionReportSuccess();
  }
}, [props.isAllAnswerTypeInspectionReportSubmitSuccess]);

const resolveFilePath = async (uri) => {
  if (Platform.OS === 'android' && uri.startsWith('content://')) {
    try {
      const destPath = `${RNFS.CachesDirectoryPath}/${Date.now()}_tempfile`;
      await RNFS.copyFile(uri, destPath);
      return destPath;
    } catch (e) {
      // console.log('Error copying file:', e);
      return null;
    }
  } 
  return uri;
};

  const pickDocument = async (questionId, onFilePicked) => {
  try {

    const [result] = await pick({
      type: [ types.pdf, types.images ],
      allowMultiSelection: false,
      copyTo: 'cachesDirectory'
    });

    if (!result) return;

    const fileType = result.mimeType || result.type || '';
    const fileSize = result.size || 0;

    if (fileType.includes('pdf') && fileSize > MAX_FILE_SIZE) {
      Alert.alert(
        t('file_large_head'), 
        t('file_large_head_msg')
      );
      return;
    }

    const documentName = result.name || result.uri.split('/').pop();

    const resolvedUri = await resolveFilePath(result.uri);
    if (!resolvedUri) {
      Alert.alert(t('file_error_header'), t('file_error'));
      return;
    }

    const fileData = {
      fileName: documentName,
      fileUri: resolvedUri.startsWith('file://') ? resolvedUri : `file://${resolvedUri}`,
      mimeType: result.type || (fileType.includes('pdf') ? 'application/pdf' : 'image/jpeg'),
    };

    setSelectedDocumentName(prev => ({
      ...prev,
      [questionId]: fileData.fileName
    }));

    if (onFilePicked) {
      onFilePicked(fileData);
    }

  } catch (err) {
    // console.log("Document picker error:", err);
  }
};

const isAnyCaptureLoading = () => {
  return Object.values(captureLoading).some(loading => loading === true);
};

useEffect(()=> {
    if (path && path !== '') {
        let fields = {
            path: path
        };
        props.getUploadDocumnetMobile(fields);
    }
},[path]);

useEffect(() => {
  if (!props.isGetUploadDocumnetMobileSuccess) return;

  const Base64 = props.getUploadDocumnetMobileModel?.data;

  // console.log("Base64", (Base64?.substring(0, 80)+ '...' || ''));

  if (!Base64 || Base64 === undefined || typeof Base64 !== 'string' || Base64.trim().length === 0) {
    // console.log("No file data received");
    props.setGetUploadDocumnetSuccess();
    navigation.setOptions({ headerBackVisible: true });
    setIsImgVisible(false)
    setDownloadingQuestionId(null);
    return;
  }

  if (viewMode === 'view') {
    handleViewImage(Base64);
    setViewMode(null);
    setPath('');
  }

  if (downloadMode === 'download' && isDownloading && path && downloadingQuestionId) {
    const downloadFile = async () => {
      try {
        await showDownloadingNotification();

        // const extension = path.split('.').pop().toLowerCase();
        // const fileName = `Inspection_Report_${Date.now()}.${extension}`;
        const originalFileName = path.split('/').pop(); 
        const filePath = `${RNFS.DownloadDirectoryPath}/${originalFileName}`;

        // console.log('originalFileName+filePath', originalFileName, filePath);

        const base64Data = Base64.startsWith('data:')
          ? Base64.split(',')[1]
          : Base64;

        await RNFS.writeFile(filePath, base64Data, 'base64');

        setIsDownloading(false);
        setDownloadingQuestionId(null);
        setPath('');
        setDownloadMode(null);
        navigation.setOptions({ headerBackVisible: true });
        await showDownloadCompleteNotification(originalFileName);
        Alert.alert(t('success'), `${t('file_download_msg')} ${originalFileName}`);
      } catch (error) {
        // console.log('Download processing error:', error);
        navigation.setOptions({ headerBackVisible: true });
        Alert.alert(t('download_error_header'), t('download_error'));
        await showDownloadFailedNotification();
        setIsDownloading(false);
        setDownloadingQuestionId(null);
        setPath('');
      }
    };
    downloadFile();
  }

  props.setGetUploadDocumnetSuccess();
}, [props.isGetUploadDocumnetMobileSuccess]);

useEffect(() => {
  if (props.getUploadDocumnetMobileError.includes('REQUEST_TIMEOUT')) {
    let errorMessage = t('req_timeOut_msg');

    Alert.alert(t('req_timeOut_msg_header'), errorMessage);

    navigation.setOptions({ headerBackVisible: true });
    setIsDownloading(false);
    setDownloadingQuestionId(null);
    setPath('');

    setTimeout(() => {
      props.setGetUploadDocumnetMobileError();
    }, 100);
  }
}, [props.getUploadDocumnetMobileError]);

useEffect(()=>{
  if(downloadMode === 'download'){
    navigation.setOptions({ headerBackVisible: false, headerTitleAlign: "center" });
  }
},[downloadMode])

const handleViewImage = (base64) => {
    if (base64) {
      const trimmedBase64 = base64.trim();
      const imageUri = `data:image/png;base64,${trimmedBase64}`;
      setUploadedPhotoUri(imageUri);
  } else {
    // console.log("Base64","Base64 is null or empty");
  }
}

useEffect(() => {
    const setupNotifications = async () => {
      try {
        const settings = await notifee.getNotificationSettings();
        // console.log('Initial notification settings:', settings);
        
        if (Platform.OS === 'android' && Platform.Version >= 33) {
          const { authorizationStatus } = await notifee.requestPermission();
          if (authorizationStatus < 1) {
            console.log('Notification permission denied');
            return;
          }
        }

        await notifee.createChannel({
          id: 'download',
          name: 'Download Notifications',
          importance: AndroidImportance.HIGH,
          vibration: true,
          sound: 'default',
          visibility: AndroidVisibility.PUBLIC,
          lights: true,
          vibrationPattern: [300, 500],
        });
        // console.log('Download channel created/verified');
      } catch (error) {
        // console.log('Notification setup error:', error);
      }
    };

    setupNotifications();
  }, []);

  const showDownloadingNotification = async () => {
    try {
      await notifee.displayNotification({
        id: DOWNLOAD_NOTIFICATION_ID,
        title: 'Download Started',
        body: 'Preparing your file...',
        android: {
          channelId: 'download',
          importance: AndroidImportance.HIGH,
          smallIcon: 'ic_launcher',
          largeIcon: notificationIcon, 
          progress: {
            indeterminate: true,
          },
          ongoing: true,
          category: AndroidCategory.PROGRESS,
          visibility: AndroidVisibility.PUBLIC,
          pressAction: {
            id: 'default',
          },
        },
      });
    } catch (error) {
      // console.log('Downloading notification error:', error);
    }
  };

  const showDownloadCompleteNotification = async (fileName) => {
    try {
       await notifee.cancelNotification(DOWNLOAD_NOTIFICATION_ID); 
      await notifee.displayNotification({
        title: 'Download Complete',
        body: `File saved: ${fileName}`,
        android: {
          channelId: 'download',
          importance: AndroidImportance.HIGH,
          smallIcon: 'ic_launcher',
          largeIcon: notificationIcon, 
          sound: 'default',
          vibrationPattern: [300, 500],
          pressAction: {
            id: 'default',
          },
        },
      });
    } catch (error) {
      // console.log('Complete notification error:', error);
    }
  };

  const showDownloadFailedNotification = async () => {
    try {
      await notifee.cancelNotification(DOWNLOAD_NOTIFICATION_ID);
      await notifee.displayNotification({
        title: 'Download Failed',
        body: 'The download could not be completed please try again!',
        android: {
          channelId: 'download',
          importance: AndroidImportance.HIGH,
          smallIcon: 'ic_launcher',
          largeIcon: notificationIcon, 
          pressAction: {
            id: 'default',
          },
        },
      });
    } catch (error) {
      // console.log('Failed notification error:', error);
    }
  };

  return (
    <View style={styles.container}>
      {(loading && editLoading) ? (
        <View style={styles.loading}>
            <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
        </View>
      ) : (
        <>
        <Text style={styles.sectionTitle}>
          {`${t('section')} ${currentSection + 1}`}
        </Text>

          <InspectQuestionComponent
            questions={ groupedQuestions[currentSection] }
            onAnswerChange={(updatedAnswers) => {
              setAllAnswers((prevAnswers) => ({ ...prevAnswers, ...updatedAnswers }));
            }}
            capturePhotoWithLocation = { capturePhotoWithLocation }
            photoUri = { photoUri }
            location = { location }
            timestamp = { timestamp }
            setPhotoUri = { setPhotoUri }
            setLocation = { setLocation }
            pickDocument = { pickDocument }
            selectedDocumentName = { selectedDocumentName }
            setSelectedDocumentName = { setSelectedDocumentName }
            captureLoading = { captureLoading }
            setCaptureLoading = { setCaptureLoading }
            language={ language }
            initialAnswers={ allAnswers }
            setPath={ setPath }
            uploadedPhotoUri={ uploadedPhotoUri }
            setUploadedPhotoUri= { setUploadedPhotoUri }
            setDownloadMode={ setDownloadMode }
            setViewMode = { setViewMode }
            isImgVisible={ isImgVisible }
            setIsImgVisible={ setIsImgVisible }
            setIsDownloading={ setIsDownloading }
            downloadingQuestionId = { downloadingQuestionId }
            setDownloadingQuestionId = { setDownloadingQuestionId }
            PermissionError = { PermissionError }
          />
          
          { isLastSection && (
            <View style={{padding: 10}}>
            <Text style={{color: '#000', fontSize: 16, fontWeight: 'bold', }}>
              {t('atr_ques')} <Text style={{color: 'red'}}>*</Text>
            </Text>
            
            <View style={{marginLeft: 10}}>
              {[t('yes'), t('no')].map((opt, optionIndex) => (
                <TouchableOpacity
                  key={`yesno-${optionIndex}`}
                  onPress={() => handleYesNoSelection(opt)}
                  style={styles.radioContainer}
                >
                  <View
                    style={[
                      styles.radioOuter,
                      atrRequired === opt && styles.radioSelected,
                    ]}
                  />
                  <Text style={styles.optionLabel}>{opt}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.commentContainer}>
              <Text style={styles.commentLabel}>{t('final_rmk')}: <Text style={{color: 'red'}}>*</Text></Text>
              <TextInput
                style={styles.commentInput}
                placeholder={t('en_final_rmk')}
                placeholderTextColor={'#000'}
                value={finalComment}
                maxLength={155}
                multiline={true}
                onChangeText={(text) => {
                  if (text.length === 1 && text === " ") {
                      return;
                  }
                  setFinalComment(text);
                }}
              />
            </View>
            </View>
          )}

          <View style={styles.navContainer}>
            {!isFirstSection && (
              <TouchableOpacity 
                onPress={handlePrevious} 
                style={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null ? styles.navButtonDisabled : styles.navButton}
                disabled={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null}
              >
                <Text style={styles.navButtonText}>{t('previous')}</Text>
              </TouchableOpacity>
            )}
            {!isLastSection ? (
              <TouchableOpacity 
                onPress={handleNext} 
                style={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null ? styles.navButtonDisabled : styles.navButton}
                disabled={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null}
              >
                <View style={styles.buttonContent}>
                  {hideNextSubmitButton && ( 
                  <ActivityIndicator color="#fff" style={styles.loadingIndicator}/>
                  )}
                  <Text style={styles.navButtonText}>{t('next')}</Text>
                </View>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity 
                onPress={handleSubmitConfirmation} // handleSubmit
                style={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null ? styles.navButtonDisabled : styles.navButton}
                disabled={isAnyCaptureLoading() || hideNextSubmitButton || downloadingQuestionId !== null}
              >
                <View style={styles.buttonContent}>
                  {hideNextSubmitButton && ( 
                  <ActivityIndicator color="#fff" style={styles.loadingIndicator}/>
                  )}
                  <Text style={styles.navButtonText}>{t('submit')}</Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </>
      )}
    </View>
  );
};

function mapStateToProps(state) {
  return {

    AllAnswerTypeInspectionReportSubmitModel: state.HostelInspectionReportDetails.AllAnswerTypeInspectionReportSubmitModel,
    isAllAnswerTypeInspectionReportSubmitIn: state.HostelInspectionReportDetails.isAllAnswerTypeInspectionReportSubmitIn,
    isAllAnswerTypeInspectionReportSubmitSuccess: state.HostelInspectionReportDetails.isAllAnswerTypeInspectionReportSubmitSuccess,
    isAllAnswerTypeInspectionReportSubmitError: state.HostelInspectionReportDetails.isAllAnswerTypeInspectionReportSubmitError,

    inspectionQuestionsModel: state.HostelInspectionReportDetails.inspectionQuestionsModel,
    isInspectionQuestionsIn: state.HostelInspectionReportDetails.isInspectionQuestionsIn,
    isInspectionQuestionsSuccess: state.HostelInspectionReportDetails.isInspectionQuestionsSuccess,
    inspectionQuestionsError: state.HostelInspectionReportDetails.inspectionQuestionsError,

    inspectionReportViewByReportIdModel: state.HostelInspectionReportDetails.inspectionReportViewByReportIdModel,
    isinspectionReportViewByReportIdIn: state.HostelInspectionReportDetails.isinspectionReportViewByReportIdIn,
    isinspectionReportViewByReportIdSuccess: state.HostelInspectionReportDetails.isinspectionReportViewByReportIdSuccess,
    inspectionReportViewByReportIdError: state.HostelInspectionReportDetails.inspectionReportViewByReportIdError,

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

function mapDispatchToProps(dispatch) {
  return {

    InspectionReportQuestionsByPostId: (fields) => dispatch(HostelInspectionReportActions.InspectionReportQuestionsByPostId(fields)),
    setInspectionReportQuestionsByPostIdSuccess: () => dispatch(HostelInspectionReportActions.setInspectionReportQuestionsByPostIdSuccess()),
    setInspectionReportQuestionsByPostIdError: () => dispatch(HostelInspectionReportActions.setInspectionReportQuestionsByPostIdError()),

    SubmitAllAnswerTypeInspectionReport: (fields) => dispatch(HostelInspectionReportActions.SubmitAllAnswerTypeInspectionReport(fields)),
    setSubmitAllAnswerTypeInspectionReportSuccess: () => dispatch(HostelInspectionReportActions.setSubmitAllAnswerTypeInspectionReportSuccess()),
    setSubmitAllAnswerTypeInspectionReportError: () => dispatch(HostelInspectionReportActions.setSubmitAllAnswerTypeInspectionReportError()),
  
    InspectionReportView: (fields) => dispatch(HostelInspectionReportActions.InspectionReportView(fields)),
    setInspectionReportViewSuccess: () => dispatch(HostelInspectionReportActions.setInspectionReportViewSuccess()),
    setInspectionReportViewError: () => dispatch(HostelInspectionReportActions.setInspectionReportViewError()),

    getUploadDocumnet: (fields) => dispatch(CommanApiActions.getUploadDocumnet(fields)),
    setGetUploadDocumnetSuccess: () => dispatch(CommanApiActions.setGetUploadDocumnetSuccess()),
    setGetUploadDocumnetError: () => dispatch(CommanApiActions.setGetUploadDocumnetError()),

    getUploadDocumnetMobile:(fields) => dispatch(CommanApiActions.getUploadDocumnetMobile(fields)),
    setGetUploadDocumnetMobileSuccess:() => dispatch(CommanApiActions.setGetUploadDocumnetMobileSuccess()),
    setGetUploadDocumnetMobileError:()=> dispatch(CommanApiActions.setGetUploadDocumnetMobileError()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(InspectionActivityQuestions);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  navButton: {
    backgroundColor: '#094e85',
    padding: 14,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  navButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonContent: {
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
},
loadingIndicator: {
  marginRight: 8,
},
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
    color: '#000'
  },
  commentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  commentLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginRight: 8,
    minWidth: 110,
    color: 'blue'
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 16,
    color: '#000'
  },
  navButtonDisabled: {
    backgroundColor: '#ccc',
    padding: 14,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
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
  optionLabel: {
    fontSize: 15,
    color: '#333',
    lineHeight: 20,
  },
});
