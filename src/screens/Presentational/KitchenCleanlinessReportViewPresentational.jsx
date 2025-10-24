import React from 'react'
import KitchenCleanlinessReportView from '../Components/uiScreens/KitchenCleanlinessReportView'

const KitchenCleanlinessReportViewPresentational = (props) => {
  return (
    <KitchenCleanlinessReportView
        mealType = { props.mealType }
        meal_type_id = { props.meal_type_id }
        questionList = { props.questionList }
        Loading = { props.Loading }
        SubmissionDateAndTime = { props.SubmissionDateAndTime }
        setPath = { props.setPath }
        isImgVisible = { props.isImgVisible }
        setIsImgVisible = { props.setIsImgVisible }
        uploadedPhotoUri = { props.uploadedPhotoUri }
        setUploadedPhotoUri = { props.setUploadedPhotoUri }
        isImageLoading={ props.isImageLoading }
        setIsImageLoading={ props.setIsImageLoading }
        viewAnswer = { props.viewAnswer }
        handleEditOption = { props.handleEditOption }
        handleContinue = { props.handleContinue }
        setForceUpdate={ props.setForceUpdate }
    />
  )
}

export default KitchenCleanlinessReportViewPresentational