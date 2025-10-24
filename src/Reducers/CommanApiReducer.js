const CommanApiState = {

    messManagementTalukDetailsModal: [],
    messManagementTalukDetailsIn: false,
    messManagementTalukDetailsSuccess: false,
    messManagementTalukDetailsError: '',

    messManagementMetricDropDownDetailsModal: [],
    messManagementMetricDropDownDetailsIn: false,
    messManagementMetricDropDownDetailsSuccess: false,
    messManagementMetricDropDownDetailsError: '',

    hostelCodeDetailsModel: [],
    isHostelCodeDetailsIn: false,
    isHostelCodeDetailsSuccess: false,
    hostelCodeDetailsError: '',

    //taluk list
    talukListModel: [],
    isTalukListIn: false,
    isTalukListSuccess: false,
    talukListError: '',

    // applicable district Dropdown
    applicableDistrictDrodpwnModel:[],
    isApplicableDistrictDropdownIn:false,
    isApplicableDistrictDropdownSuccess:false,
    applicableDistrictDropdownError:'',

    // get  the upload document
    getUploadDocumnetModel: [],
    isGetUploadDocumnetIn: false,
    isGetUploadDocumnetSuccess: false,
    getUploadDocumnetError: '',

    // get  the upload document Mobile
    isGetUploadDocumnetMobileIn: [],
    isGetUploadDocumnetMobileSuccess: false,
    getUploadDocumnetMobileModel: false,
    getUploadDocumnetMobileError: '',

    // profile details
    MyProfileModel:[],
    isMyProfileIn:false,
    isMyProfileSuccess:false,
    MyProfileError:'',

}

