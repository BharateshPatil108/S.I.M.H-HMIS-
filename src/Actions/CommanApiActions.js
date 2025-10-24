import axios from 'axios';
import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// // get Taluk Details By TalukId 
// export const getTalukDetails = (feilds) => {
//     return (dispatch) => {
//         // console.log(APIs +"/api/Common/Get_Taluka_Details_by_Taluka_id?Taluka_id="+feilds.Taluka_id)
 
//         dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_START' })
//         axiosInstance.get(APIs + '/api/Common/Get_Taluka_Details_by_Taluka_id?Taluka_id='+feilds.Taluka_id)
//             .then(function (response) {

//             dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_SUCCESS', payload: response.data })
//             // console.log("Taluk_Details",response.data);
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_FAILURE', payload: error })
//                 console.log("Taluk_Details",error);
//             })
//     }
// }

// get Taluk Details By TalukId 
export const getTalukDetails = (fields) => {
    return async (dispatch) => {
        // console.log(APIs + "/api/Common/Get_Taluka_Details_by_Taluka_id?Taluka_id=" + fields.Taluka_id);

        dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_START' });
        
        try {
            const response = await axiosInstance(`/api/Common/Get_Taluka_Details_by_Taluka_id?Taluka_id=${fields.Taluka_id}`);
            dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_SUCCESS', payload: response });
            // console.log("Taluk_Details", response);
        } catch (error) {
            dispatch({ type: 'MESSMANAGEMENT_TALUKDETAILS_FAILURE', payload: error });
            // console.log("Taluk_Details", error);
        }
    };
};

export const setgetTalukDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_TALUKDETAILS_SUCCESS' })

    }
}

export const setgetTalukDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_TALUKDETAILS_FAILURE' })
    }
}

// // get Matric DropDown Details  
// export const getMatricDropdownData = () => {
//     return (dispatch) => {
//         // console.log(APIs +"/api/Common/Get_Hostel_Type_Details")
 
//         dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_START' })
//         axiosInstance.get(APIs + '/api/Common/Get_Hostel_Type_Details')
//             .then(function (response) {

//             dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_SUCCESS', payload: response.data })
//             // console.log("MatricDropdown_Details",response.data);
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_FAILURE', payload: error })
//                 console.log("MatricDropdown_Details",error);
//             })
//     }
// }

// get Matric DropDown Details  
export const getMatricDropdownData = () => {
    return async (dispatch) => {
        // console.log(APIs + "/api/Common/Get_Hostel_Type_Details");

        dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_START' });

        try {
            const response = await axiosInstance("/api/Common/Get_Hostel_Type_Details");
            dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_SUCCESS', payload: response });
            // console.log("MatricDropdown_Details", response);
        } catch (error) {
            dispatch({ type: 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_FAILURE', payload: error });
            // console.log("MatricDropdown_Details", error);
        }
    };
};

export const setgetMatricDropdownDataSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_SUCCESS' })

    }
}

export const setgetMatricDropdownDataError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_FAILURE' })
    }
}

// // get hostel code
// export const getHostelCodeAndDetails = (fields) => {
//     return (dispatch, getState) => {
//         // console.log(APIs +"/Invoice/Get_HostelCode_and_Hostel_Details"+ fields)
//         dispatch({ type: 'GET_HOSTELCODE_DETAILS_START' })
//         axiosInstance.get(APIs + '/Invoice/Get_HostelCode_and_Hostel_Details', { params: fields }).then(function (response) {
//             dispatch({ type: 'GET_HOSTELCODE_DETAILS_START_SUCCESS', payload: response.data })
//             // console.log("HOSTELCODE_Details",response.data);
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'GET_HOSTELCODE_DETAILS_FAILURE', payload: error })
//             })
//     }
// }

// get hostel code
export const getHostelCodeAndDetails = (fields) => {
    return async (dispatch) => {
        // console.log(APIs + "/Invoice/Get_HostelCode_and_Hostel_Details", fields);

        dispatch({ type: 'GET_HOSTELCODE_DETAILS_START' });
        const url = `/Invoice/Get_HostelCode_and_Hostel_Details?TalukId=${fields.TalukId || 0}&metric=${fields.metric || 0}`;


        try {
            const response = await axiosInstance(url, 'GET');
            dispatch({ type: 'GET_HOSTELCODE_DETAILS_START_SUCCESS', payload: response });
            // console.log("HOSTELCODE_Details", response);
        } catch (error) {
            dispatch({ type: 'GET_HOSTELCODE_DETAILS_FAILURE', payload: error });
            // console.log("HOSTELCODE_Details_Error:", error);
        }
    };
};

