import React, { useState, useEffect } from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import * as KitchenCleanlinessReportAction from '../../Actions/KitchenCleanlinessReportActions';
import { connect } from 'react-redux';
import { useUser } from '../Utils/UserProvider';
import KitchenCleanlinessReportPresentational from '../Presentational/KitchenCleanlinessReportPresentational'
import * as CommanApiActions from '../../Actions/CommanApiActions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Util from '../Utils/Util';

const KitchenCleanlinessReportContainer = (props) => {
    const navigation = useNavigation();
    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const { hostel_Code , user_post_name, hostel_Id, dept_Name, designationId, level_id, district_Name, district_Id, taluk_Id} = useUser();
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [Taluk_Name, setTaluk_Name] = useState('');
    const [matricData, setMatricData] = useState([]);
    const [selectedHostelType, setSelectedHostelType] = useState('');
    const [selectedHostelCode, setSelectedHostelCode] = useState('');
    const [hostelCodeList, setHostelCodeList] = useState([]);
    const [selectedHostelCodeAndDetails, setSelectedHostelCodeAndDetails] = useState('');
    const [talukDropDownList, setTalukDropDownList] = useState([]);
    const [selectedTaluk, setSelectedTaluk] = useState('');
    const [districtDropDownList, setDistrictDropDownList] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState('');
    const [hostelNameAddress, setHostelNameAddress] = useState('');
    const [language, setLanguage] = useState('en'); 

    const ChangeLanguage = AsyncStorage.getItem('appLanguage')

    useEffect(()=> {
        setHostelCodeList([])
        setDistrictDropDownList([])
        setTalukDropDownList([])
        setSelectedHostelType('')
        setSelectedHostelCode('')
        setSelectedTaluk('')
        setSelectedDistrict('')
        setSelectedHostelCodeAndDetails('')
    },[]);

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

  useEffect(() => {
    // Fetch matric dropdown data on every designation
    props.getMatricDropdownData();
    
    // Handle API calls based on level_id
    if (level_id === 1 || level_id === 2) {

      props.applicableDistrictDropdown();

    } else if (level_id === 3){

           // District Officer: first fetch Taluka list
        if (district_Id) {
            // console.log("District Officer: Fetching Taluka List with District Id:", district_Id);
            props.getTalukDropDownDetails(district_Id);
        } else {
            // console.log("District Id is not present:", district_Id);
        }

    } else if (level_id === 4 || level_id === 5) {
        // Taluka Welfare or Warder: directly call the APIs with Taluk Id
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
        } 
        props.setApplicableDistrictDropdownSuccess()
        props.setApplicableDistrictDropdownError()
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
            props.setTalukDropDownDetailsSuccess();
        }   
        props.setTalukDropDownDetailsError()
    }, [props.isTalukListSuccess, props.talukListModel]);

    const handleDistrictSelect = (selectedDistricId) => {
        setSelectedDistrict(selectedDistricId);

        props.getTalukDropDownDetails(selectedDistricId);

        // Reset hostel code list and other related state
        setHostelCodeList([]);
        setTalukDropDownList([]);
        setSelectedTaluk('');
        setSelectedHostelCode('');
        setSelectedHostelType('');
        setHostelNameAddress('');
        setRows([]);
    };
    

    const handleTalukaSelect = (selectedTalukId) => {
        setSelectedTaluk(selectedTalukId);
        
        // console.log("selectedTalukId with hostelcode api call:- ", selectedTalukId);

        const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
        setMatricData(matricDataList);

            if(hostelCodeList == [] || hostelCodeList == null) {
                setHostelNameAddress('');
            }

        // Reset hostel code list
        setHostelCodeList([]);
        setSelectedHostelCode('');
        setHostelNameAddress('');
        setRows([]);
    };

    useEffect(() => {
        // console.log("hostelcode api call:-", selectedTaluk, selectedHostelType);
        props.getHostelCodeAndDetails({
            TalukId: [4].includes(level_id) ? taluk_Id : selectedTaluk,
            metric: selectedHostelType || ''
        });
    },[selectedDistrict, selectedTaluk, selectedHostelType, taluk_Id]);


    useEffect(() => {
        if (props.isHostelCodeDetailsSuccess && props.hostelCodeDetailsModel) {
            const hostelCodeList = props.hostelCodeDetailsModel?.hostel_Code_List;
            // console.log("filteredHostelCodes data:-", hostelCodeList);
            setHostelCodeList(hostelCodeList);
            setLoading(false);
        } else if (props.isHostelCodeDetailsError) {
            // console.log("Failed to fetch hostel codes");
            setLoading(false);
        }
    }, [
        props.isHostelCodeDetailsSuccess, 
        props.hostelCodeDetailsModel, 
        props.isHostelCodeDetailsError, 
        selectedHostelType, 
        selectedTaluk, 
        selectedDistrict
    ]);

    useEffect(() => {
        if (props.messManagementMetricDropDownDetailsIn) {
            setLoading(true);
            setRows([]);
        }
        if (selectedHostelCode === '' || selectedHostelType === '') {
            setLoading(false);
        }
        if (props.messManagementTalukDetailsSuccess 
            && props.messManagementMetricDropDownDetailsSuccess  ) {
            
            const talukDetails = props.messManagementTalukDetailsModal.taluk_Responce_List;
            // console.log(talukDetails)
            if (talukDetails?.length > 0) {
                const Taluk = talukDetails[0].taluk_ename;
                setTaluk_Name(Taluk);
                // console.log("Taluk name: ", Taluk);
            }
    
            const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
            if (matricDataList?.length > 0) {
                setMatricData(matricDataList);
              } else {
                setMatricData([]);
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

    useFocusEffect(
        React.useCallback(() => {
            if (level_id === 5 ? hostel_Id === '' : selectedHostelCode === '') {
                return;
            }
                // console.log("----------ad")
                const fields = {
                    hostel_id: [5].includes(level_id) ? hostel_Id : selectedHostelCode,
                    date: Util.formatDateForApi(date, "yyyy-mm-dd"),
                };
                 setLoading(true);
                //  console.log("API Call Fields:", fields);
                props.getKitchenCleanlinessDetails(fields);
    
}, [date, selectedHostelCode, selectedHostelType, selectedTaluk, selectedDistrict, props.messManagementKitchenCleanlinessDetailsError])); 

    useFocusEffect(
        React.useCallback(() => {
        if (props.messManagementKitchenCleanlinessDetailsSuccess && props.messManagementKitchenCleanlinessDetailsModal) {
            let historicalMealTypeDataList ;
            historicalMealTypeDataList = props.messManagementKitchenCleanlinessDetailsModal;
            // console.log("props.messManagementKitchenCleanlinessDetailsModal",props.messManagementKitchenCleanlinessDetailsModal)
            if (Array.isArray(historicalMealTypeDataList)) {
                const processedRows = historicalMealTypeDataList.flatMap(item => {
                    let action;
                    if (level_id === 5) {
                        if (props.kitchenCleanlinessReportPhotoUploadIn) {
                            action = "-";
                        } else {
                            action = isSameDay(new Date(), date) && item.status_id !== 1
                                ? "Submit"
                                : item.status_id === 1
                                ? "View"
                                : "-";
                        }
                    } else {
                        action = item.status_id === 1 ? "View" : "-";
                    }
            
                    return [
                        { 
                            kcm_id: item.kcm_id,
                            reportTime: item.kcm_name,
                            status: item.status_id === 0 ? "Not Submitted" : "Submitted",
                            action: action 
                        }
                    ];
                }); 
                setRows(processedRows);
                setLoading(false);
            } else {
                // console.log('historicalMealTypeDataList is not an array or is undefined');
                setLoading(false);
            }
            props.setMessManagementKitchenCleanlinessDetailsSuccess();
        }
    }, [props.messManagementKitchenCleanlinessDetailsSuccess, props.kitchenCleanlinessReportPhotoUploadIn]));

    const isSameDay = (date1, date2) => {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    };

    const handlePress= (value, mealType, meal_type_id) =>{
        // console.log("action",value);
        if (value === "Submit"){
            navigation.navigate("Kitchen Cleanliness Report Submit", {
                date: Util.formatDateForApi(date, 'dd-mm-yyyy'),
                apiDate: Util.formatDateForApi(date, 'yyyy-mm-dd'),
                hostel_id: [1,2,3,4].includes(level_id) ? selectedHostelCode : hostel_Id,
                mealType: mealType,
                meal_type_id: meal_type_id,
            });
        } else {
            navigation.navigate("Kitchen Cleanliness Report View",{
                date: Util.formatDateForApi(date, 'dd-mm-yyyy'),
                apiDate: Util.formatDateForApi(date, 'yyyy-mm-dd'),
                hostel_id: [1,2,3,4].includes(level_id) ? selectedHostelCode : hostel_Id,
                mealType: mealType,
                meal_type_id: meal_type_id,
            });
        }
        
    }

    useEffect(() => {
        setRows([]);
    },[selectedHostelType, selectedHostelCode]);

  return (
    <KitchenCleanlinessReportPresentational 
        hostel_Code={hostel_Code}
        user_post_name={user_post_name}
        formatDate={Util.formatDateForApi}
        date={date}
        setDate={setDate}
        open={open}
        setOpen={setOpen}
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
        districtDropDownList={districtDropDownList}
        selectedDistrict={selectedDistrict}
        setSelectedDistrict={setSelectedDistrict}
        handleDistrictSelect={handleDistrictSelect}
        designationId={designationId}
        level_id = { level_id }
        dept_Name={dept_Name}
        district_Name={district_Name}
        taluk_name={Taluk_Name}
        rows={rows}
        handlePress={handlePress}
        loading={loading}
        setLoading={setLoading}
        language={language}
    />
  )
}

function mapStateToProps(state) {
    return {
        messManagementKitchenCleanlinessDetailsModal: state.KitchenCleanlinessDetails.messManagementKitchenCleanlinessDetailsModal,
        messManagementKitchenCleanlinessDetailsIn: state.KitchenCleanlinessDetails.messManagementKitchenCleanlinessDetailsIn,
        messManagementKitchenCleanlinessDetailsSuccess: state.KitchenCleanlinessDetails.messManagementKitchenCleanlinessDetailsSuccess,
        messManagementKitchenCleanlinessDetailsError: state.KitchenCleanlinessDetails.messManagementKitchenCleanlinessDetailsError,

        kitchenCleanlinessReportPhotoUploadIn: state.KitchenCleanlinessDetails.kitchenCleanlinessReportPhotoUploadIn,

        kitchenCleanlinessReportListByOfficerModal: state.KitchenCleanlinessDetails.kitchenCleanlinessReportListByOfficerModal,
        kitchenCleanlinessReportListByOfficerIn: state.KitchenCleanlinessDetails.kitchenCleanlinessReportListByOfficerIn,
        kitchenCleanlinessReportListByOfficerSuccess: state.KitchenCleanlinessDetails.kitchenCleanlinessReportListByOfficerSuccess,
        kitchenCleanlinessReportListByOfficerError: state.KitchenCleanlinessDetails.kitchenCleanlinessReportListByOfficerError,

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
        getKitchenCleanlinessDetails: (fields) => dispatch(KitchenCleanlinessReportAction.getKitchenCleanlinessDetails(fields)),
        setMessManagementKitchenCleanlinessDetailsSuccess: () => dispatch(KitchenCleanlinessReportAction.setMessManagementKitchenCleanlinessDetailsSuccess()),
        setMessManagementKitchenCleanlinessDetailsError: () => dispatch(KitchenCleanlinessReportAction.setMessManagementKitchenCleanlinessDetailsError()),

        getKichenCleanlinessReportListByOfficerss: (fields) => dispatch(KitchenCleanlinessReportAction.getKichenCleanlinessReportListByOfficerss(fields)),
        setKichenCleanlinessReportListByOfficerSuccess: () => dispatch(KitchenCleanlinessReportAction.setKichenCleanlinessReportListByOfficerSuccess()),
        setKichenCleanlinessReportListByOfficerError: () => dispatch(KitchenCleanlinessReportAction.setKichenCleanlinessReportListByOfficerError()),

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

export default connect(mapStateToProps, mapDispatchToProps)(KitchenCleanlinessReportContainer);