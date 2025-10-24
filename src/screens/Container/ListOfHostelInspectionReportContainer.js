import React, { useState, useEffect } from 'react'
import ListOfHostelInspectionReportPresentational from '../Presentational/ListOfHostelInspectionReportPresentational'
import { useUser } from '../Utils/UserProvider';
import { connect } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as HostelInspectionReportActions from '../../Actions/HostelInspectionReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Util from '../Utils/Util';

const ListOfHostelInspectionReportContainer = (props) => {
    const navigation = useNavigation();
    const { hostel_Code, user_post_id, dept_Name, designationId, level_id, district_Name, district_Id, taluk_Id, taluk_Name } = useUser();
    const [loading, setLoading] = useState(false);
    const [matricData, setMatricData] = useState([]);
    const [selectedHostelType, setSelectedHostelType] = useState('');
    const [selectedHostelCode, setSelectedHostelCode] = useState('');
    const [hostelCodeList, setHostelCodeList] = useState([]);
    const [selectedHostelCodeAndDetails, setSelectedHostelCodeAndDetails] = useState('');
    const [talukDropDownList, setTalukDropDownList] = useState('');
    const [selectedTaluk, setSelectedTaluk] = useState('');
    const [DistrictDropDownList, setDistrictDropDownList] = useState('');
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [hostelNameAddress, setHostelNameAddress] = useState('');
    const [language, setLanguage] = useState('en');
    const [selectedMonth, setSelectedMonth] = useState('');
    const [listOfAllInspectionReports, setListOfAllInspectionReports] = useState([]);
    const [selectedYear, setSelectedYear] = useState('');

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
              const fields = { Taluka_id: taluk_Id, };
  
              // console.log("Taluk Welfare/Warder: Fetching Taluk Details with Taluk Id:", fields);
              props.getTalukDetails(fields);
  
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
    setSelectedMonth('');
    setSelectedYear('');  
    setListOfAllInspectionReports([]);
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
  setSelectedMonth('');
  setSelectedYear(''); 
  setListOfAllInspectionReports([]);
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
  if (props.isHostelCodeDetailsSuccess) {
      const hostelCodeList = props.hostelCodeDetailsModel.hostel_Code_List || [];
      setHostelCodeList(hostelCodeList);
  } else if (props.isHostelCodeDetailsError) {
      // console.log("Failed to fetch hostel codes");
  }
 }, [props.isHostelCodeDetailsSuccess, props.isHostelCodeDetailsError, selectedHostelType, selectedTaluk, selectedDistrict]);


 useEffect(() => {
  if (props.messManagementMetricDropDownDetailsSuccess && props.messManagementMetricDropDownDetailsModal ) {

      const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
      if (matricDataList?.length > 0) {
        setMatricData(matricDataList);
      } else {
        setMatricData([]);
        setHostelCodeList([]);
        setSelectedMonth('');
        setSelectedYear(''); 
      }
      
      // console.log("Matric data: ", matricDataList);

      const HostelCodeList = props.hostelCodeDetailsModel.hostel_Code_List;
      if (matricDataList?.length > 0) {
      setHostelCodeList(HostelCodeList);
      setSelectedMonth('');
      setSelectedYear(''); 
      } else {
        setHostelCodeList([]);
      }
  }
 }, [
  props.messManagementTalukDetailsSuccess,
  props.messManagementTalukDetailsModal,
  props.messManagementMetricDropDownDetailsSuccess,
  props.messManagementMetricDropDownDetailsModal, 
  props.messManagementMetricDropDownDetailsIn,
 ]);


