import React, { useState, useEffect } from 'react';
import DailyMealreportPresentational from '../Presentational/DailyMealreportPresentational';
import * as DailyMealReportActions from '../../Actions/DailyMealReportActions';
import * as CommanApiActions from '../../Actions/CommanApiActions';
import { connect } from 'react-redux';
import { useUser } from '../Utils/UserProvider';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Util from '../Utils/Util';

const DailyMealReportContainer = (props) => {
    const navigation = useNavigation();
    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);
    const { hostel_Code, user_post_name, designationId, level_id, dept_Name, district_Name, district_Id, taluk_Id, hostel_Id, userType} = useUser();
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [Taluk_Name, setTaluk_Name] = useState('');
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
    const [language, setLanguage] = useState('en'); 

    const ChangeLanguage = AsyncStorage.getItem('appLanguage')

    useEffect(()=> {
        setHostelCodeList([])
    },[]);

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
                // console.log("District Drop Down list : ", districtDropDownlist);             
    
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
        setRows([]);

    };

     const handleTalukaSelect = (selectedTalukId) => {
        setSelectedTaluk(selectedTalukId);
    
        // console.log("selectedTalukId with hostelcode api call:- ", selectedTalukId);

        const matricDataList = props.messManagementMetricDropDownDetailsModal.hostel_Type_Responce_List;
        setMatricData(matricDataList);

        props.getHostelCodeAndDetails({
            TalukId: selectedTalukId,
            metric: selectedHostelType || ''
        });
        setHostelNameAddress('');
    
    if (props.isHostelCodeDetailsSuccess && props.hostelCodeDetailsModel) {
        setHostelCodeList(props.hostelCodeDetailsModel.hostel_Code_List);
        
        if(hostelCodeList == [] || hostelCodeList == null) {
            setHostelNameAddress('');
        }
    }

     setHostelCodeList([]);
     setSelectedHostelCode('');
     setHostelNameAddress('');
     setRows([]);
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
            setLoading(false);
        } else if (props.isHostelCodeDetailsError) {
            // console.log("Failed to fetch hostel codes");
            setLoading(false);
        }
    }, [props.isHostelCodeDetailsSuccess, props.hostelCodeDetailsModel, props.isHostelCodeDetailsError, selectedHostelType, selectedTaluk, selectedDistrict]);
    
    
    useEffect(() => {
        if (props.messManagementMetricDropDownDetailsIn) {
            setLoading(true);
            setRows([]);
        }
        if (selectedHostelCode === '' || selectedHostelType === '') {
            setLoading(false);
        }
        if (props.messManagementTalukDetailsSuccess && props.messManagementTalukDetailsModal 
            && props.messManagementMetricDropDownDetailsSuccess && props.messManagementMetricDropDownDetailsModal ) {
            
            const talukDetails = props.messManagementTalukDetailsModal.taluk_Responce_List;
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
              
            //   console.log("Matric data: ", matricDataList);
        
              const HostelCodeList = props.hostelCodeDetailsModel.hostel_Code_List;
              if (matricDataList?.length > 0) {
              setHostelCodeList(HostelCodeList);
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
    

  useFocusEffect(
    React.useCallback(() => {
        if ( level_id === 5 ? hostel_Id === '' : selectedHostelCode === '') {
            return;
        }
                const fields = {
                    hostel_id: level_id === 5 ? hostel_Id : selectedHostelCode,
                    date: Util.formatDateForApi(date, 'yyyy-mm-dd'),
                    user_type: userType
                };
                 setLoading(true);
                //  console.log("API Call Fields:", fields);
                props.getBasicDetails(fields);
                

                if(props.messManagementHostelDetailsIn) {
                    setLoading(true);
                    setRows([]);
                }
            
                if (selectedHostelCode === '' && selectedHostelType === '') {
                    setLoading(false);
                }
            
    }, [date, hostel_Id, selectedHostelCode, props.messManagementHostelDetailsError]));
    

    useFocusEffect(
        React.useCallback(() => {
        if (props.messManagementHostelDetailsSuccess && props.messManagementHostelDetailsModal) {
            let picslist = props.messManagementHostelDetailsModal || [];
           
            // console.log("Daily meal details Api data",picslist);
            // Ensure that picslist is an array before calling flatMap
            if (Array.isArray(picslist)) {
                const processedRows = picslist?.map(item => {
                    let action;

        if (level_id === 5) {
            if (props.messManagementUploadPhotosIn) {
                action = "wait.."; 
            } else {
                action = isSameDay(new Date(), date) && item.uploaded_status !== 1
                    ? "Submit"
                    : item.uploaded_status === 1
                    ? "View"
                    : "-";
            }
        } else {
            action = item.uploaded_status === 1 ? "View" : "-";
        }
                    
                return {
                    ...item,
                    status: item.uploaded_status === 0 ? "Not Submitted" : "Submitted",
                    action: action,
                };    
                });
                // console.log('processedRows:-',processedRows);
                
                setRows(processedRows);
                setLoading(false);
            } else {
                // console.log('picslist is not an array or is undefined');
                setLoading(false);
            }
            props.setMessManagementHostelDetailsSuccess();
        }
    }, [props.messManagementHostelDetailsSuccess, props.messManagementUploadPhotosIn])); 
    

    const isSameDay = (date1, date2) => {
        return date1.getFullYear() === date2.getFullYear() &&
               date1.getMonth() === date2.getMonth() &&
               date1.getDate() === date2.getDate();
    };

    const handlePress= (value, mealType, meal_type_id, meals, meal_description, mealPic_path, tfpp_id, verify_message, verify_otp, verify_number) =>{
        // console.log("action",value ,":-", verify_otp);
        
        if (value === "Submit" || value === "View") {
            navigation.navigate("Daily Meal Details", {
                date: Util.formatDateForApi(date, 'dd-mm-yyyy'),  // Pass the formatted date
                mealType: mealType,  // Pass the mealtype (or whatever value you want)
                meal_type_id: meal_type_id,
                value: value,
                tfpp_id: tfpp_id,
                meals: meals,
                meal_description: meal_description,
                mealPic_path: mealPic_path,
                Taluk_Name:Taluk_Name,
                verify_message: verify_message,
                verify_otp:  (verify_otp == null || verify_otp == undefined || verify_otp == '') ? false : verify_otp ,
                verify_number: verify_number,
            });
        }
    };

    useEffect(() => {
            setRows([]);
    },[selectedHostelType, selectedHostelCode]);

    return (
        <DailyMealreportPresentational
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
            setRows={setRows}
        />
    );
};

// Map state and dispatch to props
function mapStateToProps(state) {
    return {
        messManagementHostelDetailsModal: state.Daily_Meal_Report.messManagementHostelDetailsModal,
        messManagementHostelDetailsIn: state.Daily_Meal_Report.messManagementHostelDetailsIn,
        messManagementHostelDetailsSuccess: state.Daily_Meal_Report.messManagementHostelDetailsSuccess,
        messManagementHostelDetailsError: state.Daily_Meal_Report.messManagementHostelDetailsError,

        messManagementUploadPhotosIn: state.Daily_Meal_Report.messManagementUploadPhotosIn,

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
        getBasicDetails: (fields) => dispatch(DailyMealReportActions.getBasicDetails(fields)),
        setMessManagementHostelDetailsSuccess: () => dispatch(DailyMealReportActions.setMessManagementHostelDetailsSuccess()),
        setMessManagementHostelDetailsError: () => dispatch(DailyMealReportActions.setMessManagementHostelDetailsError()),
        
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

export default connect(mapStateToProps, mapDispatchToProps)(DailyMealReportContainer);
