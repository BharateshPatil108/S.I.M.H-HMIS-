import HostelInspectionReportView from '../Components/uiScreens/HostelInspectionReportView'
import React from 'react'

const HostelInspectionReportViewPresentational = (props) => {
  return (
    <HostelInspectionReportView
      questionList = { props.questionList }
      selectedViewInspectionReport = { props.selectedViewInspectionReport }
      inspectionDate = { props.inspectionDate }
      Loading = { props.Loading }
      SubmissionDateAndTime = { props.SubmissionDateAndTime }
      setPath = { props.setPath }
      isImgVisible = { props.isImgVisible }
      setIsImgVisible = { props.setIsImgVisible }
      uploadedPhotoUri = { props.uploadedPhotoUri }
      setUploadedPhotoUri = { props.setUploadedPhotoUri }
      setDownloadMode= { props.setDownloadMode }
      setViewMode= { props.setViewMode }
      isDownloading={ props.isDownloading }
      setIsDownloading={ props.setIsDownloading }
      downloadingQuestionId={ props.downloadingQuestionId }
      setDownloadingQuestionId={ props.setDownloadingQuestionId }
      finalComment = { props.finalComment }
    />
  )
}

export default HostelInspectionReportViewPresentational