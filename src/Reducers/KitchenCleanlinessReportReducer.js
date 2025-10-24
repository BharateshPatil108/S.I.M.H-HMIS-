const KitchenCleanlinessDetailsState = {
    messManagementKitchenCleanlinessDetailsModal: [],
    messManagementKitchenCleanlinessDetailsIn: false,
    messManagementKitchenCleanlinessDetailsSuccess: false,
    messManagementKitchenCleanlinessDetailsError: '',

    kitchenCleanlinessReportListByOfficerModal: [],
    kitchenCleanlinessReportListByOfficerIn: false,
    kitchenCleanlinessReportListByOfficerSuccess: false,
    kitchenCleanlinessReportListByOfficerError: '',

    kitchenCleanlinessReportPhotoUploadModal: [],
    kitchenCleanlinessReportPhotoUploadIn: false,
    kitchenCleanlinessReportPhotoUploadSuccess: false,
    kitchenCleanlinessReportPhotoUploadError: '',

    kitchenCleanlinessReportPhotoUploadForEachQuesModal: [],
    kitchenCleanlinessReportPhotoUploadForEachQuesIn: false,
    kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: false,
    kitchenCleanlinessReportPhotoUploadForEachQuesError: '',
    
}



export const KitchenCleanlinessDetails = function (state = KitchenCleanlinessDetailsState, action) {
    switch (action.type) {
        
        case 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_START':
            return Object.assign({}, state, { messManagementKitchenCleanlinessDetailsIn: true, messManagementKitchenCleanlinessDetailsSuccess: false })
        case 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementKitchenCleanlinessDetailsModal: action.payload, messManagementKitchenCleanlinessDetailsIn: false, messManagementKitchenCleanlinessDetailsSuccess: true })
        case 'MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_FAILURE':
            return Object.assign({}, state, { messManagementKitchenCleanlinessDetailsError: action.payload, messManagementKitchenCleanlinessDetailsIn: false, messManagementKitchenCleanlinessDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_SUCCESS':
            return Object.assign({}, state, { messManagementKitchenCleanlinessDetailsSuccess: false })
        case 'SET_MESSMANAGEMENT_KICHEN_CLEANLINESS_DETAILS_FAILURE':
            return Object.assign({}, state, { messManagementKitchenCleanlinessDetailsError: '' })

        case 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_START':
            return Object.assign({}, state, { kitchenCleanlinessReportListByOfficerIn: true, kitchenCleanlinessReportListByOfficerSuccess: false })
        case 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_SUCCESS':
            return Object.assign({}, state, { kitchenCleanlinessReportListByOfficerModal: action.payload, kitchenCleanlinessReportListByOfficerIn: false, kitchenCleanlinessReportListByOfficerSuccess: true })
        case 'MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportListByOfficerError: action.payload, kitchenCleanlinessReportListByOfficerIn: false, kitchenCleanlinessReportListByOfficerSuccess: false })
        case 'SET_MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_SUCCESS':
            return Object.assign({}, state, { kitchenCleanlinessReportListByOfficerSuccess: false })
        case 'SET_MESSMANAGEMENT_KICHENCLEANLINESS_REPORTLIST_BYOFFICER_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportListByOfficerError: '' })

        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_START':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadIn: true, kitchenCleanlinessReportPhotoUploadSuccess: false })
        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_SUCCESS':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadModal: action.payload, kitchenCleanlinessReportPhotoUploadIn: false, kitchenCleanlinessReportPhotoUploadSuccess: true })
        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadError: action.payload, kitchenCleanlinessReportPhotoUploadIn: false, kitchenCleanlinessReportPhotoUploadSuccess: false })
        case 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_SUCCESS':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadSuccess: false })
        case 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadError: '' })

        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_START':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadForEachQuesIn: true, kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: false })
        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_SUCCESS' :
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadForEachQuesModal: action.payload, kitchenCleanlinessReportPhotoUploadForEachQuesIn: false, kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: true })
        case 'KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadForEachQuesError: action.payload, kitchenCleanlinessReportPhotoUploadForEachQuesIn: false, kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: false })
        case 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_SUCCESS':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadForEachQuesSuccess: false })
        case 'SET_KITCHENCLEANLINESS_UPLOADPHOTOS_FOREACHQUESTIONS_FAILURE':
            return Object.assign({}, state, { kitchenCleanlinessReportPhotoUploadForEachQuesError: '' })
            
        default:
            return state;
    }
  
}