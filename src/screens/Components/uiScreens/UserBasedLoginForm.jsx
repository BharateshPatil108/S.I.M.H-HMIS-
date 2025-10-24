import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { TextInput, Card } from 'react-native-paper';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTranslation } from 'react-i18next';

const { width, height } = Dimensions.get('window');

const UserBasedLoginForm = (props) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <TextInput
            label={t('username')}
            mode="outlined"
            style={styles.input}
            value={props.username}
            onChangeText={props.setUsername}
            autoCapitalize="none"
          />
          {props.usernameError ? (
            <Text style={styles.errorText}>{props.usernameError}</Text>
          ) : null}

          <View style={styles.passwordContainer}>
            <TextInput
              label={t('password')}
              mode="outlined"
              value={props.password}
              onChangeText={props.setPassword}
              secureTextEntry={!props.passwordVisible}
              style={styles.passwordInput}
              placeholderTextColor="#aaa"
            />
            <TouchableOpacity onPress={() => props.setPasswordVisible(!props.passwordVisible)} style={styles.eyeIconContainer}>
              <MaterialCommunityIcons
                name={props.passwordVisible ? 'eye-off' : 'eye'}
                size={24}
                color="#aaa"
              />
            </TouchableOpacity>
          </View>
          
          {props.passwordError ? (
            <Text style={styles.errorText}>{props.passwordError}</Text>
          ) : null}

          <View style={styles.captchaContainer}>
            <Text style={styles.captchaLabel}>{props.captcha}</Text>
            <TouchableOpacity onPress={props.handleRefreshCaptcha}>
              <Icon name="refresh" style={styles.refreshIcon} size={20} color="blue" />
            </TouchableOpacity>
            <TouchableOpacity onPress={props.handleRefreshCaptcha}>
              <Text style={styles.refreshText}>{t('refresh')}</Text>
            </TouchableOpacity>
          </View>

          <TextInput
            mode="outlined"
            style={styles.input}
            value={props.captchaInput}
            onChangeText={props.setCaptchaInput}
            autoCapitalize="none"
            placeholder={t('captcha')}
          />
          {props.capchaError ? (
            <Text style={styles.errorText}>{props.capchaError}</Text>
          ) : null}
          <TouchableOpacity style={styles.button} onPress={props.handleLogin}>
            <Text style={styles.buttonText}>{t('login')}</Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    </View>
  );
};

export default UserBasedLoginForm;

const styles = StyleSheet.create({
  container: {
    width: width * 0.9,
  },
  card: {
    padding: width * 0.02,
    borderRadius: 16,
    elevation: 50,
    bottom: 20,
    backgroundColor: '#DAF3FB',
  },
  input: {
    height: 40,
    marginBottom: height * 0.01,
    backgroundColor:'#d3e6ec'
  },
  passwordContainer: {
    position: 'relative',
    marginBottom: height * 0.01,
  },
  passwordInput: {
    height: 40,
    paddingRight: 40,
    backgroundColor:'#d3e6ec',
  },
  eyeIconContainer: {
    position: 'absolute',
    right: 10,
    top: 14,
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
    backgroundColor:'#DFF3FB',
    marginBottom: 15,
  },
  refreshIcon: {
    marginLeft: 25,
  },
  refreshText: {
    marginLeft: 5,
    color: 'blue',
    fontSize: 16,
    fontWeight: '500',
  },
  captchaLabel: {
    fontSize: 14,
    marginVertical: height * 0.01,
    fontWeight: 'bold',
    alignSelf: 'center',
    color: '#000',
  },
  errorText: {
    color: 'red',
    marginBottom: height * 0.02,
  },
  button: {
    height: 40,
    marginHorizontal: width * 0.1,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#285b90',
    marginTop:'5%'
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    paddingBottom:'1%'
  },
});
