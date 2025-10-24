// import RNFetchBlob from 'rn-fetch-blob';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { APIs } from '../../constants/API_Constraints';

// const axiosInstance = async (url, method = 'GET', data = null) => {
//   try {
//     const token = await AsyncStorage.getItem('userToken');

//     console.log(`Making API Request: ${APIs + url}`); // ✅ Debugging request

//     const response = await RNFetchBlob.config({ trusty: true }).fetch(
//       method,
//       APIs + url,
//       {
//         'Content-Type': 'application/json',
//         ...(token && { Authorization: `Bearer ${token}` }), // ✅ Add token if available
//       },
//       data ? JSON.stringify(data) : undefined
//     );

//     const jsonResponse = await response.json(); // ✅ Proper JSON parsing
//     // console.log('API Response:', jsonResponse); // ✅ Debug log

//     return jsonResponse; // ✅ Return entire JSON response (not response.data)
//   } catch (error) {
//     console.log('axiosInstance API Error:', error.message || error);
//     throw error;
//   }
// };

// export default axiosInstance;


 
// import RNFetchBlob from 'rn-fetch-blob';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { APIs } from '../../constants/API_Constraints';

// const axiosInstance = async (url, method = 'GET', data = '', isFormData = false) => {
//   try {
//     const token = await AsyncStorage.getItem('userToken');
//     // console.log(`📢 API Request: ${method} ${APIs + url + data}`);

//     // 🔹 Set Headers
//     let headers = {
//       ...(token && { Authorization: `Bearer ${token}` }),
//     };

//     let body = null;

//     // 🔹 Handle FormData Requests
//     if (isFormData) {
//       headers['Content-Type'] = 'multipart/form-data';

//       const formDataArray = [];
//       if (data?._parts) {
//         data._parts.forEach(([key, value]) => {
//           if (value === null || value === undefined) {
//             // console.log(`🛑 Skipping ${key} as it is null`);
//             return; // Skip null image fields
//           }

//           if (typeof value === 'object' && value.uri) {

//             if (!RNFetchBlob.fs.exists(value.uri.replace('file://', ''))) {
//               // console.log(`🛑 File not found: ${value.uri}`);
//               return;
//             }
//             formDataArray.push({
//               name: key,
//               filename: value.name || `file_${Date.now()}`,
//               type: value.type || 'application/octet-stream',
//               data: RNFetchBlob.wrap(value.uri.replace('file://', '')),
//             });
//           } else {
//             formDataArray.push({ name: key, data: String(value) });
//           }
//         });
//       }

//       body = formDataArray?.length > 0 ? formDataArray : null; // Ensure valid FormData
//     } 
//     // 🔹 Handle JSON Requests
//     else if (data) {
//       headers['Content-Type'] = 'application/json';
//       body = JSON.stringify(data);
//     }

//     // 🔹 Make API Call
//     const response = await RNFetchBlob.config({ trusty: true }).fetch(
//       method,
//       APIs + url,
//       headers,
//       isFormData ? body : undefined
//     );

//     const rawResponse = await response.text();
//     // console.log('📝 Raw API Response:', rawResponse.substring(0, 500)); // Debugging

//     // 🔹 Try Parsing as JSON
//     try {
//       return JSON.parse(rawResponse);
//     } catch {
//       // console.log('⚠️ Response is not JSON. Returning raw text.');
//       return rawResponse; // Return raw text if parsing fails
//     }
//   } catch (error) {
//     // console.log('🚨 API Error:', error.message || error);
//     return { error: error.message || 'Unknown error' };
//   }
// };

// export default axiosInstance;

import RNFetchBlob from 'rn-fetch-blob';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APIs } from '../../constants/API_Constraints';
import { createTimeoutController } from '../Utils/apiTimeOut';

const axiosInstance = async (url, method = 'GET', data = '', isFormData = false, timeoutMs = 30000) => {
  const timeoutController = createTimeoutController();

  try {
    const token = await AsyncStorage.getItem('userToken');

    let headers = {
      ...(token && { Authorization: `Bearer ${token}` }),
    };

    let body = null;

    if (isFormData) {
      headers['Content-Type'] = 'multipart/form-data';
      const formDataArray = [];
      
      if (data?._parts) {
        data._parts.forEach(([key, value]) => {
          if (value === null || value === undefined) return;
          
          if (typeof value === 'object' && value.uri) {
            if (!RNFetchBlob.fs.exists(value.uri.replace('file://', ''))) {
              return;
            }
            formDataArray.push({
              name: key,
              filename: value.name || `file_${Date.now()}`,
              type: value.type || 'application/octet-stream',
              data: RNFetchBlob.wrap(value.uri.replace('file://', '')),
            });
          } else {
            formDataArray.push({ name: key, data: String(value) });
          }
        });
      }

      body = formDataArray?.length > 0 ? formDataArray : null;
    } else if (data) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(data);
    }

    // Create a promise that will be rejected on timeout
    const timeoutPromise = new Promise((_, reject) => {
      timeoutController.start(timeoutMs, () => {
        reject(new Error('REQUEST_TIMEOUT: Operation took too long'));
      });
    });

    // Create the actual API call promise
    const apiPromise = RNFetchBlob.config({
      trusty: true,
      timeout: timeoutMs // Still use RNFetchBlob's native timeout as backup
    }).fetch(
      method,
      APIs + url,
      headers,
      isFormData ? body : undefined
    ).then(async (response) => {
      timeoutController.clear();
      const rawResponse = await response.text();
      
      try {
        return JSON.parse(rawResponse);
      } catch {
        return rawResponse;
      }
    });

    // Race between API call and timeout
    const response = await Promise.race([apiPromise, timeoutPromise]);
    return response;

  } catch (error) {
    timeoutController.clear();
    
    if (error.message.includes('REQUEST_TIMEOUT')) {
      throw new Error('REQUEST_TIMEOUT: The request took too long to complete');
    }
    
    throw error;
  }
};

export default axiosInstance;
