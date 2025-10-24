const HostelInspectionReportApiState = {

    HostelInspectionReportDetailsModal:[],
    HostelInspectionReportDetailsIn: false,
    HostelInspectionReportDetailsSuccess: false,
    HostelInspectionReportDetailsError: '',

    inspectionReportViewByReportIdModel: [],
    isinspectionReportViewByReportIdIn: false,
    isinspectionReportViewByReportIdSuccess: false,
    inspectionReportViewByReportIdError: '',

    inspectionReportByHostelCodeModel: [],  
    isinspectionReportByHostelCodeIn: false,
    isinspectionReportByHostelCodeSuccess: false,
    inspectionReportByHostelCodeError: '',

    inspectionReportSubmitModel: [],
    isinspectionReportSubmitIn: false,
    isinspectionReportSubmitSuccess: false,
    inspectionReportSubmitError: '',

    inspectionQuestionsModel: [],
    isInspectionQuestionsIn: false,
    isInspectionQuestionsSuccess: false,
    inspectionQuestionsError: '',

    inspectionReportListModel: [],
    isInspectionReportListIn: false,
    isInspectionReportListSuccess: false,
    inspectionReportListError: '',

    AllAnswerTypeInspectionReportSubmitModel: [],
    isAllAnswerTypeInspectionReportSubmitIn: false,
    isAllAnswerTypeInspectionReportSubmitSuccess: false,
    isAllAnswerTypeInspectionReportSubmitError: '',

};

