// import axios from 'axios'
// import { APIs } from '../constants/API_Constraints';

// //login
// export const userLogin = (fields) => {
//     console.log(fields)
//     return (dispatch) => {
//         dispatch({ type: 'LOGIN_START' })
//         axios.post(APIs + '/Login/Login', fields)
//             .then(function (response) {
//                 dispatch({ type: 'LOGIN_SUCCESS', payload: response.data })
//             }).catch(function (error) {
//                 dispatch({ type: 'LOGIN_FAILURE', payload: error })
//                 console.log("LogIn Error :- ",error);
//             })
//     }
// }


// // set isloginSuccess to initial state
// export const setLoginSuccess = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_IS_LOGIN_SUCCESS' })
//     }
// }

// // set loginError to initial state
// export const setLoginError = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_LOGIN_ERROR' })
//     }
// }

// export const sendOtpInVendorLogin = (fields) => {
//     return (dispatch) => {
//         dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_START' })
//         axios.get(APIs + '/Login/GenerateOtp_VendorLogin', { params: fields })
//             .then(function (response) {
//                 dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_SUCCESS', payload: response.data })
//             }).catch(function (error) {
//                 dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_FAILURE', payload: error })
//             })
//     }
// }

// // set isloginSuccess to initial state
// export const setsendOtpInVendorLoginSuccess = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_SUCCESS' })
//     }
// }

// // set loginError to initial state
// export const setsendOtpInVendorLoginError = () => {
//     return (dispatch) => {
//         dispatch({ type: 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_FAILURE' })
//     }
// }


import RNFetchBlob from 'rn-fetch-blob';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APIs } from '../constants/API_Constraints';

// Login API
export const userLogin = (fields) => {
    // console.log(fields);
    return async (dispatch) => {
        dispatch({ type: 'LOGIN_START' });

        try {
            const response = await RNFetchBlob.config({
                trusty: true, // ✅ Ignore SSL certificate errors
            }).fetch('POST', `${APIs}/Login/Login`, {
                'Content-Type': 'application/json',
            }, JSON.stringify(fields));
        
            // 🔹 Log the raw response before parsing
            const rawResponse = await response.text();
            // console.log("📢 Raw API Response:", rawResponse.substring(0, 200)); // Print first 200 chars
        
            // 🔹 Check if response is JSON
            try {
                const data = JSON.parse(rawResponse);
            
                if (data.token) {
                    await AsyncStorage.setItem('userToken', data.token);
                } else {
                    // console.log("🚨 No valid token received, skipping storage.");
                }
            
                dispatch({ type: 'LOGIN_SUCCESS', payload: data });
                // console.log('✅ Login Successful:', data);
            } catch (parseError) {
                // console.log("🚨 JSON Parse Error:", parseError);
                dispatch({ type: 'LOGIN_FAILURE', payload: "Invalid JSON Response" });
            }            
        } catch (error) {
            // console.log('🚨 API Fetch Error:', error);
            dispatch({ type: 'LOGIN_FAILURE', payload: error.message || "Unknown error" });
        } 
    };
};

// Reset Login Success State
export const setLoginSuccess = () => (dispatch) => {
    dispatch({ type: 'SET_IS_LOGIN_SUCCESS' });
};

// Reset Login Error State
export const setLoginError = () => (dispatch) => {
    dispatch({ type: 'SET_LOGIN_ERROR' });
};

export const userSendOtpLogin = (fields) => {
    console.log(fields);
    return async (dispatch) => {
        dispatch({ type: 'MOBILE_NUMBER_LOGIN_START' });

        try {
            const encodedMobile = encodeURIComponent(fields.mobile_number);

            const response = await RNFetchBlob.config({
                trusty: true, // ✅ Ignore SSL certificate errors
            }).fetch('GET', `${APIs}/Login/GenerateOTPMobileUser?mobile_number=${encodedMobile}`, {
                'Content-Type': 'application/json',
            });
        
            // 🔹 Log the raw response before parsing
            const rawResponse = await response.text();
            // console.log("📢 Raw API Response:", rawResponse.substring(0, 200)); // Print first 200 chars
        
            if (!rawResponse || rawResponse.trim() === "") {
                console.log("🚨 Empty response from API");
                dispatch({ type: 'MOBILE_NUMBER_LOGIN_FAILURE', payload: "Empty response from server" });
                return;
            }

            let data;
             try {
    data = JSON.parse(rawResponse);
  } catch (jsonErr) {
    // console.log("🚨 JSON Parse Send OTP Error:", jsonErr, "Raw Response:", rawResponse);
    dispatch({ type: 'MOBILE_NUMBER_LOGIN_FAILURE', payload: "Invalid JSON Response" });
    return;
  }

  if (data.token) {
    await AsyncStorage.setItem('userToken', data.token);
  }
  dispatch({ type: 'MOBILE_NUMBER_LOGIN_SUCCESS', payload: data });
//   console.log('✅ Send OTP Successful:', data);           
        } catch (error) {
            // console.log('🚨 API Fetch Send OTP Error:', error);
            dispatch({ type: 'MOBILE_NUMBER_LOGIN_FAILURE', payload: error.message || "Unknown error" });
        } 
    };
};

