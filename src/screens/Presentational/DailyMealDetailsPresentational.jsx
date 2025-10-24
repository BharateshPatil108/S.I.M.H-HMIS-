import React from 'react';
import DailyMealDetails from '../Components/uiScreens/DailyMealDetails';

const DailyMealDetailsPresentational = (props) => {
  return (
    <DailyMealDetails 
        hostel_Code={props.hostel_Code}
        date={props.date}
        value={props.value}
        mealType={props.mealType}
        setMealType={props.setMealType}
        menu={props.menu}
        Taluk_Name={props.Taluk_Name}
        description={props.description}
        setDescription={props.setDescription}
        mealPic_path={props.mealPic_path}
        capturePhotoWithLocation={props.capturePhotoWithLocation}
        imageContainerRef={props.imageContainerRef}
        servedPhotoUri={props.servedPhotoUri}
        servedPhotoLocation={props.servedPhotoLocation}
        servedPhotoTimestamp={props.servedPhotoTimestamp}
        loading={props.loading}
        setImgLoading = {props.setImgLoading}
        imgLoading={props.imgLoading}
        useActionToShowOrHide={props.useActionToShowOrHide}
        handleSubmitButton={props.handleSubmitButton}
        handleViewImage={props.handleViewImage}
        photoConfirmed={props.photoConfirmed}
        setPhotoConfirmed={props.setPhotoConfirmed}
        uploadedDateTime={props.uploadedDateTime}
        uploadedPhotoUri={props.uploadedPhotoUri}
        uploadedPreparedPhotoUri={props.uploadedPreparedPhotoUri}
        viewLoading={props.viewLoading}
        setViewLoading={props.setViewLoading}
        submitDisabled={props.submitDisabled}
        isPhotoDisplayed={props.isPhotoDisplayed}
        PermissionError={props.PermissionError}
        descriptionError={props.descriptionError}
        setDescriptionError={props.setDescriptionError}
        messManagementUploadPhotosIn={props.messManagementUploadPhotosIn}
        preparedPhotoUri={props.preparedPhotoUri}
        preparedPhotoLocation={props.preparedPhotoLocation}
        preparedPhotoLoading={props.preparedPhotoLoading}
        preparedPhotoTimestamp={props.preparedPhotoTimestamp}
        handleCapturePreparedPhoto={props.handleCapturePreparedPhoto}
        isPreparedPhotoDisplayed={props.isPreparedPhotoDisplayed}
        preparedImageContainerRef={props.preparedImageContainerRef}
        verify_otp={props.verify_otp}
        handleSendOtp={props.handleSendOtp}
        toWardenSentOtp={props.toWardenSentOtp}
        handleVerifyOtp={props.handleVerifyOtp}
        enteredOtp={props.enteredOtp}
        setEnteredOtp={props.setEnteredOtp}
        isOtpVerified={props.isOtpVerified}
        handleReSendOtp={props.handleReSendOtp}
        singleClick={props.singleClick}
        singleReSendClick={props.singleReSendClick}
    />
  )
}

export default DailyMealDetailsPresentational