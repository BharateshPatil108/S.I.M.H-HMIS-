import { APIs } from '../constants/API_Constraints';
import axiosInstance from '../screens/Utils/axiosInstance';

// // get All Inspection Report Details
// export const getAllInspectionReportDetails = (feilds) => {
//     return (dispatch) => {
//         console.log(APIs +"/Inspection/Get_All_Inspection_Report",{params : feilds})
 
//         dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_START' })
//         axiosInstance.get(APIs + '/Inspection/Get_All_Inspection_Report', {params : feilds})
//             .then(function (response) {

//             dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_SUCCESS', payload: response.data })
//             console.log("ALL_INSPECTION_REPORT_DETAILS",response.data);
//         })
//             .catch(function (error) {
//                 dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_FAILURE', payload: error })
//                 console.log("ALL_INSPECTION_REPORT_DETAILS",error);
//             })
//     }
// }

// Get All Inspection Report Details
export const getAllInspectionReportDetails = (fields) => {
    return async (dispatch) => {
        // console.log(APIs + "/Inspection/Get_All_Inspection_Report", fields);

        const queryParams = {
            UserPostId: fields.UserPostId,
            district_id: fields.district_id ?? null,
            taluk_id: fields.taluk_id ?? null,
            metric_type: fields.metric_type ?? null,
            hostel_id: fields.hostel_id ?? null,
            year: fields.year ?? null,
            month: fields.month ?? null,
        };

        const queryString = Object.entries(queryParams)
            .filter(([_, value]) => value !== undefined) // Skip undefined values
            .map(([key, value]) => `${key}=${value !== null ? encodeURIComponent(value) : ''}`)
            .join('&');

            const url = `/Inspection/Get_All_Inspection_Report?${queryString}`;

        dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_START' });

        // const url = `/Inspection/Get_All_Inspection_Report?UserPostId=${fields.UserPostId}
        // &district_id=${fields.district_id}&taluk_id=${fields.taluk_id}&metric_type=${fields.metric_type}
        // &hostel_id=${fields.hostel_id}&year=${fields.year}&month=${fields.month}`;

        try {
            const response = await axiosInstance(url,'GET');
            dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_SUCCESS', payload: response });
            // console.log("ALL_INSPECTION_REPORT_DETAILS", response);
        } catch (error) {
            dispatch({ type: 'ALL_INSPECTION_REPORT_DETAILS_FAILURE', payload: error });
            // console.log("ALL_INSPECTION_REPORT_DETAILS error:", error);
        }
    };
};

export const setAllInspectionReportDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_ALL_INSPECTION_REPORT_DETAILS_SUCCESS' })

    }
}

export const setAllInspectionReportDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_ALL_INSPECTION_REPORT_DETAILS_FAILURE' })
    }
}

// // View Inspection Report
// export const InspectionReportView = (fields) => {
//     return (dispatch, getState) => {
//        dispatch({ type: 'VIEW_INSPECTION_REPORT_START' })
//        axiosInstance.get(APIs+'/Inspection/View_Inspection_Report?ReportId='+fields).then(function (response) {
//             dispatch({ type: 'VIEW_INSPECTION_REPORT_SUCCESS', payload: response.data
//         })

         
//         })
//         .catch(function (error) {
//             dispatch({ type: 'VIEW_INSPECTION_REPORT_FAILURE', payload: error })
//         })
//     }
// }

// View Inspection Report
export const InspectionReportView = (reportId) => {
    return async (dispatch) => {
        dispatch({ type: 'VIEW_INSPECTION_REPORT_START' });

        try {
            const response = await axiosInstance(`/Inspection/ViewDwoTwoIndividualInspectDetails?dwhir_id=${reportId}`,'GET');
            dispatch({ type: 'VIEW_INSPECTION_REPORT_SUCCESS', payload: response });
            // console.log("VIEW_INSPECTION_REPORT_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'VIEW_INSPECTION_REPORT_FAILURE', payload: error });
            // console.log("VIEW_INSPECTION_REPORT_FAILURE", error);
        }
    };
};

export const setInspectionReportViewSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_VIEW_INSPECTION_REPORT_SUCCESS' })
    }
}

export const setInspectionReportViewError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_VIEW_INSPECTION_REPORT_FAILURE' })
    }
}

// export const InspectionReportByHostelCode = (fields) => {
//     return (dispatch, getState) => {

//        dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_START' })
//        axiosInstance.get(APIs+'/Inspection/Get_Hostel_Designation_Details_by_Hostel_Code?HostelCode='+fields.HostelCode+'&userPostId='+fields.userPostId).then(function (response) {
//             dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS', payload: response.data
//         })

         
//         })
//         .catch(function (error) {
//             dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE', payload: error })
//         })
//     }
// }

// Inspection Report by Hostel Code
export const InspectionReportByHostelCode = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_START' });

        try {
            const response = await axiosInstance(
                `/Inspection/Get_Hostel_Designation_Details_by_Hostel_Code?HostelCode=${fields.HostelCode}&userPostId=${fields.userPostId}`,'GET'
            );
            dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS', payload: response });
            // console.log("INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE', payload: error });
            // console.log("INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE", error);
        }
    };
};

export const setinspectionReportByHostelCodeSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS' })
    }
}

export const setinspectionReportByHostelCodeError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE' })
    }
}

// export const InspectionReportSubmit = (fields) => {
//     return (dispatch, getState) => {

//        dispatch({ type: 'INSPECTION_REPORT_SUBMIT_START' })
//        axiosInstance.post(APIs+'/InspectionMobile_/SaveHostelInspectionReport',fields,
       
