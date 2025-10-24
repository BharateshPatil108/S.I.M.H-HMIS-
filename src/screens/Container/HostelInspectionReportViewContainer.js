import React, { useEffect, useState } from 'react';
import { PermissionsAndroid, Platform, Alert } from 'react-native';
import { useUser } from '../Utils/UserProvider';
import { useRoute } from '@react-navigation/native';
import { connect } from 'react-redux';
import * as HostelInspectionReportActions from '../../Actions/HostelInspectionReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import HostelInspectionReportViewPresentational from '../Presentational/HostelInspectionReportViewPresentational';
import RNFS from 'react-native-fs';
import notifee, { AndroidImportance, AndroidCategory, AndroidVisibility } from '@notifee/react-native';
import notificationIcon from '../../Asset/images/HMISLogo.png';

const HostelInspectionReportViewContainer = (props) => {
  const route = useRoute();
  const { value, report_id, inspectionDate, viewInspAnswer } = route.params;
  const { hostel_Code ,username , user_post_id, hostel_Id} = useUser();
  const [questionList, setQuestionList] = useState([]);
  const [Loading, setLoading] = useState(false);
  const [path, setPath] = useState('');
  const [uploadedPhotoUri, setUploadedPhotoUri] = useState(null);
  const [isImgVisible, setIsImgVisible] = useState(false);
  const [selectedViewInspectionReport, setSelectedViewInspectionReport] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMode, setDownloadMode] = useState(null);
  const [viewMode, setViewMode] = useState(null);
  const [downloadingQuestionId, setDownloadingQuestionId] = useState(null);
  const DOWNLOAD_NOTIFICATION_ID = 'File-Download-ID';
  const [finalComment, setFinalComment] = useState('');

  useEffect(() => {
    setQuestionList([]);
    setLoading(true);
    if(report_id) {
      props.InspectionReportView(report_id);
    }
  },[report_id]);

const setupNotificationChannel = async () => {
  try {
    await notifee.createChannel({
      id: 'download',
      name: 'Download Notifications',
      importance: AndroidImportance.HIGH,
      vibration: true,
      sound: 'default',
      visibility: AndroidVisibility.PUBLIC,
    });
    // console.log('Notification channel created');
  } catch (error) {
    // console.log('Failed to create notification channel', error);
  }
};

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
        body: 'Failed to download, Please try Once again!',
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

useEffect(()=> {
  if(props.isinspectionReportViewByReportIdSuccess){
   const viewInspectionList = props.inspectionReportViewByReportIdModel?.answer_result;
   setSelectedViewInspectionReport(viewInspectionList);
   setQuestionList(props.inspectionReportViewByReportIdModel.questions);
  //  console.log("inspectionReport ViewBy ReportIdModel data:- ",props.inspectionReportViewByReportIdModel);
   setFinalComment(props.inspectionReportViewByReportIdModel?.final_comment);
   props.setInspectionReportViewSuccess();
   setLoading(false);
  }
},[props.isinspectionReportViewByReportIdSuccess]);

