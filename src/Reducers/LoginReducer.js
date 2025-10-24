const loginState = {
  //initial values for login
  loginModel: [],
  isLogingIn: false,
  isLoginSuccess: false,
  loginError: '',
  
  // initial values for login with mobile number
  MobileNumberloginModel: [],
  isMobileNumberLogingIn: false,
  isMobileNumberLoginSuccess: false,
  MobileNumberloginError: '',

  // initial values for login with mobile number with otp verify
  VerifyMobileNumberloginModel: [],
  isVerifyMobileNumberLogingIn: false,
  isVerifyMobileNumberLoginSuccess: false,
  VerifyMobileNumberloginError: '',

  // sendOtpInVendorLogin
  sendOtpInVendorLoginModel: [],
  isSendOtpInVendorLoginIn: false,
  isSendOtpInVendorLoginSuccess: false,
  sendOtpInVendorLoginError: '',

}


// user login reducer included in store
export const login = function (state = loginState, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return Object.assign({}, state, { isLogingIn: true, isLoginSuccess: false })
    case 'LOGIN_SUCCESS':
      return Object.assign({}, state, { loginModel: action.payload, isLogingIn: false, isLoginSuccess: true })
    case 'LOGIN_FAILURE':
      return Object.assign({}, state, { loginError: action.payload, isLogingIn: false, isLoginSuccess: false })
    case 'SET_IS_LOGIN_SUCCESS':
      return Object.assign({}, state, { isLoginSuccess: false })
    case 'SET_LOGIN_ERROR':
      return Object.assign({}, state, { loginError: '' })

    case 'MOBILE_NUMBER_LOGIN_START':
      return Object.assign({}, state, { isMobileNumberLogingIn: true, isMobileNumberLoginSuccess: false })
    case 'MOBILE_NUMBER_LOGIN_SUCCESS':
      return Object.assign({}, state, { MobileNumberloginModel: action.payload, isMobileNumberLogingIn: false, isMobileNumberLoginSuccess: true })
    case 'MOBILE_NUMBER_LOGIN_FAILURE':
      return Object.assign({}, state, { MobileNumberloginError: action.payload, isMobileNumberLogingIn: false, isMobileNumberLoginSuccess: false })
    case 'SET_IS_MOBILE_NUMBER_LOGIN_SUCCESS':
      return Object.assign({}, state, { isMobileNumberLoginSuccess: false })
    case 'SET_MOBILE_NUMBER_LOGIN_ERROR':
      return Object.assign({}, state, { MobileNumberloginError: '' })

    case 'MOBILE_NUMBER_VRIFY_LOGIN_START':
      return Object.assign({}, state, { isVerifyMobileNumberLogingIn: true, isVerifyMobileNumberLoginSuccess: false })
    case 'MOBILE_NUMBER_VRIFY_LOGIN_SUCCESS':
      return Object.assign({}, state, { VerifyMobileNumberloginModel: action.payload, isVerifyMobileNumberLogingIn: false, isVerifyMobileNumberLoginSuccess: true })
    case 'MOBILE_NUMBER_VRIFY_LOGIN_FAILURE':
      return Object.assign({}, state, { VerifyMobileNumberloginError: action.payload, isVerifyMobileNumberLogingIn: false, isVerifyMobileNumberLoginSuccess: false })
    case 'SET_IS_MOBILE_NUMBER_VRIFY_LOGIN_SUCCESS':
      return Object.assign({}, state, { isVerifyMobileNumberLoginSuccess: false })
    case 'SET_MOBILE_NUMBER_VRIFY_LOGIN_ERROR':
      return Object.assign({}, state, { VerifyMobileNumberloginError: '' })
    
    //send otp in vendor login
    case 'SEND_OTP_IN_VENDOR_LOGIN_START':
      return Object.assign({}, state, { isSendOtpInVendorLoginIn: true, isSendOtpInVendorLoginSuccess: false, })
    case 'SEND_OTP_IN_VENDOR_LOGIN_SUCCESS':
      return Object.assign({}, state, { sendOtpInVendorLoginModel: action.payload, isSendOtpInVendorLoginIn: false, isSendOtpInVendorLoginSuccess: true })
    case 'SEND_OTP_IN_VENDOR_LOGIN_FAILURE':
      return Object.assign({}, state, { sendOtpInVendorLoginError: action.payload, isSendOtpInVendorLoginIn: false, isSendOtpInVendorLoginSuccess: false })
    case 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_SUCCESS':
      return Object.assign({}, state, { isSendOtpInVendorLoginSuccess: false })
    case 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_FAILURE':
      return Object.assign({}, state, { sendOtpInVendorLoginError: '' })

    default:
      return state;
  }

}