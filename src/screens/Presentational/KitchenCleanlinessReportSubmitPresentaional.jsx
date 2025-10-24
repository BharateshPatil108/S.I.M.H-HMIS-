import { View, Text } from 'react-native'
import React from 'react'
import KitchenCleanlinessReportSubmit from '../Components/uiScreens/KitchenCleanlinessReportSubmit'

const KitchenCleanlinessReportSubmitPresentaional = (props) => {
  return (
    <View>
      <KitchenCleanlinessReportSubmit 
      hostel_Code = { props.hostel_Code }
      hostel_Id = { props.hostel_Id }
      date = { props.date }
      mealType = { props.mealType }
      meal_type_id = { props.meal_type_id }
      Loading ={ props.Loading }
      currentQuestion = { props.currentQuestion}
      questionList = { props.questionList }
      handleNextQuestion = { props.handleNextQuestion }
      handleBackQuestion = { props.handleBackQuestion }
      capturePhotoWithLocation = { props.capturePhotoWithLocation}
      photoUri = { props.photoUri }
      location = { props.location }
      timestamp = { props.timestamp }
      setPhotoUri = { props.setPhotoUri}
      setLocation = { props.setLocation }
      photoConfirmed = { props.photoConfirmed }
      answer = { props.answer }
      setAnswer = { props.setAnswer }
      viewLoading = { props.viewLoading }
      imgLoading = { props.imgLoading }
      setViewLoading = { props.setViewLoading }
      handleSubmitButton = { props.handleSubmitButton }
      imageContainerRef = { props.imageContainerRef }
      questionId = { props.questionId }
      setQuestionId = { props.setQuestionId }
      submitDisabled = { props.submitDisabled }
      handleViewAnswers = { props.handleViewAnswers }
      viewQuestionId = { props.viewQuestionId }
      description = { props.description }
      setDescription = { props.setDescription }
      handleAnswerChange = { props.handleAnswerChange }
      oneTimeClickNext = { props.oneTimeClickNext }
      PermissionError = { props.PermissionError }
      kitchenCleanlinessReportPhotoUploadIn={props.kitchenCleanlinessReportPhotoUploadIn}
      />
    </View>
  )
}

export default KitchenCleanlinessReportSubmitPresentaional