// Reset Login Success State
export const setSendOtpLoginSuccess = () => (dispatch) => {
    dispatch({ type: 'SET_IS_MOBILE_NUMBER_LOGIN_SUCCESS' });
};

// Reset Login Error State
export const setSendOtpLoginError = () => (dispatch) => {
    dispatch({ type: 'SET_MOBILE_NUMBER_LOGIN_ERROR' });
};

// export const userVerifyOtpLogin = (fields) => {
//     console.log(fields);
//     return async (dispatch) => {
//         dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_START' });

//         try {
//             const response = await RNFetchBlob.config({
//                 trusty: true, // ✅ Ignore SSL certificate errors
//             }).fetch('GET', `${APIs}/Login/LoginMobileUser?number=${fields.number}&otp=${fields.otp}&user_type=${fields.user_type}`, {
//                 'Content-Type': 'application/json',
//             });
        
//             // 🔹 Log the raw response before parsing
//             const rawResponse = await response.text();
//             // console.log("📢 Raw Verify OTP API Response:", rawResponse.substring(0, 200)); // Print first 200 chars  
        
//             // 🔹 Check if response is JSON
//             try {
//                 const data = JSON.parse(rawResponse);
            
//                 if (data.token) {
//                     await AsyncStorage.setItem('userToken', data.token);
//                 } else {
//                     // console.log("🚨 No valid token received, skipping storage.");
//                 }
            
//                 dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_SUCCESS', payload: data });
//                 console.log('✅ Verify OTP Successful:', data);
//             } catch (parseError) {
//                 console.log("🚨 JSON Parse Verify OTP Error:", parseError);
//                 dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_FAILURE', payload: "Invalid JSON Response" });
//             }            
//         } catch (error) {
//             console.log('🚨 API Fetch Verify OTP Error:', error);
//             dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_FAILURE', payload: error.message || "Unknown error" });
//         } 
//     };
// };

export const userVerifyOtpLogin = (fields) => {
  console.log(fields);
  return async (dispatch) => {
    dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_START' });

    try {
      const number = encodeURIComponent(fields.number);
      const otp = encodeURIComponent(fields.otp);
      const userType = encodeURIComponent(fields.user_type);

      const url = `${APIs}/Login/LoginMobileUser?number=${number}&otp=${otp}&user_type=${userType}`;

      const response = await RNFetchBlob.config({ trusty: true }).fetch('GET', url, {
        'Content-Type': 'application/json',
      });

      const rawResponse = await response.text();
    //   console.log("📢 Raw Verify OTP API Response:", rawResponse);

      if (!rawResponse || !rawResponse.trim().startsWith('{')) {
        // console.log("🚨 Non-JSON or empty response from server");
        dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_FAILURE', payload: "Invalid server response" });
        return;
      }

      const data = JSON.parse(rawResponse);
      if (data.token) {
        await AsyncStorage.setItem('userToken', data.token);
      }
      dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_SUCCESS', payload: data });
    //   console.log('✅ Verify OTP Successful:', data);
    } catch (error) {
    //   console.log('🚨 API Fetch Verify OTP Error:', error);
      dispatch({ type: 'MOBILE_NUMBER_VRIFY_LOGIN_FAILURE', payload: error.message || "Unknown error" });
    }
  };
};


// Reset Login Success State
export const setVerifyOtpLoginSuccess = () => (dispatch) => {
    dispatch({ type: 'SET_IS_MOBILE_NUMBER_VRIFY_LOGIN_SUCCESS' });
};

// Reset Login Error State
export const setVerifyOtpLoginError = () => (dispatch) => {
    dispatch({ type: 'SET_MOBILE_NUMBER_VRIFY_LOGIN_ERROR' });
};

// Send OTP API
export const sendOtpInVendorLogin = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_START' });

        try {
            const response = await RNFetchBlob.config({
                trusty: true,  // ✅ Ignore SSL certificate errors
            }).fetch('GET', `${APIs}/Login/GenerateOtp_VendorLogin`, {
                'Content-Type': 'application/json',
            });

            const data = await response.json();
            dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_SUCCESS', payload: data });

            // console.log('OTP Sent Successfully:', data);
        } catch (error) {
            dispatch({ type: 'SEND_OTP_IN_VENDOR_LOGIN_FAILURE', payload: error });
            // console.log('OTP Sending Error:', error);
        }
    };
};

// Reset OTP Success State
export const setsendOtpInVendorLoginSuccess = () => (dispatch) => {
    dispatch({ type: 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_SUCCESS' });
};

// Reset OTP Error State
export const setsendOtpInVendorLoginError = () => (dispatch) => {
    dispatch({ type: 'SET_IS_SEND_OTP_IN_VENDOR_LOGIN_FAILURE' });
};