export const setHostelCodeAndDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_HOSTELCODE_DETAILS_SUCCESS' })

    }
}

export const setHostelCodeAndDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_HOSTELCODE_DETAILS_FAILURE' })
    }
}

// //get Taluk Drop Down Details
// export const getTalukDropDownDetails = (fields) => {
//     return (dispatch, getState) => {
//         dispatch({ type: 'TALUK_DROPDOWN_DETAILS_START' })

//         axiosInstance.get(APIs + '/api/Common/Get_Taluk_Details?District_id=' + fields)
//         .then(function (response) {
//             dispatch({ type: 'TALUK_DROPDOWN_DETAILS_SUCCESS', payload: response.data })

//             // console.log("TALUK_DROPDOWN_DETAILS",response.data);
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'TALUK_DROPDOWN_DETAILS_FAILURE', payload: error })
//             })
//     }
// }

// get Taluk Drop Down Details
export const getTalukDropDownDetails = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'TALUK_DROPDOWN_DETAILS_START' });

        try {
            const response = await axiosInstance(`/api/Common/Get_Taluk_Details?District_id=${fields}`);
            dispatch({ type: 'TALUK_DROPDOWN_DETAILS_SUCCESS', payload: response });
            // console.log("TALUK_DROPDOWN_DETAILS", response);
        } catch (error) {
            dispatch({ type: 'TALUK_DROPDOWN_DETAILS_FAILURE', payload: error });
            // console.log("TALUK_DROPDOWN_DETAILS", error);
        }
    };
};

//set isTaluk Drop Down Success to initial state
export const setTalukDropDownDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_TALUK_DROPDOWN_DETAILS_SUCCESS' })
    }
}
//set taluk Drop Down Error to initial state
export const setTalukDropDownDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_TALUK_DROPDOWN_DETAILS_FAILURE' })
    }
}

// // applicable district dropdown
// export const applicableDistrictDropdown = (fields) => {
//     return (dispatch, getState) => {
//         dispatch({ type: 'APPLICABLE_dISTRICT_DROPDOWN_START', fields })
//         axiosInstance.get(APIs + "/api/Common/Get_District_Details").then(function (response) {
//                 dispatch({ type: 'APPLICABLE_dISTRICT_DROPDOWN_SUCCESS', payload: response.data })
//                 // console.log("APPLICABLE_dISTRICT_DROPDOWN_SUCCESS",response.data)
//             })
//             .catch(function (error) {
//                 dispatch({ type: 'APPLICABLE_dISTRICT_DROPDOWN_FAILURE', payload: error })
//                 console.log("API_APPLICABLE_dISTRICT_DROPDOWN",error)
//             })
//     }
// }

// applicable district dropdown
export const applicableDistrictDropdown = () => {
    return async (dispatch) => {
        dispatch({ type: 'APPLICABLE_DISTRICT_DROPDOWN_START' });

        try {
            const response = await axiosInstance("/api/Common/Get_District_Details");
            dispatch({ type: 'APPLICABLE_DISTRICT_DROPDOWN_SUCCESS', payload: response });
            // console.log("APPLICABLE_DISTRICT_DROPDOWN_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'APPLICABLE_DISTRICT_DROPDOWN_FAILURE', payload: error });
            // console.log("API_APPLICABLE_DISTRICT_DROPDOWN", error);
        }
    };
};

export const setApplicableDistrictDropdownSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_APPLICABLE_DISTRICT_DROPDOWN_SUCCESS' })
    }
}

export const setApplicableDistrictDropdownError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_APPLICABLE_DISTRICT_DROPDOWN_FAILURE' })
    }
}

// //GET UPLOAD DOCUMNET With PATH
// export const getUploadDocumnet = (fields) => {
//     return (dispatch, getState) => {
//         console.log("getUploadDocumnet api fields",fields)
//         dispatch({ type: 'GET_UPLOAD_DOCUMENT_START', fields })
//         axiosInstance.post(APIs + '/api/Common/GetDocumentsFromCloud?path=' + (fields.path)).then(function (response) {
//             dispatch({ type: 'GET_UPLOAD_DOCUMEN_SUCCESS', payload: response.data })
//             // console.log("getUploadDocumnet api response",response.data)
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'GET_UPLOAD_DOCUMEN_FAILURE', payload: error })
//             })
//     }
// }

// GET UPLOAD DOCUMENT With PATH
// export const getUploadDocumnetMobile = (fields) => {
//     return async (dispatch) => {
//         // console.log("getUploadDocumnet api fields", fields);

