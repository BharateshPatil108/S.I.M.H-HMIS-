import React, { useState, useEffect, useRef  } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList, BackHandler, Alert } from 'react-native';
import DepartmentUserLoginPresentation from '../Presentational/DepartmentUserLoginPresentation';
import { connect } from 'react-redux';
import * as LoginActions from '../../Actions/LoginActions';
import { encrypt } from '../Utils/EncryptDecryptService';
import { useNavigation, CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Util from '../Utils/Util';
import { useUser } from '../Utils/UserProvider';
import * as MenuActions from '../../Actions/MenuActions';
import { useTranslation } from 'react-i18next';

const DepartmentUserLoginContainer = (props) => {
  const navigation = useNavigation();
  const {
    setUsernameContext,
    setDesignationId,
    setDesignationName,
    setDesignation_kName,
    setUser_post_id,
    setUser_post_name,
    setEmployeed_id,
    setEmployeed_name,
    setEmployeed_KGID_number,
    setEmployee_posting_id,
    setDistrict_Id,
    setDistrict_Name,
    setDept_Name,
    setDept_Id,
    setTaluk_Id,
    setHostel_Id,
    setToken,
    setLevel_id,
    setTaluk_Name,
    setHostel_Code,
    setLogInState,
    setUserType,
    userType
  } = useUser();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState(Util.generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [capchaError, setCapchaError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarType, setSnackbarType] = useState('');
  const [duration, setDuration] = useState(0);
  const [loading, setLoading] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isTimeout, setIsTimeout] = useState(false);
  const { i18n, t } = useTranslation();
  const loginTimeoutRef = useRef(null);

    const [isOtpInputEnabled, setIsOtpInputEnabled] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [resendOTP, setResendOTP] = useState(false);
    const [countdown, setCountdown] = useState(60);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState('');
    const [phoneNumberError, setPhoneNumberError] = useState('');
    const [roleModalVisible, setRoleModalVisible] = useState(false);
    const [availableRoles, setAvailableRoles] = useState([]);
    const [selectedRole, setSelectedRole] = useState(null);
    const [singleSendClick, setSingleSendClick] = useState(false);
    const [singleReSendClick, setSingleReSendClick] = useState(false);

   const toggleLanguage = async () => {
    const newLanguage = currentLanguage === 'en' ? 'kn' : 'en';
    i18n.changeLanguage(newLanguage);
    setCurrentLanguage(newLanguage);
    await AsyncStorage.setItem('appLanguage', newLanguage);
  };

  useEffect(() => {
    const loadLanguagePreference = async () => {
      const savedLanguage = await AsyncStorage.getItem('appLanguage');
      if (savedLanguage) {
        await i18n.changeLanguage(savedLanguage);
        setCurrentLanguage(savedLanguage);
      }
    };
    loadLanguagePreference();
  }, [currentLanguage]);
  
  const isValidUsername = (username) => /^[a-zA-Z\d\s!"#$&',-./@[\\\]^_`{|}~]+$/g.test(username.trim());
  const isValidPassword = (password) => password.replace(/\s/g, '');

  useEffect(() => {
    const backAction = () => {
      if (navigation.isFocused()) {
        Alert.alert("", t('exit'), [
          {
            text: t('cancel'),
            onPress: () => null,
            style: "cancel",
          },
          { text: t('yes'), onPress: () => BackHandler.exitApp() },
        ]);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [navigation]);

  // const handleLogin = () => {
  //   let valid = true;
  //   if (username === '') {
  //     setUsernameError(t('plz_entr_user_name'));
  //     valid = false;
  //   } else if (!isValidUsername(username)) {
  //     setUsernameError(t('plz_entr_valid_user_name'));
  //     valid = false;
  //   } else {
  //     setUsernameError('');
  //   }

  //   if (password === '') {
  //     setPasswordError(t('plz_entr_pwd'));
  //     valid = false;
  //   } else if (!isValidPassword(password)) {
  //     setPasswordError(t('plz_entr_valid_pwd'));
  //     valid = false;
  //   } else {
  //     setPasswordError('');
  //   }

  //   if (captchaInput === '') {
  //     setCapchaError(t('plz_entr_captcha'));
  //     valid = false;
  //   } else if (captchaInput !== captcha) {
  //     setCapchaError(t('plz_entr_valid_captcha'));
  //     Util.refreshCaptcha(setCaptcha, setCaptchaInput);
  //     valid = false;
  //   } else {
  //     setCapchaError('');
  //   }

  //   if (valid) {
  //     const fields = {
  //       username: encrypt(username),
  //       password: encrypt(password),
  //       type: 1
  //     };

  //     setLoading(true);
  //     setIsTimeout(false);
  //     props.userLogin(fields);

  //     startLoginTimeout();

  //   }
  // };

  const startLoginTimeout = () => {
    clearLoginTimeout();
  
    loginTimeoutRef.current = setTimeout(() => {
      setIsTimeout(true);
      setLoading(false);
      showSnackbar(t('login_snack_err'), 'error', 3000);
    }, 25000);
  };

  const clearLoginTimeout = () => {
    if (loginTimeoutRef.current) {
      clearTimeout(loginTimeoutRef.current);
      loginTimeoutRef.current = null;
    }
  };

  const handleRefreshCaptcha = () => {
    Util.refreshCaptcha(setCaptcha, setCaptchaInput);
  };

  const showSnackbar = (message, type, duration) => {
    setSnackbarMessage(message);
    setSnackbarType(type);
    setDuration(duration);
    setSnackbarVisible(true);
  };

  const closeSnackbar = () => {
    setSnackbarVisible(false);
  };

  useEffect(() => {
    if (duration !== 0) {
      const timeout = setTimeout(() => {
        setSnackbarVisible(false);
        if (snackbarType === 'success') {
          clearState();
        }
      }, duration);
      return () => clearTimeout(timeout);
    }
  }, [duration]);

  const clearState = () => {
    setUsername('');
    setPassword('');
    setCaptcha(Util.generateCaptcha());
    setCaptchaInput('');
    setUsernameError('');
    setPasswordError(''); 
    setCapchaError('');
    setPasswordVisible(false);
    setSnackbarVisible(false);
    setSnackbarMessage('');
    setSnackbarType('');
    setDuration(0);
    setLoading(false);
    clearLoginTimeout();
  };

  useEffect(() => {
    if (props.isLoginSuccess && !isTimeout) {
      if (props.loginModel?.status_code === 200) {
        const tokenAxiosInstance = props.loginModel.token;
        
        AsyncStorage.setItem('userToken', tokenAxiosInstance)
          .then(() => {
            // console.log('Token stored successfully');
          })
          .catch((error) => {
            // console.log("Error storing token:", error);
          });
  
        // console.log("logIn API data:- ", props.loginModel);
  
        props.MenusDataAction(props.loginModel.designation_id);
  
        AsyncStorage.setItem("lastUserPostId", String(props.loginModel.user_post_id));
  
        setLogInState(true);
        setUsernameContext(props.loginModel.user_login_name);
        setDesignationId(props.loginModel.designation_id);
        setDesignationName(props.loginModel.designation_ename);
        setDesignation_kName(props.loginModel.designation_kname);
        setUser_post_id(props.loginModel.user_post_id);
        setUser_post_name(props.loginModel.user_post_name);
        setEmployeed_id(props.loginModel.employeed_id);
        setEmployeed_name(props.loginModel.employeed_name);
        setHostel_Code(props.loginModel.hostel_Code);
        setEmployeed_KGID_number(props.loginModel.employeed_KGID_number);
        setEmployee_posting_id(props.loginModel.employee_posting_id);
        setDistrict_Id(props.loginModel.district_Id);
        setDistrict_Name(props.loginModel.district_Name);
        setDept_Name(props.loginModel.dept_Name);
        setDept_Id(props.loginModel.dept_Id);
        setTaluk_Id(props.loginModel.taluk_Id);
        setTaluk_Name(props.loginModel.taluk_Name);
        setHostel_Id(props.loginModel.hostel_Id);
        setToken(props.loginModel.token);
        setLevel_id(props.loginModel.location_id);
        
        props.setLoginSuccess();
      } else {
        if (props.loginModel?.status_message) {
          showSnackbar(props.loginModel.status_message, 'error', 2000);
      } else {
          showSnackbar("Login failed. Please try again.", 'error', 2000);
      }
      setLoading(false);
      clearLoginTimeout();
      }
    } else if (props.loginError && props.isLoginSuccess) {
      showSnackbar("Check Username And Password!!", 'error', 2000);
      setLoading(false);
      clearLoginTimeout();   
      props.setLoginError(); 
    }
  }, [props.isLoginSuccess, props.loginError, isTimeout]);

  useEffect(() => {
    if (props.isMenusSuccess && !isTimeout) {
      if (props.MenusModel.status_code === 200) {
        clearLoginTimeout();
        setLoading(false);
        const menuResponseList = props.MenusModel.menu_Responce_List;
        navigation.navigate('MainStack', { screen: 'Drawer', params: { menuList: menuResponseList } });

       const routes = navigation.getState()?.routes;
       const updatedRoutes = routes.filter(route => route.name !== "LoginScreen");
        navigation.dispatch(
        CommonActions.reset({
                index: updatedRoutes?.length - 1,
                routes: updatedRoutes,
                })
              );
       setLoading(false);

        AsyncStorage.setItem('menuList', JSON.stringify(menuResponseList))
          .then(() => {
            // console.log('Menu list stored successfully');
          })
          .catch((error) => {
            // console.log('Failed to store menuList', error);
          });
          props.setMenusSuccess();
      }
    } else if (props.MenusError) {
      // console.log('Menu API Error:', props.MenusError);
      setLoading(false);
    }
  }, [props.isMenusSuccess, props.MenusModel, isTimeout]);

   useEffect(() => {
      let timer;
      if (otpSent && countdown > 0) {
        timer = setInterval(() => {
          setCountdown((prevCountdown) => prevCountdown - 1);
        }, 1000);
      } else if (countdown === 0 && !resendOTP) {
        setResendOTP(true);
      }
      return () => clearInterval(timer);
    }, [otpSent, countdown, resendOTP]);
  
    const handleSendOtp = () => {
      if (phoneNumber === '') {
        setPhoneNumberError(t('mob_err'));
      }
      else if (!validatePhoneNumber(phoneNumber)) {
        setPhoneNumberError(t('mob_val_err'));
      } else {
        setPhoneNumberError('');
        setSingleSendClick(true);
        const fields = { mobile_number: encrypt(phoneNumber) };
        props.userSendOtpLogin(fields);
        setIsOtpInputEnabled(true);
        setCountdown(60);
      }
    };

    const handleResendOtp = () => {
        setSingleReSendClick(true);
        setOtp('');
        handleSendOtp();
    };

    useEffect(()=>{
        if(props.MobileNumberloginError){
          setLoading(false);
          setSingleSendClick(false);
          setSingleReSendClick(false);
           Alert.alert(t('error_msg_head'), t('error_msg'))
           setTimeout(() => {
              props.setSendOtpLoginError();
            }, 100);
        }
      },[props.MobileNumberloginError]);
  
  const validatePhoneNumber = (phoneNumber) => {
    const phoneNumberPattern = /^[6-9]\d{9}$/;
    return phoneNumberPattern.test(phoneNumber);
  };
  
    // validation for otp
    const validateOtp = (otp) => {
      const isValid = otp.trim() !== '';
      return isValid;
    };

    useEffect(()=> {
      if (props.isMobileNumberLoginSuccess) {
        // console.log("data:-", props.MobileNumberloginModel);
        let statusCode = props.MobileNumberloginModel?.status_code;
        let message = props.MobileNumberloginModel?.status;
        if(statusCode === 200) {
          let user_type = props.MobileNumberloginModel?.user_type;
          setUserType(user_type);
          setResendOTP(false);
          setOtpSent(true);
        } else {
          showSnackbar(message, 'Error', 2000);
          setOtp('');
        }
        setSingleSendClick(false);
        setSingleReSendClick(false);
        props.setSendOtpLoginSuccess();
      }
    },[props.isMobileNumberLoginSuccess])

  
    const handleLogin = () => {
      let valid = true;
      if (phoneNumber === '') {
        setPhoneNumberError(t('mob_err'));
        valid = false;
      } else if (!validatePhoneNumber(phoneNumber)) {
        setPhoneNumberError(t('mob_val_err'));
        valid = false;
      } else {
        setPhoneNumberError('');
      }
      if (otp === '') {
        setPasswordError('Please enter password');
        valid = false;
      } else if (!validateOtp(otp)) {
        setPasswordError('Password  enter a valid otp');
        valid = false;
      } else {
        setPasswordError('');
      }
      if (valid && userType) {
        const fields = { 
          number: encrypt(phoneNumber),
          otp: encrypt(otp),
          user_type: userType
        };

        setLoading(true);
        props.userVerifyOtpLogin(fields);
      }
    };
    

    useEffect(()=> {
      if (props.isVerifyMobileNumberLoginSuccess) {
        // console.log("Verify data:-", props.VerifyMobileNumberloginModel);
        let statusCode = props.VerifyMobileNumberloginModel?.statusCode;
        // console.log("Verified roles data:-", props.VerifyMobileNumberloginModel?.data?.roles);
        let message = props.VerifyMobileNumberloginModel?.message || 'Something went wrong';

        if(statusCode === 200) {
          const roles = props.VerifyMobileNumberloginModel?.data?.roles;
        setAvailableRoles(roles);

        if(roles === null) {

          const tokenAxiosInstance = props.VerifyMobileNumberloginModel?.data?.token;
        
        AsyncStorage.setItem('userToken', tokenAxiosInstance)
          .then(() => {
            // console.log('Token stored successfully');
          })
          .catch((error) => {
            // console.log("Error storing token:", error);
          });

          let designation_id = props.VerifyMobileNumberloginModel?.data?.designation_id;

          // console.log("designation id data:-", props.VerifyMobileNumberloginModel?.data?.designation_id);

          props.MenusDataAction(designation_id);
          
  
        AsyncStorage.setItem("lastUserPostId", String(props.VerifyMobileNumberloginModel?.data?.post_id));
  
        setLogInState(true);
        // setUsernameContext(props.loginModel.user_login_name);
        setDesignationId(props.VerifyMobileNumberloginModel?.data?.designation_id);
        setDesignationName(props.VerifyMobileNumberloginModel?.data?.designation_name);
        setDesignation_kName(props.VerifyMobileNumberloginModel?.data?.designation_name_k);
        setUser_post_id(props.VerifyMobileNumberloginModel?.data?.post_id);
        setUser_post_name(props.VerifyMobileNumberloginModel?.data?.post_name);
        // setEmployeed_id(props.loginModel.employeed_id);
        // setEmployeed_name(props.loginModel.employeed_name);
        setHostel_Code(props.VerifyMobileNumberloginModel?.data?.hostel_code);
        setEmployeed_KGID_number(props.VerifyMobileNumberloginModel?.data?.kgid);
        // setEmployee_posting_id(props.loginModel.employee_posting_id);
        setDistrict_Id(props.VerifyMobileNumberloginModel?.data?.district_id);
        setDistrict_Name(props.VerifyMobileNumberloginModel?.data?.district);
        setDept_Name(props.VerifyMobileNumberloginModel?.data?.dept_Name);
        // setDept_Id(props.loginModel.dept_Id);
        setTaluk_Id(props.VerifyMobileNumberloginModel?.data?.taluk_id);
        setTaluk_Name(props.VerifyMobileNumberloginModel?.data?.taluk);
        setHostel_Id(props.VerifyMobileNumberloginModel?.data?.hostel_id);
        setToken(props.VerifyMobileNumberloginModel?.data?.token);
        setLevel_id(props.VerifyMobileNumberloginModel?.data?.level_id);
        
          }

         if (roles?.length > 1) {
            setRoleModalVisible(true);
          } else if (roles?.length === 1) {
            handleRoleSelection(roles[0]);
          }

        props.setVerifyOtpLoginSuccess();
        } else if (statusCode === 201) {
          setLoading(false);
          showSnackbar(message, 'Error', 2000);
          setOtp('');
        }
      }
    },[props.isVerifyMobileNumberLoginSuccess]);

    useEffect(()=>{
        if(props.VerifyMobileNumberloginError){
          setLoading(false);
          setSingleSendClick(false);
          setSingleReSendClick(false);
          Alert.alert(t('error_msg_head'), t('error_msg'))
          //  console.log("error:-", props.VerifyMobileNumberloginError);
           setTimeout(() => {
              props.setVerifyOtpLoginError();
            }, 100);
        }
      },[props.VerifyMobileNumberloginError]);

    const handleRoleSelection = (role) => {
        setRoleModalVisible(false);
        setSelectedRole(role);

        // console.log('Token stored successfully',role);

        const tokenAxiosInstance = role?.token;
        
        AsyncStorage.setItem('userToken', tokenAxiosInstance)
          .then(() => {
            // console.log('Token stored successfully');
          })
          .catch((error) => {
            // console.log("Error storing token:", error);
          });
        
        AsyncStorage.setItem("lastUserPostId", String(role?.post_id));
  
        setLogInState(true);
        // setUsernameContext(props.loginModel.user_login_name);
        setDesignationId(role?.designation_id);
        setDesignationName(role?.designation_name);
        setDesignation_kName(role?.designation_name_k);
        setUser_post_id(role?.post_id);
        setUser_post_name(role?.post_name);
        // setEmployeed_id(props.loginModel.employeed_id);
        // setEmployeed_name(props.loginModel.employeed_name);
        setHostel_Code(role?.hostel_code);
        setEmployeed_KGID_number(role?.kgid);
        // setEmployee_posting_id(props.loginModel.employee_posting_id);
        setDistrict_Id(role?.district_id);
        setDistrict_Name(role?.district);
        setDept_Name(role?.dept_Name);
        // setDept_Id(props.loginModel.dept_Id);
        setTaluk_Id(role?.taluk_id);
        setTaluk_Name(role?.taluk);
        setHostel_Id(role?.hostel_id);
        setToken(role?.token);
        setLevel_id(role?.level_id);

        props.MenusDataAction(role?.designation_id);
    };

    const handleEditMobile = () => {
      setOtpSent(false);
      setResendOTP(false);
    };

  return (
  <>
    <DepartmentUserLoginPresentation
      loading={loading}
      setLoading={setLoading}
      handleLogin={handleLogin}
      username={username}
      setUsername={setUsername}
      password={password}
      setPassword={setPassword}
      captcha={captcha}
      captchaInput={captchaInput}
      setCaptchaInput={setCaptchaInput}
      handleRefreshCaptcha={handleRefreshCaptcha}
      usernameError={usernameError}
      setUsernameError={setUsernameError}
      passwordError={passwordError}
      setPasswordError={setPasswordError}
      capchaError={capchaError}
      setCapchaError={setCapchaError}
      passwordVisible={passwordVisible}
      setPasswordVisible={setPasswordVisible}
      snackbarVisible={snackbarVisible}
      closeSnackbar={closeSnackbar}
      snackbarMessage={snackbarMessage}
      snackbarType={snackbarType}
      showSnackbar={showSnackbar}
      duration={duration}
      setDuration={setDuration}
      toggleLanguage={toggleLanguage}
      currentLanguage={currentLanguage}
      setCurrentLanguage={setCurrentLanguage}
      phoneNumber={phoneNumber}
      setPhoneNumber={setPhoneNumber}
      otp={otp}
      setOtp={setOtp}
      phoneNumberError={phoneNumberError}
      setPhoneNumberError={setPhoneNumberError}
      handleSendOtp={handleSendOtp}
      isOtpInputEnabled={isOtpInputEnabled}
      otpSent={otpSent}
      resendOTP={resendOTP}
      countdown={countdown}
      handleEditMobile={handleEditMobile}
      handleResendOtp={handleResendOtp}
      singleSendClick={singleSendClick}
      singleReSendClick={singleReSendClick}
    />

    <Modal
      visible={roleModalVisible}
      transparent={false}
      animationType="slide"
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}>
        <View style={{
          backgroundColor: 'white',
          borderRadius: 12,
          padding: 20,
          width: '100%',
          maxHeight: '80%'
        }}>
          <Text style={{ fontSize:18, fontWeight:'bold', color: '#000', marginBottom:10 }}>
            Select Role
          </Text>

          <FlatList
            data={availableRoles}
            keyExtractor={(item, index)=>index.toString()}
            renderItem={({item})=>(
              <TouchableOpacity
                onPress={()=>handleRoleSelection(item)}
                style={{
                  padding:15,
                  borderBottomWidth:0.5,
                  borderBottomColor:'#ccc'
                }}
              >
                <Text style={{color: '#000'}}>{item?.post_name}</Text>
              </TouchableOpacity>
            )}
          />
      </View>
    </View>
</Modal>
    </>
  );
};

function mapStateToProps(state) {
  return {
    loginModel: state.login.loginModel,
    isLogingIn: state.login.isLogingIn,
    isLoginSuccess: state.login.isLoginSuccess,
    loginError: state.login.loginError,

    MobileNumberloginModel: state.login.MobileNumberloginModel,
    isMobileNumberLogingIn: state.login.isMobileNumberLogingIn,
    isMobileNumberLoginSuccess: state.login.isMobileNumberLoginSuccess,
    MobileNumberloginError: state.login.MobileNumberloginError,

    VerifyMobileNumberloginModel: state.login.VerifyMobileNumberloginModel,
    isVerifyMobileNumberLogingIn: state.login.isVerifyMobileNumberLogingIn,
    isVerifyMobileNumberLoginSuccess: state.login.isVerifyMobileNumberLoginSuccess,
    VerifyMobileNumberloginError: state.login.VerifyMobileNumberloginError,

    MenusModel: state.MenusDataReducer.MenusModel,
    MenusError: state.MenusDataReducer.MenusError,
    isMenusSuccess: state.MenusDataReducer.isMenusSuccess,
  };
}

function mapDispatchToProps(dispatch) {
  return {
    userLogin: (fields) => dispatch(LoginActions.userLogin(fields)),
    setLoginSuccess: () => dispatch(LoginActions.setLoginSuccess()),
    setLoginError: () => dispatch(LoginActions.setLoginError()),

    userSendOtpLogin: (fields) => dispatch(LoginActions.userSendOtpLogin(fields)),
    setSendOtpLoginSuccess: () => dispatch(LoginActions.setSendOtpLoginSuccess()),
    setSendOtpLoginError: () => dispatch(LoginActions.setSendOtpLoginError()),

    userVerifyOtpLogin: (fields) => dispatch(LoginActions.userVerifyOtpLogin(fields)),
    setVerifyOtpLoginSuccess: () => dispatch(LoginActions.setVerifyOtpLoginSuccess()),
    setVerifyOtpLoginError: () => dispatch(LoginActions.setVerifyOtpLoginError()),

    MenusDataAction: (designation_id) => dispatch(MenuActions.MenusDataAction(designation_id)),
    setMenusSuccess: () => dispatch(MenuActions.setMenusSuccess()),
  };
}

export default connect(mapStateToProps, mapDispatchToProps)(DepartmentUserLoginContainer);
