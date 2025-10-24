import React, { useRef, useEffect } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

const OtpInput = ({ otp, setOtp }) => {
  const otpLength = 4;
  const otpRefs = useRef([]);

  useEffect(() => {
    if (otp === '') {
      setTimeout(() => {
        otpRefs.current[0]?.focus();
      }, 100);
    }
  }, [otp]);

  const handleChange = (index, value) => {
    const newOtp = otp.split('');
    newOtp[index] = value;
    setOtp(newOtp.join(''));

    if (value && index < otpLength - 1) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index, e) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.otpContainer}>
      {[...Array(otpLength)].map((_, index) => (
        <TextInput
          key={index}
          ref={(ref) => (otpRefs.current[index] = ref)}
          style={styles.otpInput}
          value={otp[index] || ''}
          onChangeText={(value) => handleChange(index, value)}
          onKeyPress={(e) => handleKeyPress(index, e)}
          keyboardType="numeric"
          maxLength={1}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 10,
    marginVertical: 10,
    marginBottom: 20,
  },
  otpInput: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#353637',
    textAlign: 'center',
    fontSize: 18,
    color: '#000',
    borderRadius: 5,
  },
});

export default OtpInput;
