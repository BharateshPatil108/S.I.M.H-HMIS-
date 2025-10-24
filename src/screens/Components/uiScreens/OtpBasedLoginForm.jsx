import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { TextInput, Card } from 'react-native-paper';
import OtpInput from '../uiScreens/OtpInput';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useTranslation } from 'react-i18next';

const { width, height } = Dimensions.get('window');

const OtpBasedLoginForm = (props) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          {!props.otpSent &&
          <>
          <TextInput style={styles.input}
            label={t('mob_no')}
            mode="outlined"
            maxLength={10}
            keyboardType='numeric'
            autoCorrect={false}
            value={props.phoneNumber}
            onChangeText={props.setPhoneNumber}
            autoCapitalize='none'
          />
          {props.phoneNumberError ? <Text style={styles.errorText}>{props.phoneNumberError}</Text> : null}
          </>
          }

          {props.otpSent ? (
              <>
                <OtpInput otp={props.otp} setOtp={props.setOtp} />
                      
                <TouchableOpacity
                  style={[
                    styles.sendOtpButton,
                    props.otp?.length === 4 ? {} : { opacity: 0.5 }
                  ]}
                  onPress={props.handleLogin}
                  disabled={props.otp?.length !== 4}
                >
                  <Text style={styles.buttonText}>{t('verify_otp')}</Text>
                </TouchableOpacity>
              </>
          ) : null}

          {props.otpSent && props.countdown > 0 ? (
            <Text style={{color: '#000', alignSelf: 'center', marginTop: 15}}>{t('resend_otp')} in {props.countdown} seconds.</Text>
          ) :
            props.resendOTP && props.otpSent ?
            <View style={styles.linkRow}>
              <View style={{flex: 1}}>
              <TouchableOpacity
                style={props.singleReSendClick && { opacity: 0.5 }}
                onPress={props.handleResendOtp}
                disabled={props.singleReSendClick}>
                <Text style={styles.linkText}>{t('resend_otp')}</Text>
              </TouchableOpacity>
              </View>
              <View style={{flex: 1}}>
              <TouchableOpacity onPress={props.handleEditMobile}>
                  <Text style={styles.linkText}>{t('edt_mob_no')}</Text>
              </TouchableOpacity>
              </View>
            </View>
              :
              <TouchableOpacity
                style={[styles.sendOtpButton, props.singleSendClick && { opacity: 0.5 }]}
                onPress={props.handleSendOtp}
                disabled={props.singleSendClick}>
                <Text style={styles.buttonText}>{t('send_otp')}</Text>
              </TouchableOpacity>
          }

          {/* <View style={styles.captchaContainer}>
            <Text style={styles.captchaLabel}>{props.captcha}</Text>

            <TouchableOpacity onPress={props.handleRefreshCaptcha}>
                <Icon name="refresh" style = {styles.refreshIcon} size={20} color="blue" />
              </TouchableOpacity>

            <TouchableOpacity onPress={props.handleRefreshCaptcha}>
              <Text style={styles.refreshText}>Refresh</Text>
            </TouchableOpacity>
          </View>
          <TextInput
            mode="outlined"
            style={styles.input}
            value={props.captchaInput}
            onChangeText={props.setCaptchaInput}
            autoCapitalize="none"
            placeholder='Captcha'
          />
          {props.captchaError ? <Text style={styles.errorText}>{props.captchaError}</Text> : null}
          <TouchableOpacity
            style={styles.button}
            onPress={props.handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity> */}
        </Card.Content>
      </Card>
    </View>
  )
}

export default OtpBasedLoginForm;

const styles = StyleSheet.create({
  container: {
    width: width * 0.9, 
  },
  label: {
    fontSize: width * 0.04,
    marginVertical: 8,
  },
  icon: {
    width: width * 0.06,
    height: width * 0.06,
    marginLeft: 8,
  },
  input: {
    height: 40,
    marginBottom: height * 0.02,
    paddingHorizontal: 8,
    lineHeight: 25,
  },
  header: {
    fontSize: width * 0.05,
    fontWeight: "bold"
  },
  captchaContainer: {
    flexDirection: 'row',
    paddingStart: 15,
    paddingEnd: 15,
    alignItems: 'center',
    marginVertical: height * 0.01,
    alignSelf: 'center',
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#000',
    backgroundColor: '#f2f2f2',
    marginBottom: 15,
  },
  refreshIcon: {
    marginLeft: 25,
  },
  refreshText: {
    marginLeft: 5,
    fontSize: 16,
    fontWeight: '500',
    color: 'blue',
  },
  captchaLabel: {
    fontSize: width * 0.04,
    marginVertical: height * 0.01,
    fontWeight: 'bold',
    alignSelf: 'center',
    color: '#000',
  },
  errorText: {
    color: 'red',
    marginBottom: height * 0.02,
    lineHeight: 20,
  },
  card: {
    padding: width * 0.05,
    borderRadius: 16,
    elevation: 15,
    backgroundColor: '#E3EFFD'
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#ccc',
    marginBottom: height * 0.02,
  },
  passwordInput: {
    flex: 1,
    height: 40,
  },
  button: {
    height: 40,
    marginHorizontal: width * 0.1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#285b90',
  },
  sendOtpButton: {
    height: 40,
    marginHorizontal: 55,
    marginBottom: 5,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#285b90',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  linkRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 15,
  paddingHorizontal: 10,
  flexWrap: 'wrap',
},
linkText: {
  color: '#285b90',
  // fontSize: width * 0.04,
  fontWeight: 'bold',
  textDecorationLine: 'underline',
  flexShrink: 1,
},
countdownText: {
  color: '#555',
  fontSize: width * 0.04,
},
});
