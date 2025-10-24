import React, { useState, useEffect, useCallback } from 'react'
import VendorLoginPresentation from '../Presentational/VendorLoginPresentation';
import { connect } from 'react-redux'
import * as LoginActions from '../../Actions/LoginActions';
import { encrypt } from '../Utils/EncryptDecryptService';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const VendorLoginContainer = (props) => {
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState('');
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState('');
  const [phoneNumberError, setPhoneNumberError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isOtpInputEnabled, setIsOtpInputEnabled] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [resendOTP, setResendOTP] = useState(false);
  const [countdown, setCountdown] = useState(180);

  function generateCaptcha() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters?.length));
    }
    return result;
  };

  const handleRefreshCaptcha = useCallback(() => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  }, []);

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
      setPhoneNumberError('Please enter phoneNumber');
    }
    else if (!validatePhoneNumber(phoneNumber)) {
      setPhoneNumberError('Please enter a valid phone number');
    } else {
      setPhoneNumberError('');
      const fields = { mobile_number: encrypt(phoneNumber) };
      props.sendOtpInVendorLogin(fields);
      setResendOTP(false);
      setOtpSent(true);
      setIsOtpInputEnabled(true);
      setCountdown(180);
    }
  };

  const validatePhoneNumber = (phoneNumber) => {
    const phoneNumberPattern = /^[0-9]{10}$/;
    return phoneNumberPattern.test(phoneNumber);
  };

  // validation for otp
  const validateOtp = (otp) => {
    const isValid = otp.trim() !== '';
    return isValid;
  };

  const handleLogin = () => {
    let valid = true;
    if (phoneNumber === '') {
      setPhoneNumberError('Please enter phoneNumber');
      valid = false;
    } else if (!validatePhoneNumber(phoneNumber)) {
      setPhoneNumberError('Please enter a valid phoneNumber');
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
    if (captchaInput === "") {
      setCaptchaError('Please enter captcha');
      valid = false;
    }
    else if (captchaInput !== captcha) {
      setCaptchaError('Captcha does not match!');
      handleRefreshCaptcha();
      valid = false;
    }
    else {
      setCaptchaError('');
    }
    if (valid) {
      const fields = {
        username: encrypt(phoneNumber),
        vendor_Odp: encrypt(otp),
        type: 2,
      };
      props.userLogin(fields);
    }
  };

  // send otp success msg
  useEffect(() => {
    if (props.isSendOtpInVendorLoginSuccess) {
      if (props.sendOtpInVendorLoginModel.status_code == 201) {
        Alert.alert(props.sendOtpInVendorLoginModel.status);
      }
      else {
        Alert.alert(props.sendOtpInVendorLoginModel.status);
        props.setsendOtpInVendorLoginSuccess();
      }
    }
  }, [props.isSendOtpInVendorLoginSuccess])

  useEffect(() => {
    if (props.isLoginSuccess) {
      if (props.loginModel.status_code == 200) {
        Alert.alert(props.loginModel.status_message);
        navigation.navigate("HomeScreen");
      } else {
        Alert.alert(props.loginModel.status_message);
      }

      props.setLoginSuccess();
    }
  }, [props.isLoginSuccess]);

  return (
    <VendorLoginPresentation
      phoneNumber={phoneNumber}
      setPhoneNumber={setPhoneNumber}
      handleLogin={handleLogin}
      otp={otp}
      setOtp={setOtp}
      captcha={captcha}
      captchaInput={captchaInput}
      setCaptchaInput={setCaptchaInput}
      handleRefreshCaptcha={handleRefreshCaptcha}
      phoneNumberError={phoneNumberError}
      setPhoneNumberError={setPhoneNumberError}
      passwordError={passwordError}
      setPasswordError={setPasswordError}
      captchaError={captchaError}
      setCaptchaError={setCaptchaError}
      passwordVisible={passwordVisible}
      setPasswordVisible={setPasswordVisible}
      handleSendOtp={handleSendOtp}
      isOtpInputEnabled={isOtpInputEnabled}
      otpSent={otpSent}
      resendOTP={resendOTP}
      countdown={countdown}
    />
  );
};

function mapStateToProps(state) {
  return {
    // login 
    loginModel: state.login.loginModel,
    isLogingIn: state.login.isLogingIn,
    isLoginSuccess: state.login.isLoginSuccess,
    loginError: state.login.loginError,
    // otp sent
    sendOtpInVendorLoginModel: state.login.sendOtpInVendorLoginModel,
    isSendOtpInVendorLoginIn: state.login.isSendOtpInVendorLoginIn,
    isSendOtpInVendorLoginSuccess: state.login.isSendOtpInVendorLoginSuccess,
    sendOtpInVendorLoginError: state.login.sendOtpInVendorLoginError,
  };
}

function mapDispatchToProps(dispatch) {
  return {
    // login
    userLogin: (fields) => dispatch(LoginActions.userLogin(fields)),
    setLoginSuccess: () => dispatch(LoginActions.setLoginSuccess()),
    setLoginError: () => dispatch(LoginActions.setLoginError()),
    // otp
    sendOtpInVendorLogin: (sendOtpInVendorLogin) => dispatch(LoginActions.sendOtpInVendorLogin(sendOtpInVendorLogin)),
    setsendOtpInVendorLoginSuccess: () => dispatch(LoginActions.setsendOtpInVendorLoginSuccess()),
    setsendOtpInVendorLoginError: () => dispatch(LoginActions.setsendOtpInVendorLoginError()),

  };
}

export default connect(mapStateToProps, mapDispatchToProps)(VendorLoginContainer);
