import React, { useState, useEffect } from 'react'
import { useUser } from '../Utils/UserProvider';
import { connect } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as HostelInspectionReportActions from '../../Actions/HostelInspectionReportActions';
import SubmitHostelInspectionReportPresentational from '../Presentational/SubmitHostelInspectionReportPresentational';
import Util from '../Utils/Util';
import { Alert } from 'react-native';

const SubmitHostelInspectionReportContainer = (props) => {
    const { username, dept_Name, designationId, level_id, user_post_id, district_Name, district_Id, taluk_Id, taluk_Name } = useUser();
    const navigation = useNavigation();
    const [matricData, setMatricData] = useState([]);
    const [selectedHostelType, setSelectedHostelType] = useState('');
    const [selectedHostelCode, setSelectedHostelCode] = useState('');
    const [hostelCodeList, setHostelCodeList] = useState([]);
    const [selectedHostelCodeAndDetails, setSelectedHostelCodeAndDetails] = useState('');
    const [talukDropDownList, setTalukDropDownList] = useState('');
    const [selectedTaluk, setSelectedTaluk] = useState('');
    const [districtDropDownList, setDistrictDropDownList] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [hostelNameAddress, setHostelNameAddress] = useState('');
    const [designation, setDesignation] = useState('');
    const [inspectionDate, setInspectionDate] = useState('');
    const [inspectionOfficerName, setInspectionOfficerName] = useState("");
    const [language, setLanguage] = useState('en');
    const [selectedHostelCodeName, setSelectedHostelCodeName] = useState('');
    const [dissableNext, setDissableNext] = useState(false);

    const toadysTime = Util.formatDate(new Date());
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
  
    useEffect(() => {
      props.getMatricDropdownData();
      
      if (level_id === 1 || level_id === 2) {
  
        props.applicableDistrictDropdown();
  
      } else if (level_id === 3){
  
          if (district_Id) {
              // console.log("District Officer: Fetching Taluka List with District Id:", district_Id);
              props.getTalukDropDownDetails(district_Id);
          } else {
              // console.log("District Id is not present:", district_Id);
          }
  
      } else if (level_id === 4 || level_id === 5) {
          if (taluk_Id) {
  
              const fields_HostelCode = { TalukId: taluk_Id, metric: selectedHostelType || '' };
  
              // console.log("Fetching Hostel Code with Fields:", fields_HostelCode);
              props.getHostelCodeAndDetails(fields_HostelCode);
          } else {
              // console.log("Taluk Id is not present for Welfare/Warder:", taluk_Id);
          }
      }
  }, [level_id, taluk_Id, district_Id, selectedHostelType]);
  
    useEffect(() => {
      if (props.isApplicableDistrictDropdownSuccess) {
          if (props.applicableDistrictDrodpwnModel && props.applicableDistrictDrodpwnModel.district_Responce_List && props.applicableDistrictDrodpwnModel.district_Responce_List?.length === 0) {
              // console.log("District Drop Down data is Empty");
          } else {
              const districtDropDownlist = props.applicableDistrictDrodpwnModel.district_Responce_List;            
  
              setDistrictDropDownList(districtDropDownlist);
          }
      } else {
          // console.log("District Drop Down Api Failure");
      }
  }, [props.isApplicableDistrictDropdownSuccess, props.applicableDistrictDrodpwnModel]);
  
  useEffect(() => {
      if (props.isTalukListSuccess) {
          if (props.talukListModel && props.talukListModel.taluk_Responce_List && props.talukListModel.taluk_Responce_List?.length === 0) {
              // console.log("Taluk Drop Down data is Empty");
          } else {
              const talukDropDownlist = props.talukListModel.taluk_Responce_List;
              // console.log("Taluk Drop Down list : ", talukDropDownlist);             
  
              setTalukDropDownList(talukDropDownlist);
          }
      } else {
          // console.log("Taluk Drop Down Api Failure");
      }
  }, [props.isTalukListSuccess, props.talukListModel]);
  
    const handleDistrictSelect = (selectedDistricId) => {
      setSelectedDistrict(selectedDistricId);
  
      props.getTalukDropDownDetails(selectedDistricId);
  
      setHostelCodeList([]);
      setTalukDropDownList([]);
      setSelectedTaluk('');
      setSelectedHostelCode('');
      setSelectedHostelType('');
      setHostelNameAddress('');
      setDesignation('');
      setInspectionOfficerName('');
  
    };
  

   const handleTalukaSelect = (selectedTalukId) => {
      setSelectedTaluk(selectedTalukId);
      props.getHostelCodeAndDetails({
          TalukId: selectedTalukId,
          metric: selectedHostelType || ''
      });
      // console.log("selectedTalukId with hostelcode api call:- ", selectedTalukId);
  
      const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
      setMatricData(matricDataList);
  
  if (props.isHostelCodeDetailsSuccess && props.hostelCodeDetailsModel) {
      setHostelCodeList(props.hostelCodeDetailsModel.hostel_Code_List);
      
      if(hostelCodeList == [] || hostelCodeList == null) {
          setHostelNameAddress('');
      }
  }
  
   setHostelCodeList([]);
   setSelectedHostelCode('');
   setHostelNameAddress('');
   setDesignation('');
  setInspectionOfficerName('');
  };
  
  const fetchHostelCodes = () => {
    if (selectedTaluk && selectedHostelType) {
        props.getHostelCodeAndDetails({
            TalukId: selectedTaluk,
            metric: selectedHostelType
        });
    }
  };
  
  useEffect(() => {
    fetchHostelCodes();
  }, [selectedTaluk, selectedHostelType]);
  
  useEffect(() => {
    if (props.isHostelCodeDetailsSuccess && props.hostelCodeDetailsModel) {
        const hostelCodeList = props.hostelCodeDetailsModel.hostel_Code_List || [];
        setHostelCodeList(hostelCodeList);
    } else if (props.isHostelCodeDetailsError) {
        // console.log("Failed to fetch hostel codes");
    }
  }, [props.isHostelCodeDetailsSuccess, props.hostelCodeDetailsModel, props.isHostelCodeDetailsError, selectedHostelType, selectedTaluk, selectedDistrict]);
  
  
  useEffect(() => {
    if (props.messManagementMetricDropDownDetailsSuccess && props.messManagementMetricDropDownDetailsModal ) {
  
        const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
        if (matricDataList?.length > 0) {
          setMatricData(matricDataList);
        } else {
          setMatricData([]);
          setHostelCodeList([]);
          setDesignation('');
          setInspectionOfficerName('');
        }
        
        // console.log("Matric data: ", matricDataList);
  
        const HostelCodeList = props.hostelCodeDetailsModel.hostel_Code_List;
        if (matricDataList?.length > 0) {
        setHostelCodeList(HostelCodeList);
        } else {
          setHostelCodeList([]);
          setDesignation('');
          setInspectionOfficerName('');
        }
    }
  }, [
    props.messManagementMetricDropDownDetailsSuccess,
    props.messManagementMetricDropDownDetailsModal, 
    props.messManagementMetricDropDownDetailsIn,
  ]);

  useEffect(()=> {
    if (selectedHostelCodeName && user_post_id) {
        setDissableNext(true);
      // props.InspectionReportByHostelCode({
      //   HostelCode: selectedHostelCodeName,
      //   userPostId: user_post_id,
      // });
      props.InspectionReportQuestionsByPostId({
        HostelCode: selectedHostelCodeName,
        post_id: user_post_id,
        is_edit: false
      });
    }
  },[user_post_id, selectedHostelCodeName, selectedHostelCode]);

  // useEffect(()=> {
  //   if(props.isinspectionReportByHostelCodeSuccess){
     
  //     setDissableNext(false);

  //     const inspectionReportByHostelDetails = props.inspectionReportByHostelCodeModel;
  //     setDesignation(inspectionReportByHostelDetails.designation_name);
  //     setInspectionDate(toadysTime); 
  //     setInspectionOfficerName(inspectionReportByHostelDetails.employee_name);
  //     console.log("inspectionReportByHostelCodeModel:- ",inspectionReportByHostelDetails);
  //     props.setinspectionReportByHostelCodeSuccess();

  //     const inspectionReportQuestionDetails = props.inspectionQuestionsModel?.data;
  //     setQuestionListOfInsp(inspectionReportQuestionDetails);
  //     // console.log("inspectionReportByPostIdModel:- ",inspectionReportQuestionDetails);

      
  //     props.setinspectionReportByHostelCodeSuccess();
      
  //   }
  // },[props.isinspectionReportByHostelCodeSuccess]);

  useEffect(()=> {
    if(props.isInspectionQuestionsSuccess){
      setDissableNext(false);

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
                    props.setInspectionReportQuestionsByPostIdSuccess();
                    navigation.replace("List of Hostel Inspection Report");
                  },
                },
              ],
              { cancelable: false }
            );
            return;
          }

      const inspectionReportByHostelDetails = props.inspectionQuestionsModel?.data;
      setDesignation(inspectionReportByHostelDetails?.emp_details?.designation_name);
      setInspectionDate(toadysTime);
      // setDesignation_Id(inspectionReportByHostelDetails?.emp_details?.designation_id);
      // setEmployee_Id(inspectionReportByHostelDetails?.emp_details?.employee_id); 
      setInspectionOfficerName(inspectionReportByHostelDetails?.emp_details?.employee_name);
      // setQuestionListOfInsp(inspectionReportByHostelDetails?.question_details);
      // console.log("inspectionReportByHostelCodeModel:- ",inspectionReportByHostelDetails);
      // props.setInspectionReportQuestionsByPostIdSuccess();
    }
  },[props.isInspectionQuestionsSuccess]);

  const handlePress = () =>{
    // console.log("Answeres:-",selectedHostelCodeName, questionListOfInsp);
    if(selectedHostelCodeName){
      navigation.replace("Inspection Activity Questions",{
        hostel_code : selectedHostelCodeName,
        selected_hostel_Id: selectedHostelCode,
      });
    } else if (!selectedHostelCodeName){
      Alert.alert("Attention","Please select a hostel code.");
    }
  };

  return (
    <SubmitHostelInspectionReportPresentational
      username={username}
      designationId={designationId}
      dept_Name={dept_Name}
      level_id = { level_id }
      matricData={matricData}
      district_Name={district_Name}
      taluk_Name={taluk_Name}
      hostelCodeList={hostelCodeList}
      selectedHostelType={selectedHostelType}
      setSelectedHostelType={setSelectedHostelType}
      selectedHostelCode={selectedHostelCode}
      setSelectedHostelCode={setSelectedHostelCode}
      setSelectedHostelCodeName={setSelectedHostelCodeName}
      selectedHostelCodeAndDetails={selectedHostelCodeAndDetails}
      setSelectedHostelCodeAndDetails={setSelectedHostelCodeAndDetails}
      hostelNameAddress={hostelNameAddress}
      setHostelNameAddress={setHostelNameAddress}
      talukDropDownList={talukDropDownList}
      selectedTaluk={selectedTaluk}
      setSelectedTaluk={setSelectedTaluk}
      handleTalukaSelect={handleTalukaSelect}
      districtDropDownList={districtDropDownList}
      selectedDistrict={selectedDistrict}
      setSelectedDistrict={setSelectedDistrict}
      handleDistrictSelect={handleDistrictSelect}
      designation={designation}
      inspectionDate={inspectionDate}
      inspectionOfficerName={inspectionOfficerName}
      language={language}
      handlePress={handlePress}
      dissableNext={dissableNext}
    />
  )
}