// useEffect(() => {
//     if (level_id === 5) {
//             props.getAllInspectionReportDetails({ UserPostId: user_post_id });
//             setLoading(true);
//     } else if (level_id === 4) {
//             if (selectedHostelType && selectedHostelCode && taluk_Id) {
//                 props.getAllInspectionReportDetails({
//                     UserPostId: user_post_id,
//                     taluk_id: taluk_Id,
//                     metric_type: selectedHostelType,
//                     district_id:district_Id,
//                     hostel_id: selectedHostelCode,
//                     year: selectedYear,
//                     month: selectedMonth,
//                 });
//                 setLoading(true);
//             }
//     } else if (level_id === 3) {
//         if (selectedTaluk && selectedHostelType && selectedHostelCode && district_Id) {
//             props.getAllInspectionReportDetails({
//                 UserPostId: user_post_id,
//                 district_id: district_Id,
//                 taluk_id: selectedTaluk,
//                 metric_type: selectedHostelType,
//                 hostel_id: selectedHostelCode,
//                 year: selectedYear,
//                 month: selectedMonth,
//             });
//             setLoading(true);
//         }
//     } else if (level_id === 1 || level_id === 2) {
//         if (selectedDistrict && selectedTaluk && selectedHostelType && selectedHostelCode) {
//             props.getAllInspectionReportDetails({
//                 UserPostId: user_post_id,
//                 district_id: selectedDistrict,
//                 taluk_id: selectedTaluk,
//                 metric_type: selectedHostelType,
//                 hostel_id: selectedHostelCode,
//                 year: selectedYear,
//                 month: selectedMonth,
//             });
//             setLoading(true);
//         }
//     }
// }, [user_post_id, level_id, district_Id, taluk_Id, selectedTaluk, selectedHostelType, selectedHostelCode, selectedDistrict, selectedYear, selectedMonth]);


useFocusEffect(
  React.useCallback(() => {
    if (level_id === 5) {
            props.getInspectionReportListDetails({ UserPostId: user_post_id });
            setLoading(true);
    } else if (level_id === 4) {
            // if (selectedHostelType && selectedHostelCode && taluk_Id) {
                props.getInspectionReportListDetails({
                    UserPostId: user_post_id,
                    district_id:district_Id,
                    taluk_id: taluk_Id,
                    metric_type: selectedHostelType,
                    hostel_id: selectedHostelCode,
                    year: selectedYear,
                    month: selectedMonth,
                });
                setLoading(true);
            // }
    } else if (level_id === 3) {
        // if (selectedTaluk && selectedHostelType && selectedHostelCode && district_Id) {
            props.getInspectionReportListDetails({
                UserPostId: user_post_id,
                district_id: district_Id,
                taluk_id: selectedTaluk,
                metric_type: selectedHostelType,
                hostel_id: selectedHostelCode,
                year: selectedYear,
                month: selectedMonth,
            });
            setLoading(true);
        // }
    } else if (level_id === 1 || level_id === 2) {
        // if (selectedDistrict && selectedTaluk && selectedHostelType && selectedHostelCode) {
            props.getInspectionReportListDetails({
                UserPostId: user_post_id,
                district_id: selectedDistrict,
                taluk_id: selectedTaluk,
                metric_type: selectedHostelType,
                hostel_id: selectedHostelCode,
                year: selectedYear,
                month: selectedMonth,
            });
            setLoading(true);
        // }
    }
}, [user_post_id, level_id, district_Id, taluk_Id, selectedTaluk, selectedHostelType, selectedHostelCode, selectedDistrict, selectedYear, selectedMonth]));

    // useEffect(() => {
    //   if (props.HostelInspectionReportDetailsSuccess) {
    //     if (props.HostelInspectionReportDetailsModal && props.HostelInspectionReportDetailsModal?.length > 0) {
    //       const ListOfAllInspectionReport = props.HostelInspectionReportDetailsModal;

    //       // console.log("ListOfAllInspectionReport:",ListOfAllInspectionReport);
      
    //     const transformedData = ListOfAllInspectionReport?.map((item, index) => ({
    //       ...item,
    //       slNo: index + 1,
    //       inspectedBy: item.employee_name || "-",
    //       inspectionDate: Util.formatDateForApiListHI(item.inspection_date,'dd-mm-yyyy'), // new Date(item.inspection_date).toLocaleDateString("en-US")
    //       inspectionReport: item.status_code === 200 ? "View" : "-",
    //     }));
      
    //     setListOfAllInspectionReports(transformedData);
    //     // console.log("Inspection Api data: ", transformedData);
    //   } else {
    //       setListOfAllInspectionReports([]); // Ensure it's an empty array if no data is available
    //   }
    //     props.setAllInspectionReportDetailsSuccess();
    //     setLoading(false);
    //   }      
    // },[props.HostelInspectionReportDetailsSuccess]);

    useEffect(() => {
      if (props.isInspectionReportListSuccess) {
        if (props.inspectionReportListModel) {
          const ListOfAllInspectionReport = props.inspectionReportListModel?.listData;

          // console.log("ListOfAllInspectionReport:", ListOfAllInspectionReport);
      
        const transformedData = ListOfAllInspectionReport?.map((item, index) => ({
          ...item,
          slNo: index + 1,
          inspectedBy: item.employee_name || "-",
          inspectionDate: Util.formatDateForApiListHI(item.inspection_date,'dd-mm-yyyy'), // new Date(item.inspection_date).toLocaleDateString("en-US")
          inspectionReport: item.completed === true ? "View" : "Edit",
        }));
      
        setListOfAllInspectionReports(transformedData);
        // console.log("Inspection Api data: ", transformedData);
      } else {
          setListOfAllInspectionReports([]);
      }
        props.setInspectionReportListDetailsSuccess();
        setLoading(false);
      }      
    },[props.isInspectionReportListSuccess]);
                                                                      
    const handlePress= (value, report_id, inspectionDate, hostelCode, hostel_Id) =>{
      // console.log("action :-",value,report_id);

      if(value == "View"){
        navigation.navigate("Hostel Inspection Report View", {
          value: value,
          report_id: report_id, 
          inspectionDate: inspectionDate });
      }
      
      if(value == "Edit"){
        navigation.navigate("Inspection Activity Questions", {
          edit_Value: true,
          report_id: report_id,
          hostelCode: hostelCode,
          hostelId: hostel_Id,
         });
      }
  }

  useEffect(() => {
    setListOfAllInspectionReports([]);
   },[selectedHostelType, selectedHostelCode]);

  return (
    <ListOfHostelInspectionReportPresentational
        hostel_Code={hostel_Code}
        loading={loading}
        data={props.HostelInspectionReportDetailsModal}
        handlePress={handlePress}
        dept_Name={dept_Name}
        designationId={designationId}
        level_id = { level_id }
        district_Name={district_Name}
        matricData={matricData}
        hostelCodeList={hostelCodeList}
        selectedHostelType={selectedHostelType}
        setSelectedHostelType={setSelectedHostelType}
        selectedHostelCode={selectedHostelCode}
        setSelectedHostelCode={setSelectedHostelCode}
        selectedHostelCodeAndDetails={selectedHostelCodeAndDetails}
        setSelectedHostelCodeAndDetails={setSelectedHostelCodeAndDetails}
        hostelNameAddress={hostelNameAddress}
        setHostelNameAddress={setHostelNameAddress}
        talukDropDownList={talukDropDownList}
        selectedTaluk={selectedTaluk}
        setSelectedTaluk={setSelectedTaluk}
        handleTalukaSelect={handleTalukaSelect}
        districtDropDownList={DistrictDropDownList}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        handleDistrictSelect={handleDistrictSelect}
        taluk_name={taluk_Name}
        language={language}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        selectedYear={selectedYear}
        setSelectedYear= {setSelectedYear}
        listOfAllInspectionReports = { listOfAllInspectionReports }
    />
  )
}

