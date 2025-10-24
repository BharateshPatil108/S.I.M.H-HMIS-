import React from 'react';
import OtpBasedLoginForm from '../Components/OtpBasedLoginForm';

const VendorLoginPresentation = (props) => {
  return (
    <OtpBasedLoginForm 
    phoneNumber={props.phoneNumber}
      setPhoneNumber={props.setPhoneNumber}
      handleLogin={props.handleLogin}
      otp={props.otp}
      setOtp={props.setOtp}
      captcha={props.captcha}
      captchaInput={props.captchaInput}
      setCaptchaInput={props.setCaptchaInput}
      handleRefreshCaptcha={props.handleRefreshCaptcha}
      phoneNumberError={props.phoneNumberError}
      setPhoneNumberError={props.setPhoneNumberError}
      passwordError={props.passwordError}
      setPasswordError={props.setPasswordError}
      captchaError={props.captchaError}
      setCaptchaError={props.setCaptchaError}
      passwordVisible={props.passwordVisible}
      setPasswordVisible={props.setPasswordVisible}
      handleSendOtp={props.handleSendOtp}
      isOtpInputEnabled={props.isOtpInputEnabled}
      otpSent={props.otpSent}
      resendOTP={props.resendOTP}
      countdown={props.countdown}
    />
  );
};

export default VendorLoginPresentation;
