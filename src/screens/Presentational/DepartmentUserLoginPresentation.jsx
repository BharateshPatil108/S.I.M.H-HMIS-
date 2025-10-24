import React from 'react';
import { 
  View, 
  StyleSheet,
  Image, 
  Text, 
  TouchableOpacity, 
  Dimensions, 
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import UserBasedLoginForm from '../Components/uiScreens/UserBasedLoginForm';
import CustomSnackbar from '../Utils/CustomSnackBar';
import LineDotsLoader from '../Components/LineDotsLoader';
import { useTranslation } from 'react-i18next';
import OtpBasedLoginForm from '../Components/uiScreens/OtpBasedLoginForm';

const DepartmentUserLoginPresentation = (props) => {
  const { t } = useTranslation();
  const { width, height } = Dimensions.get('window');

  return (
    <View style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <KeyboardAwareScrollView
          contentContainerStyle={styles.scrollContainer}
          enableOnAndroid={true}
          extraScrollHeight={50}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.container}>

            {!props.loading && (
              <View style={[styles.header, { marginBottom: height * 0.03 }]}>

              <TouchableOpacity style={styles.toggleButton} onPress={props.toggleLanguage}>
                <Text style={styles.toggleButtonText}>
                  {props.currentLanguage === 'en' ? 'ಕನ್ನಡ' : 'English'}
                </Text>
              </TouchableOpacity>

                <Image
                  source={require('../../Asset/images/kgl_img.jpg')}
                  style={[styles.logo, { width: width * 0.5, height: height * 0.2 }]}
                />
                <Text style={[styles.title, { fontSize: width * 0.08 }]}>{t('nilaya')}</Text>
                <Text style={[styles.welcomeText, { fontSize: width * 0.045 }]}>{t('welcomeMessage')}</Text>
              </View>
            )}

            {props.loading ? (
              <View style={styles.loading}>
                <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
              </View>
            ) : (
            <>
              <View style={styles.errormsg}>
                <CustomSnackbar
                  visible={props.snackbarVisible}
                  message={props.snackbarMessage}
                  onClose={props.closeSnackbar}
                  variant={props.snackbarType}
                  showSnackbar={props.showSnackbar}
                  duration={props.duration}
                  setDuration={props.setDuration}
                />
              </View>
              <View style={styles.overlayContainer}>
                
                {/* <UserBasedLoginForm
                  handleLogin={props.handleLogin}
                  username={props.username}
                  setUsername={props.setUsername}
                  password={props.password}
                  setPassword={props.setPassword}
                  captcha={props.captcha}
                  captchaInput={props.captchaInput}
                  setCaptchaInput={props.setCaptchaInput}
                  handleRefreshCaptcha={props.handleRefreshCaptcha}
                  usernameError={props.usernameError}
                  setUsernameError={props.setUsernameError}
                  passwordError={props.passwordError}
                  setPasswordError={props.setPasswordError}
                  capchaError={props.capchaError}
                  setCapchaError={props.setCapchaError}
                  passwordVisible={props.passwordVisible}
                  setPasswordVisible={props.setPasswordVisible}
                /> */}
                <OtpBasedLoginForm
                  phoneNumber={props.phoneNumber}
                  setPhoneNumber={props.setPhoneNumber}
                  phoneNumberError={props.phoneNumberError}
                  otp={props.otp}
                  setOtp={props.setOtp}
                  otpSent={props.otpSent}
                  isOtpInputEnabled={props.isOtpInputEnabled}
                  countdown={props.countdown}
                  resendOTP={props.resendOTP}
                  handleSendOtp={props.handleSendOtp}
                  handleLogin={props.handleLogin}
                  handleEditMobile={props.handleEditMobile}
                  handleResendOtp={props.handleResendOtp}
                  singleSendClick={props.singleSendClick}
                  singleReSendClick={props.singleReSendClick}
                />
              </View>
            </>
            )}
          </View>
        </KeyboardAwareScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default DepartmentUserLoginPresentation;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleButton: {
    position: 'absolute',
    right: -30,
    backgroundColor: '#285b90',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 25,
    zIndex: 10,
  },
  toggleButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  logo: {
    top: 50,
    resizeMode: 'contain',
    borderRadius: 30,
    marginBottom: 25,
  },
  title: {
    top: 30,
    fontWeight: 'bold',
    color: '#285b90',
    textAlign: 'center',
    marginBottom: 25,
    flexWrap: 'wrap',
  },
  welcomeText: {
    top: 25,
    color: '#285b90',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
  errormsg: {
    position: 'absolute',
    top: 200, 
    left: 10,
    right: 10,
    zIndex: 1000,
  },
  overlayContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'relative',
    zIndex: 1,
    marginTop: 50,
  },
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});