function mapStateToProps(state) {
  return {

    HostelInspectionReportDetailsModal: state.HostelInspectionReportDetails.HostelInspectionReportDetailsModal,
    HostelInspectionReportDetailsIn: state.HostelInspectionReportDetails.HostelInspectionReportDetailsIn,
    HostelInspectionReportDetailsSuccess: state.HostelInspectionReportDetails.HostelInspectionReportDetailsSuccess,
    HostelInspectionReportDetailsError: state.HostelInspectionReportDetails.HostelInspectionReportDetailsError,

    inspectionReportListModel: state.HostelInspectionReportDetails.inspectionReportListModel,
    isInspectionReportListIn: state.HostelInspectionReportDetails.isInspectionReportListIn,
    isInspectionReportListSuccess: state.HostelInspectionReportDetails.isInspectionReportListSuccess,
    inspectionReportListError: state.HostelInspectionReportDetails.inspectionReportListError,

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

  }
}

function mapDispatchToProps(dispatch) {
  return {

    getAllInspectionReportDetails: (fields) => dispatch(HostelInspectionReportActions.getAllInspectionReportDetails(fields)),
    setAllInspectionReportDetailsSuccess: () => dispatch(HostelInspectionReportActions.setAllInspectionReportDetailsSuccess()),
    setAllInspectionReportDetailsError: () => dispatch(HostelInspectionReportActions.setAllInspectionReportDetailsError()),

    getInspectionReportListDetails: (fields) => dispatch(HostelInspectionReportActions.getInspectionReportListDetails(fields)),
    setInspectionReportListDetailsSuccess: () => dispatch(HostelInspectionReportActions.setInspectionReportListDetailsSuccess()),
    setInspectionReportListDetailsError: () => dispatch(HostelInspectionReportActions.setInspectionReportListDetailsError()),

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
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ListOfHostelInspectionReportContainer);