export const HostelInspectionReportDetails = function (state = HostelInspectionReportApiState, action) {
    switch (action.type) {
        case 'ALL_INSPECTION_REPORT_DETAILS_START':
            return Object.assign({}, state, { HostelInspectionReportDetailsIn: true, HostelInspectionReportDetailsSuccess: false })
        case 'ALL_INSPECTION_REPORT_DETAILS_SUCCESS':
            return Object.assign({}, state, { HostelInspectionReportDetailsModal: action.payload, HostelInspectionReportDetailsIn: false, HostelInspectionReportDetailsSuccess: true })
        case 'ALL_INSPECTION_REPORT_DETAILS_FAILURE':
            return Object.assign({}, state, { HostelInspectionReportDetailsError: action.payload, HostelInspectionReportDetailsIn: false, HostelInspectionReportDetailsSuccess: false })
        case 'SET_ALL_INSPECTION_REPORT_DETAILS_SUCCESS':
            return Object.assign({}, state, { HostelInspectionReportDetailsSuccess: false })
        case 'SET_ALL_INSPECTION_REPORT_DETAILS_FAILURE':
            return Object.assign({}, state, { HostelInspectionReportDetailsError: '' })

        case 'VIEW_INSPECTION_REPORT_START':
            return Object.assign({}, state, { isinspectionReportViewByReportIdIn: true, isinspectionReportViewByReportIdSuccess: false })
        case 'VIEW_INSPECTION_REPORT_SUCCESS':
            return Object.assign({}, state, { inspectionReportViewByReportIdModel: action.payload, isinspectionReportViewByReportIdIn: false, isinspectionReportViewByReportIdSuccess: true })
        case 'VIEW_INSPECTION_REPORT_FAILURE':
            return Object.assign({}, state, { inspectionReportViewByReportIdError: action.payload, isinspectionReportViewByReportIdIn: false, isinspectionReportViewByReportIdSuccess: false })
        case 'SET_IS_VIEW_INSPECTION_REPORT_SUCCESS':
            return Object.assign({}, state, { isinspectionReportViewByReportIdSuccess: false })
        case 'SET_IS_VIEW_INSPECTION_REPORT_FAILURE':
            return Object.assign({}, state, { inspectionReportViewByReportIdError: '' })

        case 'INSPECTION_REPORT_BY_HOSTEL_CODE_START':
            return Object.assign({}, state, { isinspectionReportByHostelCodeIn: true, isinspectionReportByHostelCodeSuccess: false })
        case 'INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS':
            return Object.assign({}, state, { inspectionReportByHostelCodeModel: action.payload, isinspectionReportByHostelCodeIn: false, isinspectionReportByHostelCodeSuccess: true })
        case 'INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE':
            return Object.assign({}, state, { inspectionReportByHostelCodeError: action.payload, isinspectionReportByHostelCodeIn: false, isinspectionReportByHostelCodeSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_BY_HOSTEL_CODE_SUCCESS':
            return Object.assign({}, state, { isinspectionReportByHostelCodeSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_BY_HOSTEL_CODE_FAILURE':
            return Object.assign({}, state, { inspectionReportByHostelCodeError: '' })

        case 'INSPECTION_REPORT_SUBMIT_START':
            return Object.assign({}, state, { isinspectionReportSubmitIn: true, isinspectionReportSubmitSuccess: false })
        case 'INSPECTION_REPORT_SUBMIT_SUCCESS':
            return Object.assign({}, state, { inspectionReportSubmitModel: action.payload, isinspectionReportSubmitIn: false, isinspectionReportSubmitSuccess: true })
        case 'INSPECTION_REPORT_SUBMIT_FAILURE':
            return Object.assign({}, state, { inspectionReportSubmitError: action.payload, isinspectionReportSubmitIn: false, isinspectionReportSubmitSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_SUBMIT_SUCCESS':
            return Object.assign({}, state, { isinspectionReportSubmitSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_SUBMIT_FAILURE':
            return Object.assign({}, state, { inspectionReportSubmitError: '' })

        case 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_START':
            return Object.assign({}, state, { isInspectionQuestionsIn: true, isInspectionQuestionsSuccess: false })
        case 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_SUCCESS':
            return Object.assign({}, state, { inspectionQuestionsModel: action.payload, isInspectionQuestionsIn: false, isInspectionQuestionsSuccess: true })
        case 'INSPECTION_REPORT_QUESTIONS_BY_POSTID_FAILURE':
            return Object.assign({}, state, { inspectionQuestionsError: action.payload, isInspectionQuestionsIn: false, isInspectionQuestionsSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_QUESTIONS_BY_POSTID_SUCCESS':
            return Object.assign({}, state, { isInspectionQuestionsSuccess: false })
        case 'SET_IS_INSPECTION_REPORT_QUESTIONS_BY_POSTID_FAILURE':
            return Object.assign({}, state, { inspectionQuestionsError: '' })

        case 'INSPECTION_REPORT_LIST_DETAILS_START':
            return Object.assign({}, state, { isInspectionReportListIn: true, isInspectionReportListSuccess: false })
        case 'INSPECTION_REPORT_LIST_DETAILS_SUCCESS':
            return Object.assign({}, state, { inspectionReportListModel: action.payload, isInspectionReportListIn: false, isInspectionReportListSuccess: true })
        case 'INSPECTION_REPORT_LIST_DETAILS_FAILURE':
            return Object.assign({}, state, { inspectionReportListError: action.payload, isInspectionReportListIn: false, isInspectionReportListSuccess: false })
        case 'SET_INSPECTION_REPORT_LIST_DETAILS_SUCCESS':
            return Object.assign({}, state, { isInspectionReportListSuccess: false })
        case 'SET_INSPECTION_REPORT_LIST_DETAILS_FAILURE':
            return Object.assign({}, state, { inspectionReportListError: '' })

        case 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_START':
            return Object.assign({}, state, { isAllAnswerTypeInspectionReportSubmitIn: true, isAllAnswerTypeInspectionReportSubmitSuccess: false })
        case 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_SUCCESS':
            return Object.assign({}, state, { AllAnswerTypeInspectionReportSubmitModel: action.payload, isAllAnswerTypeInspectionReportSubmitIn: false, isAllAnswerTypeInspectionReportSubmitSuccess: true })
        case 'ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_FAILURE':
            return Object.assign({}, state, { isAllAnswerTypeInspectionReportSubmitError: action.payload, isAllAnswerTypeInspectionReportSubmitIn: false, isAllAnswerTypeInspectionReportSubmitSuccess: false })
        case 'SET_IS_ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_SUCCESS':
            return Object.assign({}, state, { isAllAnswerTypeInspectionReportSubmitSuccess: false })
        case 'SET_IS_ALL_ANSWER_TYPE_INSPECTION_REPORT_SUBMIT_FAILURE':
            return Object.assign({}, state, { isAllAnswerTypeInspectionReportSubmitError: '' })

        default:
            return state;
    } 
}