//        {
//         headers: {
//             'Content-Type': 'multipart/form-data',
//         }
//     }
//        ).then(function (response) {
//             dispatch({ type: 'INSPECTION_REPORT_SUBMIT_SUCCESS', payload: response.data
//         })
//         console.log("INSPECTION_REPORT_SUBMIT_SUCCESS",response.data);
//         })
//         .catch(function (error) {
//             dispatch({ type: 'INSPECTION_REPORT_SUBMIT_FAILURE', payload: error })
//             console.log("INSPECTION_REPORT_SUBMIT_FAILURE",error);
//         })
//     }
// }

// Inspection Report Submit
export const InspectionReportSubmit = (formData) => {
    return async (dispatch) => {
        dispatch({ type: 'INSPECTION_REPORT_SUBMIT_START' });

        try {
            const response = await axiosInstance(
                `/InspectionMobile_/SaveHostelInspectionReport`,'POST',
                formData,
                true
            );
            dispatch({ type: 'INSPECTION_REPORT_SUBMIT_SUCCESS', payload: response });
            // console.log("INSPECTION_REPORT_SUBMIT_SUCCESS", response);
        } catch (error) {
            dispatch({ type: 'INSPECTION_REPORT_SUBMIT_FAILURE', payload: error });
            // console.log("INSPECTION_REPORT_SUBMIT_FAILURE", error);
        }
    };
};

export const setinspectionReportSubmitSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_SUBMIT_SUCCESS' })
    }
}

export const setinspectionReportSubmitError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_SUBMIT_FAILURE' })
    }
}

// Inspection Questions by Post id
export const InspectionReportQuestionsByPostId = (fields) => {
    return async (dispatch) => {
        dispatch({ type: 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_START' });

        try {
            const response = await axiosInstance(
                `/Inspection/DwoTwoInspectionQuestions?post_id=${fields.post_id}&HostelCode=${fields.HostelCode}&is_edit=${fields.is_edit}`,'GET'
            );
            dispatch({ type: 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_SUCCESS', payload: response });
            // console.log("INSPECTION REPORT QUESTIONS Api response:-", response);
        } catch (error) {
            dispatch({ type: 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_FAILURE', payload: error });
            // console.log("INSPECTION REPORT QUESTIONS Api error:-", error);
        }
    };
};

export const setInspectionReportQuestionsByPostIdSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_QUESTIONS_BY_POSTID_SUCCESS' })
    }
}

export const setInspectionReportQuestionsByPostIdError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_INSPECTION_REPORT_QUESTIONS_BY_POSTID_FAILURE' })
    }
}

// Get All Inspection Report All answer types
export const getInspectionReportListDetails = (fields) => {
    return async (dispatch) => {
        // console.log(APIs + "/Inspection/GetDwoTwoInspectListDetails", fields);

        const queryParams = {
            UserPostId: fields.UserPostId,
            district_id: fields.district_id ?? null,
            taluk_id: fields.taluk_id ?? null,
            metric_type: fields.metric_type ?? null,
            hostel_id: fields.hostel_id ?? null,
            year: fields.year ?? null,
            month: fields.month ?? null,
        };

        const queryString = Object.entries(queryParams)
            .filter(([_, value]) => value !== undefined)
            .map(([key, value]) => `${key}=${value !== null ? encodeURIComponent(value) : ''}`)
            .join('&');

            const url = `/Inspection/GetDwoTwoInspectListDetails?${queryString}`;

        dispatch({ type: 'INSPECTION_REPORT_LIST_DETAILS_START' });

        // const url = `/Inspection/Get_All_Inspection_Report?UserPostId=${fields.UserPostId}
        // &district_id=${fields.district_id}&taluk_id=${fields.taluk_id}&metric_type=${fields.metric_type}
        // &hostel_id=${fields.hostel_id}&year=${fields.year}&month=${fields.month}`;

        try {
            const response = await axiosInstance(url,'GET');
            dispatch({ type: 'INSPECTION_REPORT_LIST_DETAILS_SUCCESS', payload: response });
            // console.log("ALL_INSPECTION_REPORT_DETAILS", response);
        } catch (error) {
            dispatch({ type: 'INSPECTION_REPORT_LIST_DETAILS_FAILURE', payload: error });
            // console.log("ALL_INSPECTION_REPORT_DETAILS error:", error);
        }
    };
};

export const setInspectionReportListDetailsSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_INSPECTION_REPORT_LIST_DETAILS_SUCCESS' })

    }
}

export const setInspectionReportListDetailsError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_INSPECTION_REPORT_LIST_DETAILS_FAILURE' })
    }
}


// Inspection Report Submit
export const SubmitAllAnswerTypeInspectionReport = (formData) => {
    return async (dispatch) => {
        dispatch({ type: 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_START' });
        // console.log(APIs + "/Inspection/SaveDwoTwoInspectQuestion", formData);

        try {
            const response = await axiosInstance(
                `/Inspection/SaveDwoTwoInspectQuestion`,'POST',
                formData,
                true
            );
            dispatch({ type: 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_SUCCESS', payload: response });
            // console.log("response SaveDwoTwoInspectQuestion:- ", response);
        } catch (error) {
            dispatch({ type: 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_FAILURE', payload: error });
            // console.log("INSPECTION_REPORT_SUBMIT_FAILURE", error);
        }
    };
};

export const setSubmitAllAnswerTypeInspectionReportSuccess = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_SUCCESS' })
    }
}

export const setSubmitAllAnswerTypeInspectionReportError = () => {
    return (dispatch, getState) => {
        dispatch({ type: 'SET_IS_ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_FAILURE' })
    }
}