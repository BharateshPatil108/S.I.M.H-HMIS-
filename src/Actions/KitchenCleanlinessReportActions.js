import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// export const getKitchenCleanlinessDetails = (feilds) => {
//     return (dispatch, getState) => {

//         dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_START' })
//         console.log(APIs + "/MessMobile/KitchenCleanlinessReportSelectedDate"+ feilds)
//         axiosInstance.get(APIs + '/MessMobile/KitchenCleanlinessReportSelectedDate',{params:feilds})
//                 .then(function (response) {
//                     // console.log(response, feilds)
//                     dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_SUCCESS', payload: response.data })
//                     console.log("GetDisplayKitchenCleanlinessReport :- ", response.data);
//                 }).catch(function (error) {
//                         dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_FAILURE', payload: error })
//                         // console.log("GetDisplayKitchenCleanlinessReport Error:- ", error);
//             })
//     }
// }

export const getKitchenCleanlinessDetails = (fields) => {
    return async (dispatch, getState) => {
        dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_START' });
        // console.log(APIs + "/MessMobile/KitchenCleanlinessReportSelectedDate", fields);

        try {
            const response = await axiosInstance(`/MessMobile/KitchenCleanlinessReportSelectedDate?date=${fields.date}&hostel_id=${fields.hostel_id}`, 'GET');
            dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_SUCCESS', payload: response });
            // console.log("GetDisplayKitchenCleanlinessReport :- ", response);
        } catch (error) {
            dispatch({ type: 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_FAILURE', payload: error });
        }
    };
};
 
export const setMessManagementKitchenCleanlinessDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_SUCCESS' })
 
    }
}
 
export const setMessManagementKitchenCleanlinessDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_FAILURE' })
    }
}

// export const getKichenCleanlinessReportListByOfficerss = (feilds) => {
//     return (dispatch, getState) => {
//         dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_START' })
//         console.log("officer", feilds)
//             axiosInstance.get(APIs + '/KitchenCleanliness/GetKitchenCleanlinessReportList_AllOfficer', { params: feilds }).then(function (response) {
//             console.log("officer", feilds)

//             dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_SUCCESS', payload: response.data })
//             console.log("officerrrrrrrrrrr", response.data)
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_FAILURE', payload: error })
//             })
//     }
// }

export const getKichenCleanlinessReportListByOfficerss = (fields) => {
    return async (dispatch, getState) => {
        dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_START' });
        // console.log("officer", fields);

        try {
            const response = await axiosInstance(`/KitchenCleanliness/GetKitchenCleanlinessReportList_AllOfficer`, 'GET', fields);
            dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_SUCCESS', payload: response });
            // console.log("officerrrrrrrrrrr", response);
        } catch (error) {
            dispatch({ type: 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_FAILURE', payload: error });
        }
    };
};

export const setKichenCleanlinessReportListByOfficerSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_SUCCESS' })

    }
}

export const setKichenCleanlinessReportListByOfficerError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_FAILURE' })
    }
}

// //Kitchen cleanliness photo upload
// export const kitchenCleanlinessUploadPhotos = (feilds) => async (dispatch) => {
//     try {
//         dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_START' })

//         console.log("Full URL:", axiosInstance.defaults.baseURL + "/MessMobile/SaveKitchenCleanlinessReport",feilds);

//         const response = await axiosInstance.post(APIs + '/MessMobile/SaveKitchenCleanlinessReport', feilds,
//             {
//                 headers: {
//                     'Content-Type': 'multipart/form-data',
//                 }
//             });

//             dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_SUCCESS', payload: response.data })

//             console.log("KITCHENCLEANLINESS menuPhotos", response.data)
//             return response.data;
//         } catch (error) {
//             dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FAILURE', payload: error })
//             console.log("❌ Kitchen Clenliness API error", error.message);//.config.env.FormData
//   }
// }

// Kitchen cleanliness photo upload
export const kitchenCleanlinessUploadPhotos = (formData) => async (dispatch) => {
    try {
        dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_START' });

        // console.log("Full URL:", APIs + "/MessMobile/SaveKitchenCleanlinessReport", formData);

        const response = await axiosInstance(`/MessMobile/SaveKitchenCleanlinessReport`, 'POST', formData, true);
        dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_SUCCESS', payload: response });

        // console.log("KITCHENCLEANLINESS menuPhotos", response);
        return response;
    } catch (error) {
        dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FAILURE', payload: error });
        // console.log("❌ Kitchen Clenliness API error", error.message);
    }
};

export const setkitchenCleanlinessUploadPhotosSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_SUCCESS' })

    }
}

export const setkitchenCleanlinessUploadPhotosError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FAILURE' })
    }
}

// //kitchen cleanliness upload photo for each questions 
// export const kitchenCleanlinessUploadPhotosForEachQuestions = (feilds) => {
//     return (dispatch, getState) => {
//         console.log("kitchen Cleanliness Upload Photos For Each Questions fields", feilds)
//         dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_START' })
//         // console.log("kitchen Cleanliness", APIs + `/MessMobile/ViewToAddKitchenCleanlinessReport?hostel_id=${feilds.hostel_id}&date=${feilds.date}&kcm_id=${feilds.kcm_id}`)
//         axiosInstance.get(APIs + `/MessMobile/ViewToAddKitchenCleanlinessReport?hostel_id=${feilds.hostel_id}&date=${feilds.date}&kcm_id=${feilds.kcm_id}`)
//         .then(function (response) {
//             dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_SUCCESS', payload: response.data })
//             console.log("KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS menuPhotos", response.data)
//         }).catch(function (error) {
//                 dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_FAILURE', payload: error })
//                 console.log("KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS payload: error", error);
//             })
//     }
// }

// Kitchen cleanliness upload photo for each question
export const kitchenCleanlinessUploadPhotosForEachQuestions = (fields) => {
    return async (dispatch, getState) => {
        // console.log("kitchen Cleanliness Upload Photos For Each Questions fields", fields);
        dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_START' });

        try {
            const response = await axiosInstance(`/MessMobile/ViewToAddKitchenCleanlinessReport?hostel_id=${fields.hostel_id}&date=${fields.date}&kcm_id=${fields.kcm_id}`, 'GET');
            dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_SUCCESS', payload: response });
            // console.log("KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS menuPhotos", response);
        } catch (error) {
            dispatch({ type: 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_FAILURE', payload: error });
            // console.log("KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS payload: error", error);
        }
    };
};

export const setkitchenCleanlinessUploadPhotosForEachQuesSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_SUCCESS' })
    }
}

export const setkitchenCleanlinessUploadPhotosForEachQuesError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_FAILURE' })
    }
}