useEffect(()=> {
    if (path !== undefined) {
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

  if (!Base64 || typeof Base64 !== 'string' || Base64.trim().length === 0) {
    props.setGetUploadDocumnetSuccess();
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

        const base64Data = Base64.startsWith('data:')
          ? Base64.split(',')[1]
          : Base64;

        await RNFS.writeFile(filePath, base64Data, 'base64');

        setIsDownloading(false);
        setDownloadingQuestionId(null);
        setPath('');
        setDownloadMode(null);
        await showDownloadCompleteNotification(originalFileName);
        Alert.alert(t('success'), `${t('file_download_msg')} ${originalFileName}`);
      } catch (error) {
        // console.log('Download processing error:', error);
        Alert.alert(t('download_error_header'), t('download_error'));
        await showDownloadFailedNotification(error.message);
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

    setIsDownloading(false);
    setDownloadingQuestionId(null);
    setPath('');

    setTimeout(() => {
      props.setGetUploadDocumnetMobileError();
    }, 100);
  }
}, [props.getUploadDocumnetMobileError]);

const handleViewImage = (base64) => {
    if (base64) {
      const trimmedBase64 = base64.trim();
      const imageUri = `data:image/png;base64,${trimmedBase64}`;
      setUploadedPhotoUri(imageUri);
  }
}

//  useEffect(() => {
//   const downloadFile = async () => {
//     if (!isDownloading || downloadMode !== 'download' || !path || !downloadingQuestionId) {
//       console.log('No file return',isDownloading, downloadMode, downloadingQuestionId);
//       return;
//     }

//     try {

//       await showDownloadingNotification();

//       const { data: content } = props.getUploadDocumnetMobileModel;
      
//       if (!content || typeof content !== 'string' || content.trim()?.length === 0) {
//         console.log('No file data received');
//         return;
//       }

//       const extension = path.split('.').pop().toLowerCase();
//       const fileName = `Inspection_Report_${Date.now()}.${extension}`;
//       const filePath = `${RNFS.DownloadDirectoryPath}/${fileName}`;

//       const base64Data = content.startsWith('data:')
//         ? content.split(',')[1] 
//         : content;

//       await RNFS.writeFile(filePath, base64Data, 'base64');

//       setIsDownloading(false);
//       setDownloadingQuestionId(null);
//       props.setGetUploadDocumnetMobileSuccess();

//        await showDownloadCompleteNotification(fileName);
      
//       Alert.alert('Success', `File downloaded to: ${filePath}`);
      
//     } catch (error) {
//       console.log('Download processing error:', error);
//       Alert.alert('Error', 'Failed to download file');

//       await showDownloadFailedNotification(error.message);
//       setIsDownloading(false);
//       setDownloadingQuestionId(null);
//       props.setGetUploadDocumnetMobileSuccess();
//     }
//   };

//   downloadFile();
// }, [isDownloading, props.isGetUploadDocumnetMobileSuccess, downloadMode, path, downloadingQuestionId]);

useEffect(() => {
  const requestNotificationPermission = async () => {
    try {
      await notifee.requestPermission();
      
      await setupNotificationChannel();
      
      const settings = await notifee.getNotificationSettings();
      // console.log('Current notification settings:', settings);
    } catch (error) {
      // console.log('Notification initialization failed:', error);
    }
  };
  requestNotificationPermission();
}, []);

  return (
    <HostelInspectionReportViewPresentational
      questionList = { questionList }
      selectedViewInspectionReport = { selectedViewInspectionReport }
      inspectionDate = { inspectionDate }
      Loading = { Loading }
      setPath = { setPath }
      isImgVisible = { isImgVisible }
      setIsImgVisible = { setIsImgVisible }
      uploadedPhotoUri = { uploadedPhotoUri }
      setUploadedPhotoUri = { setUploadedPhotoUri }
      setDownloadMode = { setDownloadMode }
      setViewMode = { setViewMode }
      isDownloading = { isDownloading }
      setIsDownloading = { setIsDownloading }
      downloadingQuestionId = { downloadingQuestionId }
      setDownloadingQuestionId = { setDownloadingQuestionId}
      finalComment = { finalComment }
    />
  )
}

// Map state and dispatch to props
function mapStateToProps(state) {
  return {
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
    InspectionReportView: (fields) => dispatch(HostelInspectionReportActions.InspectionReportView(fields)),
    setInspectionReportViewSuccess: () => dispatch(HostelInspectionReportActions.setInspectionReportViewSuccess()),
    setInspectionReportViewError: () => dispatch(HostelInspectionReportActions.setInspectionReportViewError()),

    getUploadDocumnet: (fields) => dispatch(CommanApiActions.getUploadDocumnet(fields)),
    setGetUploadDocumnetSuccess: () => dispatch(CommanApiActions.setGetUploadDocumnetSuccess()),
    setGetUploadDocumnetError: () => dispatch(CommanApiActions.setGetUploadDocumnetError()),
    
    getUploadDocumnetMobile:(fields) => dispatch(CommanApiActions.getUploadDocumnetMobile(fields)),
    setGetUploadDocumnetMobileSuccess:() => dispatch(CommanApiActions.setGetUploadDocumnetMobileSuccess()),
    setGetUploadDocumnetMobileError: () => dispatch(CommanApiActions.setGetUploadDocumnetMobileError()),
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(HostelInspectionReportViewContainer);