// Map state and dispatch to props
function mapStateToProps(state) {
  return {

      inspectionReportByHostelCodeModel:state.HostelInspectionReportDetails.inspectionReportByHostelCodeModel,
      isinspectionReportByHostelCodeIn:state.HostelInspectionReportDetails.isinspectionReportByHostelCodeIn,
      isinspectionReportByHostelCodeSuccess:state.HostelInspectionReportDetails.isinspectionReportByHostelCodeSuccess,
      inspectionReportByHostelCodeError:state.HostelInspectionReportDetails.inspectionReportByHostelCodeError,
      
      inspectionQuestionsModel: state.HostelInspectionReportDetails.inspectionQuestionsModel,
      isInspectionQuestionsIn: state.HostelInspectionReportDetails.isInspectionQuestionsIn,
      isInspectionQuestionsSuccess: state.HostelInspectionReportDetails.isInspectionQuestionsSuccess,
      inspectionQuestionsError: state.HostelInspectionReportDetails.inspectionQuestionsError,

      messManagementTalukDetailsModal: state.Comman_Api_Reducer.messManagementTalukDetailsModal,
      messManagementTalukDetailsIn: state.Comman_Api_Reducer.messManagementTalukDetailsIn,
      messManagementTalukDetailsSuccess: state.Comman_Api_Reducer.messManagementTalukDetailsSuccess,
      messManagementTalukDetailsError: state.Comman_Api_Reducer.messManagementTalukDetailsError,

      messManagementMetricDropDownDetailsModal: state.Comman_Api_Reducer.messManagementMetricDropDownDetailsModal,
      messManagementMetricDropDownDetailsIn: state.Comman_Api_Reducer.messManagementMetricDropDownDetailsIn,
      messManagementMetricDropDownDetailsSuccess: state.Comman_Api_Reducer.messManagementMetricDropDownDetailsSuccess,
      messManagementMetricDropDownDetailsError: state.Comman_Api_Reducer.messManagementMetricDropDownDetailsError,

      hostelCodeDetailsModel: state.Comman_Api_Reducer.hostelCodeDetailsModel,
      isHostelCodeDetailsIn: state.Comman_Api_Reducer.isHostelCodeDetailsIn,
      isHostelCodeDetailsSuccess: state.Comman_Api_Reducer.isHostelCodeDetailsSuccess,
      hostelCodeDetailsError: state.Comman_Api_Reducer.hostelCodeDetailsError,

      talukListModel: state.Comman_Api_Reducer.talukListModel,
      isTalukListIn: state.Comman_Api_Reducer.isTalukListIn,
      isTalukListSuccess: state.Comman_Api_Reducer.isTalukListSuccess,
      talukListError: state.Comman_Api_Reducer.talukListError,

      applicableDistrictDrodpwnModel: state.Comman_Api_Reducer.applicableDistrictDrodpwnModel,
      isApplicableDistrictDropdownIn: state.Comman_Api_Reducer.isApplicableDistrictDropdownIn,
      isApplicableDistrictDropdownSuccess: state.Comman_Api_Reducer.isApplicableDistrictDropdownSuccess,
      applicableDistrictDropdownError: state.Comman_Api_Reducer.applicableDistrictDropdownError,
  };
}

  function mapDispatchToProps(dispatch) {
    return {

      InspectionReportByHostelCode: (fields) => dispatch(HostelInspectionReportActions.InspectionReportByHostelCode(fields)),
      setinspectionReportByHostelCodeSuccess: () => dispatch(HostelInspectionReportActions.setinspectionReportByHostelCodeSuccess()),
      setinspectionReportByHostelCodeError: () => dispatch(HostelInspectionReportActions.setinspectionReportByHostelCodeError()),

      InspectionReportQuestionsByPostId: (fields) => dispatch(HostelInspectionReportActions.InspectionReportQuestionsByPostId(fields)),
      setInspectionReportQuestionsByPostIdSuccess: () => dispatch(HostelInspectionReportActions.setInspectionReportQuestionsByPostIdSuccess()),
      setInspectionReportQuestionsByPostIdError: () => dispatch(HostelInspectionReportActions.setInspectionReportQuestionsByPostIdError()),
      
      getTalukDetails: (fields) => dispatch(CommanApiActions.getTalukDetails(fields)),
      setgetTalukDetailsSuccess: () => dispatch(CommanApiActions.setgetTalukDetailsSuccess()),
      setgetTalukDetailsError: () => dispatch(CommanApiActions.setgetTalukDetailsError()),
      
      getMatricDropdownData: (fields) => dispatch(CommanApiActions.getMatricDropdownData(fields)),
      setgetMatricDropdownDataSuccess: () => dispatch(CommanApiActions.setgetMatricDropdownDataSuccess()),
      setgetMatricDropdownDataError: () => dispatch(CommanApiActions.setgetMatricDropdownDataError()),

      getHostelCodeAndDetails: (fields) => dispatch(CommanApiActions.getHostelCodeAndDetails(fields)),
      setHostelCodeAndDetailsSuccess: () => dispatch(CommanApiActions.setHostelCodeAndDetailsSuccess()),
      setHostelCodeAndDetailsError: () => dispatch(CommanApiActions.setHostelCodeAndDetailsError()),

      getTalukDropDownDetails: (fields) => dispatch(CommanApiActions.getTalukDropDownDetails(fields)),
      setTalukDropDownDetailsSuccess: () => dispatch(CommanApiActions.setTalukDropDownDetailsSuccess()),
      setTalukDropDownDetailsError: () => dispatch(CommanApiActions.setTalukDropDownDetailsError()),

      applicableDistrictDropdown: (fields) => dispatch(CommanApiActions.applicableDistrictDropdown(fields)),
      setApplicableDistrictDropdownSuccess: () => dispatch(CommanApiActions.setApplicableDistrictDropdownSuccess()),
      setApplicableDistrictDropdownError: () => dispatch(CommanApiActions.setApplicableDistrictDropdownError()),
    };
  }

export default connect(mapStateToProps, mapDispatchToProps)(SubmitHostelInspectionReportContainer);