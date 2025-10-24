const DailyMealreportState = {
    messManagementHostelDetailsModal: [],
    messManagementHostelDetailsIn: false,
    messManagementHostelDetailsSuccess: false,
    messManagementHostelDetailsError: '',

    messManagementUploadPhotosModal: [],
    messManagementUploadPhotosIn: false,
    messManagementUploadPhotosSuccess: false,
    messManagementUploadPhotosError: '',

    // get  the uploaded photo
    getUploadedPhotoModel: [],
    isGetUploadedPhotoIn: false,
    isGetUploadedPhotoSuccess: false,
    getUploadedPhotoError: '',

    sendOtpToWardenModel: [],
    isSendOtpToWardenIn: false,
    isSendOtpToWardenSuccess: false,
    sendOtpToWardenError: '',

    verifyOtpWardenModel: [],
    isVerifyOtpWardenIn: false,
    isVerifyOtpWardenSuccess: false,
    verifyOtpWardenError: ''
    
}

export const Daily_Meal_Report = function (state = DailyMealreportState, action) {
    switch (action.type) {
        case 'MESSMANAGEMENT_HOSTEL_DETAILS_START': 
            return Object.assign({}, state, { messManagementHostelDetailsIn: true, messManagementHostelDetailsSuccess: false })
        case 'MESSMANAGEMENT_HOSTEL_DETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementHostelDetailsModal: action.payload, messManagementHostelDetailsIn: false, messManagementHostelDetailsSuccess: true })
        case 'MESSMANAGEMENT_HOSTEL_DETAILS_FAILURE':
            return Object.assign({}, state, { messManagementHostelDetailsError: action.payload, messManagementHostelDetailsIn: false, messManagementHostelDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_HOSTEL_DETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementHostelDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_HOSTEL_DETAILS_FAILURE':
            return Object.assign({}, state, { messManagementHostelDetailsError: '' })

        case 'SEND_OTP_TO_WARDEN_START':
            return Object.assign({}, state, { isSendOtpToWardenIn: true, isSendOtpToWardenSuccess: false })
        case 'SEND_OTP_TO_WARDEN_SUCCESS':
            return Object.assign({}, state, { sendOtpToWardenModel: action.payload, isSendOtpToWardenIn: false, isSendOtpToWardenSuccess: true })
        case 'SEND_OTP_TO_WARDEN_FAILURE':
            return Object.assign({}, state, { sendOtpToWardenError: action.payload, isSendOtpToWardenIn: false, isSendOtpToWardenSuccess: false })
        case 'SET_SEND_OTP_TO_WARDEN_SUCCESS':
            return Object.assign({}, state, { isSendOtpToWardenSuccess: false })
        case 'SET_SEND_OTP_TO_WARDEN_FAILURE':
            return Object.assign({}, state, { sendOtpToWardenError: '' })

        case 'VERIFY_OTP_TO_WARDEN_START':
            return Object.assign({}, state, { isVerifyOtpWardenIn: true, isVerifyOtpWardenSuccess: false })
        case 'VERIFY_OTP_TO_WARDEN_SUCCESS':
            return Object.assign({}, state, { verifyOtpWardenModel: action.payload, isVerifyOtpWardenIn: false, isVerifyOtpWardenSuccess: true })
        case 'VERIFY_OTP_TO_WARDEN_FAILURE':
            return Object.assign({}, state, { verifyOtpWardenError: action.payload, isVerifyOtpWardenIn: false, isVerifyOtpWardenSuccess: false })
        case 'SET_VERIFY_OTP_TO_WARDEN_SUCCESS':
            return Object.assign({}, state, { isVerifyOtpWardenSuccess: false })
        case 'SET_VERIFY_OTP_TO_WARDEN_FAILURE':
            return Object.assign({}, state, { verifyOtpWardenError: '' })

        case 'MESSMANAGEMENT_UPLOADPHOTOS_START':
            return Object.assign({}, state, { messManagementUploadPhotosIn: true, messManagementUploadPhotosSuccess: false })
        case 'MESSMANAGEMENT_UPLOADPHOTOS_SUCCESS':
            return Object.assign({}, state, { messManagementUploadPhotosModal: action.payload, messManagementUploadPhotosIn: false, messManagementUploadPhotosSuccess: true })
        case 'MESSMANAGEMENT_UPLOADPHOTOS_FAILURE':
            return Object.assign({}, state, { messManagementUploadPhotosError: action.payload, messManagementUploadPhotosIn: false, messManagementUploadPhotosSuccess: false })
        case 'SET_MESSMANAGEMENT_UPLOADPHOTOS_SUCCESS':
            return Object.assign({}, state, { messManagementUploadPhotosSuccess: false })
        case 'SET_MESSMANAGEMENT_UPLOADPHOTOS_FAILURE':
            return Object.assign({}, state, { messManagementUploadPhotosError: '' })

        case 'GET_UPLOADED_PHOTO_START':
            return Object.assign({}, state, { isGetUploadedPhotoIn: true, isGetUploadedPhotoSuccess: false })
        case 'GET_UPLOADED_PHOTO_SUCCESS':
            return Object.assign({}, state, { getUploadedPhotoModel: action.payload, isGetUploadedPhotoIn: false, isGetUploadedPhotoSuccess: true })
        case 'GET_UPLOADED_PHOTO_FAILURE':
            return Object.assign({}, state, { getUploadedPhotoError: action.payload, isGetUploadedPhotoIn: false, isGetUploadedPhotoSuccess: false })
        case 'SET_IS_GET_UPLOADED_PHOTO_SUCCESS':
            return Object.assign({}, state, { isGetUploadedPhotoSuccess: false })
        case 'SET_IS_GET_UPLOADED_PHOTO_FAILURE':
            return Object.assign({}, state, { getUploadedPhotoError: '' })

        default:
            return state;
    }
  
}