export const Comman_Api_Reducer = function (state = CommanApiState, action) {
    switch (action.type) {

        case 'MESSMANAGEMENT_TALUKDETAILS_START':
            return Object.assign({}, state, { messManagementTalukDetailsIn: true, messManagementTalukDetailsSuccess: false })
        case 'MESSMANAGEMENT_TALUKDETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementTalukDetailsModal: action.payload, messManagementTalukDetailsIn: false, messManagementTalukDetailsSuccess: true })
        case 'MESSMANAGEMENT_TALUKDETAILS_FAILURE':
            return Object.assign({}, state, { messManagementTalukDetailsError: action.payload, messManagementTalukDetailsIn: false, messManagementTalukDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_TALUKDETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementTalukDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_TALUKDETAILS_FAILURE':
            return Object.assign({}, state, { messManagementTalukDetailsError: '' })

        case 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_START':
            return Object.assign({}, state, { messManagementMetricDropDownDetailsIn: true, messManagementMetricDropDownDetailsSuccess: false })
        case 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_SUCCESS':
            return Object.assign({}, state, { messManagementMetricDropDownDetailsModal: action.payload, messManagementMetricDropDownDetailsIn: false, messManagementMetricDropDownDetailsSuccess: true })
        case 'MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_FAILURE':
            return Object.assign({}, state, { messManagementMetricDropDownDetailsError: action.payload, messManagementMetricDropDownDetailsIn: false, messManagementMetricDropDownDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_SUCCESS':
            return Object.assign({}, state, { messManagementMetricDropDownDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_MATRIC_DROPDOWN_DATA_FAILURE':
            return Object.assign({}, state, { messManagementMetricDropDownDetailsError: '' })

        case 'GET_HOSTELCODE_DETAILS_START':
            return Object.assign({}, state, { isHostelCodeDetailsIn: true, isHostelCodeDetailsSuccess: false })
        case 'GET_HOSTELCODE_DETAILS_START_SUCCESS':
            return Object.assign({}, state, { hostelCodeDetailsModel: action.payload, isHostelCodeDetailsIn: false, isHostelCodeDetailsSuccess: true })
        case 'GET_HOSTELCODE_DETAILS_FAILURE':
            return Object.assign({}, state, { hostelCodeDetailsError: action.payload, isHostelCodeDetailsIn: false, isHostelCodeDetailsSuccess: false })
        case 'SET_HOSTELCODE_DETAILS_SUCCESS':
            return Object.assign({}, state, { isHostelCodeDetailsSuccess: false })
        case 'SET_HOSTELCODE_DETAILS_FAILURE':
            return Object.assign({}, state, { hostelCodeDetailsError: '' })

        //taluk list  
        case 'TALUK_DROPDOWN_LIST_START':
            return Object.assign({}, state, { isTalukListIn: true, isTalukListSuccess: false })
        case 'TALUK_DROPDOWN_DETAILS_SUCCESS':
            return Object.assign({}, state, { talukListModel: action.payload, isTalukListIn: false, isTalukListSuccess: true })
        case 'TALUK_DROPDOWN_DETAILS_FAILURE':
            return Object.assign({}, state, { talukListError: action.payload, isTalukListIn: false, isTalukListSuccess: false })
        case 'SET_IS_TALUK_DROPDOWN_DETAILS_SUCCESS':
            return Object.assign({}, state, { isTalukListSuccess: false })
        case 'SET_TALUK_DROPDOWN_DETAILS_FAILURE':
            return Object.assign({}, state, { talukListError: '' })

        //applicable district dropdown
        case 'APPLICABLE_DISTRICT_DROPDOWN_START':
            return Object.assign({}, state, { isApplicableDistrictDropdownIn: true, isApplicableDistrictDropdownSuccess: false })
        case 'APPLICABLE_DISTRICT_DROPDOWN_SUCCESS':
            return Object.assign({}, state, { applicableDistrictDrodpwnModel: action.payload, isApplicableDistrictDropdownIn: false, isApplicableDistrictDropdownSuccess: true })
        case 'APPLICABLE_DISTRICT_DROPDOWN_FAILURE':
            return Object.assign({}, state, { applicableDistrictDropdownError: action.payload, isApplicableDistrictDropdownIn: false, isApplicableDistrictDropdownSuccess: false })
        case 'SET_IS_APPLICABLE_DISTRICT_DROPDOWN_SUCCESS':
            return Object.assign({}, state, { isApplicableDistrictDropdownSuccess: false })
        case 'SET_IS_APPLICABLE_DISTRICT_DROPDOWN_FAILURE':
            return Object.assign({}, state, { applicableDistrictDropdownError: '' })

            // get upload document
        case 'GET_UPLOAD_DOCUMENT_START':
            return Object.assign({}, state, { isGetUploadDocumnetIn: true, isGetUploadDocumnetSuccess: false })
        case 'GET_UPLOAD_DOCUMEN_SUCCESS':
            return Object.assign({}, state, { getUploadDocumnetModel: action.payload, isGetUploadDocumnetIn: false, isGetUploadDocumnetSuccess: true })
        case 'GET_UPLOAD_DOCUMEN_FAILURE':
            return Object.assign({}, state, { getUploadDocumnetError: action.payload, isGetUploadDocumnetIn: false, isGetUploadDocumnetSuccess: false })
        case 'SET_IS_GET_UPLOAD_DOCUMEN_SUCCESS':
            return Object.assign({}, state, { isGetUploadDocumnetSuccess: false })
        case 'SET_IS_GET_UPLOAD_DOCUMEN_FAILURE':
            return Object.assign({}, state, { getUploadDocumnetError: '' })

            // get upload document Mobile
        case 'GET_UPLOAD_DOCUMENT_Mobile_START':
            return Object.assign({}, state, { isGetUploadDocumnetMobileIn: true, isGetUploadDocumnetMobileSuccess: false })
        case 'GET_UPLOAD_DOCUMENT_Mobile_SUCCESS':
            return Object.assign({}, state, { getUploadDocumnetMobileModel: action.payload, isGetUploadDocumnetMobileIn: false, isGetUploadDocumnetMobileSuccess: true })
        case 'GET_UPLOAD_DOCUMENT_Mobile_FAILURE':
            return Object.assign({}, state, { getUploadDocumnetMobileError: action.payload, isGetUploadDocumnetMobileIn: false, isGetUploadDocumnetMobileSuccess: false })
        case 'SET_IS_GET_UPLOAD_DOCUMENT_Mobile_SUCCESS':
            return Object.assign({}, state, { isGetUploadDocumnetMobileSuccess: false })
        case 'SET_IS_GET_UPLOAD_DOCUMENT_Mobile_FAILURE':
            return Object.assign({}, state, { getUploadDocumnetMobileError: '' })


        case 'MYPROFILE_DETAILS_START':
            return Object.assign({}, state, { isMyProfileIn: true,isMyProfileSuccess: false })
        case 'MYPROFILE_DETAILS_SUCCESS':
            return Object.assign({}, state, { MyProfileModel: action.payload, isMyProfileIn: false, isMyProfileSuccess:true })
        case 'MYPROFILE_DETAILS_FAILURE':
            return Object.assign({}, state, { MyProfileError:action.payload, isMyProfileIn: false, isMyProfileSuccess:false })
        case 'SET_IS_MYPROFILE_DETAILS_SUCCESS':
            return Object.assign({}, state, { isMyProfileSuccess:false })
        case 'SET_MYPROFILE_DETAILS_FAILURE':
            return Object.assign({}, state, { MyProfileError:'' })

        default:
            return state;
    }
  
}