import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// export const getBasicDetails = (feilds) => {
//     return (dispatch) => {
 
//         dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_START' })
//         console.log(APIs + '/MessMobile/MealUploadDataSelectedDate?hostel_id='+feilds.hostel_id+'&date='+feilds.date);
//         axiosInstance.get(APIs + '/MessMobile/MealUploadDataSelectedDate?hostel_id='+feilds.hostel_id+'&date='+feilds.date).then(function (response) {

//             dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_SUCCESS', payload: response.data })

//             console.log("Daily_Meal_Details",response.data);
 
//         })
//             .catch(function (error) {
 
//                 dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_FAILURE', payload: error })
//                 console.log("Daily_Meal_Details",error);
//             })
//     }
// }

export const getBasicDetails = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_START' });

        const url = `/MessMobile/MealUploadDataSelectedDate?hostel_id=${fields.hostel_id}&date=${fields.date}&user_type=${fields.user_type}`;
        // console.log(APIs + url);

        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_SUCCESS', payload: response });

            // console.log("Daily_Meal_Details", response);
        } catch (error) {
            dispatch({ type: 'MESSMANAGEMENT_HOSTEL_DETAILS_FAILURE', payload: error });
            // console.log("Daily_Meal_Details", error);
        }
    };
};
 
export const setMessManagementHostelDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_HOSTEL_DETAILS_SUCCESS' })
 
    }
}
 
export const setMessManagementHostelDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_HOSTEL_DETAILS_FAILURE' })
    }
}

// export const uploadPhotos = (formData) => async (dispatch) => {
//   try {
//     dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_START" });
    
//     console.log("Full URL:", axiosInstance.defaults.baseURL + "/MessManagement/UploadMenuChartsPhotos",formData);
    
//     const response = await axiosInstance.post(APIs + "/MessManagement/UploadMenuChartsPhotos", formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//     });

//     dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_SUCCESS", payload: response.data });

//     console.log("API Response:", response.data);
//     return response.data;
//   } catch (error) {
//     console.log("❌ Daily Meal Details API Error:", error.message);
//     dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_FAILURE", payload: error });
//   }
// };


// Upload Daily Meal Photos
export const uploadPhotos = (formData) => async (dispatch) => {
    try {
        dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_START" });

        const url = "/MessManagement/UploadMenuChartsPhotos";
        // console.log("Full URL:", APIs + url, formData);

        const response = await axiosInstance(url, 'POST', formData, true);
        dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_SUCCESS", payload: response });

        // console.log("API Response:", response);
        return response;
    } catch (error) {
        // console.log("❌ Daily Meal Details API Error:", error.message);
        dispatch({ type: "MESSMANAGEMENT_UPLOADPHOTOS_FAILURE", payload: error });
    }
};

export const setUploadPhotosSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_UPLOADPHOTOS_SUCCESS' })

    }
}

export const setUploadPhotosError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_UPLOADPHOTOS_FAILURE' })
    }
}


// //GET UPLOADED PHOTO
// export const getUploadedPhoto = (fields) => {
//     return (dispatch, getState) => {
//         dispatch({ type: 'GET_UPLOADED_PHOTO_START', fields })
//         console.log(APIs + '/MessMobile/ViewUploadedMealDetails?tfpp_id=' + fields.tfpp_id);
//         axiosInstance.get(APIs + '/MessMobile/ViewUploadedMealDetails?tfpp_id=' + fields.tfpp_id).then(function (response) {
//             dispatch({ type: 'GET_UPLOADED_PHOTO_SUCCESS', payload: response.data })
//             // console.log("getUploadedPhoto", response.data)
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'GET_UPLOADED_PHOTO_FAILURE', payload: error })
//                 console.log("GET_UPLOADED_PHOTO_FAILURE :- ",error);
//             })
//     }
// }

// Get Uploaded Photo
export const getUploadedPhoto = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'GET_UPLOADED_PHOTO_START', fields });

        const url = `/MessMobile/ViewUploadedMealDetails?tfpp_id=${fields.tfpp_id}`;
        // console.log(APIs + url);

        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'GET_UPLOADED_PHOTO_SUCCESS', payload: response });

            // console.log("getUploadedPhoto", response);
        } catch (error) {
            dispatch({ type: 'GET_UPLOADED_PHOTO_FAILURE', payload: error });
            // console.log("GET_UPLOADED_PHOTO_FAILURE :- ", error);
        }
    };
};

export const setGetUploadedPhotoSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOADED_PHOTO_SUCCESS' })
    }
}
// 
export const setGetUploadedPhotoError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOADED_PHOTO_FAILURE' })
    }
}


export const sendOtpToWarden = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'SEND_OTP_TO_WARDEN_START' });

        const url = `/MessMobile/SendOtpToVerifyCook?number=${fields.number}&meal_type_id=${fields.meal_type_id}&hostel_id=${fields.hostel_id}`;
        // console.log(APIs + url);

        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'SEND_OTP_TO_WARDEN_SUCCESS', payload: response });

            console.log("Send otp response:-", response);
        } catch (error) {
            dispatch({ type: 'SEND_OTP_TO_WARDEN_FAILURE', payload: error });
            // console.log("Daily_Meal_Details", error);
        }
    };
};
 
export const setSendOtpToWardenSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_SEND_OTP_TO_WARDEN_SUCCESS' })
 
    }
}
 
export const setSendOtpToWardenError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_SEND_OTP_TO_WARDEN_FAILURE' })
    }
}


export const verifyOtpToWarden = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'VERIFY_OTP_TO_WARDEN_START' });

        const url = `/MessMobile/VerifyCookUploadOTP?number=${fields.number}&otp=${fields.otp}`;
        // console.log(APIs + url);

        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'VERIFY_OTP_TO_WARDEN_SUCCESS', payload: response });

            console.log("Verify otp response:-", response);
        } catch (error) {
            dispatch({ type: 'VERIFY_OTP_TO_WARDEN_FAILURE', payload: error });
            // console.log("Daily_Meal_Details", error);
        }
    };
};
 
export const setVerifyOtpToWardenSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_VERIFY_OTP_TO_WARDEN_SUCCESS' })
 
    }
}
 
export const setVerifyOtpToWardenError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_VERIFY_OTP_TO_WARDEN_FAILURE' })
    }
}