//         dispatch({ type: 'GET_UPLOAD_DOCUMENT_Mobile_START', fields });

//         try {
//             const response = await axiosInstance(`/InventoryMobile/GetCloudDocumentMobile?path=${fields.path}`, 'POST');
//             dispatch({ type: 'GET_UPLOAD_DOCUMENT_Mobile_SUCCESS', payload: response });
//             // console.log("getUploadDocumnet api response", response);
//         } catch (error) {
//             dispatch({ type: 'GET_UPLOAD_DOCUMENT_Mobile_FAILURE', payload: error });
//             // console.log("getUploadDocumnet api error", error);
//         }
//     };
// };

export const getUploadDocumnetMobile = (fields) => {
  return async (dispatch) => {
    dispatch({ type: 'GET_UPLOAD_DOCUMENT_Mobile_START', fields });

    try {
      const response = await axiosInstance(
        `/InventoryMobile/GetCloudDocumentMobile?path=${fields.path}`, 
        'POST',
        '',
        false,
        60000
      );
      
      dispatch({ type: 'GET_UPLOAD_DOCUMENT_Mobile_SUCCESS', payload: response });
      
    } catch (error) {
      let errorMessage = 'Request failed';
      
      if (error.message.includes('REQUEST_TIMEOUT')) {
        errorMessage = 'REQUEST_TIMEOUT: The operation took too long to complete';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      dispatch({ 
        type: 'GET_UPLOAD_DOCUMENT_Mobile_FAILURE', 
        payload: errorMessage
      });
    }
  };
};

export const setGetUploadDocumnetMobileSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOAD_DOCUMENT_Mobile_SUCCESS' })
    }
}
// 
export const setGetUploadDocumnetMobileError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOAD_DOCUMENT_Mobile_FAILURE' })
    }
}

// GET UPLOAD DOCUMENT With PATH
export const getUploadDocumnet = (fields) => {
    return async (dispatch) => {
        // console.log("getUploadDocumnet api fields", fields);

        dispatch({ type: 'GET_UPLOAD_DOCUMENT_START', fields });

        try {
            const response = await axiosInstance(`/api/Common/GetDocumentsFromCloud?path=${fields.path}`, 'POST');
            dispatch({ type: 'GET_UPLOAD_DOCUMEN_SUCCESS', payload: response });
            // console.log("getUploadDocumnet api response", response);
        } catch (error) {
            dispatch({ type: 'GET_UPLOAD_DOCUMEN_FAILURE', payload: error });
            // console.log("getUploadDocumnet api error", error);
        }
    };
};

export const setGetUploadDocumnetSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOAD_DOCUMEN_SUCCESS' })
    }
}
// 
export const setGetUploadDocumnetError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_GET_UPLOAD_DOCUMEN_FAILURE' })
    }
}


// export const myProfile = (fields) => {
//     return (dispatch, getState) => {
//        dispatch({ type: 'MYPROFILE_DETAILS_START' })
//        console.log("myProfile fields:- ",fields)
//        axiosInstance.get(APIs+'/api/UserManagement/Get_User_Profile_Details_by_Post_ID?Post_Id='+fields).then(function (response) {
//             dispatch({ type: 'MYPROFILE_DETAILS_SUCCESS', payload: response.data})
//             console.log("myProfile api response:- ",response.data)
//         })
//         .catch(function (error) {
//             dispatch({ type: 'MYPROFILE_DETAILS_FAILURE', payload: error })
//             console.log("myProfile api error:- ",error)
//         })
//     }
//   }
  
export const myProfile = (fields) => {
    return async (dispatch, getState) => {
        dispatch({ type: 'MYPROFILE_DETAILS_START' });
        // console.log("myProfile fields:- ", fields);

        try {
            const response = await axiosInstance(
                `/api/UserManagement/Get_User_Profile_Details_by_Post_ID?Post_Id=${fields}`,
                'GET'
            );
            dispatch({ type: 'MYPROFILE_DETAILS_SUCCESS', payload: response });
            // console.log("MYPROFILE_DETAILS_SUCCESS:", response);
        } catch (error) {
            dispatch({ type: 'MYPROFILE_DETAILS_FAILURE', payload: error });
            // console.log("MYPROFILE_DETAILS_FAILURE:", error);
        }
    };
};

export const setMyProfileSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_MYPROFILE_DETAILS_SUCCESS' });
    };
};

export const setMyProfileError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_MYPROFILE_DETAILS_FAILURE' });
    };
};