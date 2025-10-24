import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text , ScrollView, SafeAreaView } from 'react-native';
import QuestionComponent from '../QuestionComponent';
import { useTranslation } from 'react-i18next';
import LineDotsLoader from '../LineDotsLoader';
import AsyncStorage from '@react-native-async-storage/async-storage';

const KitchenCleanlinessReportSubmit = (props) => {
  const { t } = useTranslation();
    const [language, setLanguage] = useState('en'); 
    const ChangeLanguage = AsyncStorage.getItem('appLanguage')
  
    useEffect(() => {
      const loadLanguagePreference = async () => {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');
        if (savedLanguage) {
          setLanguage(savedLanguage);
        }
      };
      loadLanguagePreference();
    }, [ChangeLanguage]);


  return (
    <SafeAreaView style={styles.container}>
<ScrollView contentContainerStyle={styles.scrollContainer}>
  {props.Loading ? (
    <View style={styles.loading}>
    <LineDotsLoader color="#094e85" size={15} dotsNumber={7} betweenSpace={8} />
  </View>
  ):(
    <>
    <View style={styles.header}>
    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('hostelcode')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ props.hostel_Code }</Text>
    </View>

    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('date')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ props.date}</Text>
    </View>

    <View style={styles.infoRow}>
      <Text style={styles.label}>{t('Report_Time')}</Text>
      <Text style={styles.colon}>:</Text>
      <Text style={styles.value}>{ props.mealType}</Text>
    </View>
    </View>


    <View style={styles.nextComponent}> 
    {props.questionList && props.questionList[props.currentQuestion] ? (
        <QuestionComponent
            questionTextList={props.questionList[props.currentQuestion]}
            question = {language == 'en' ? props.questionList[props.currentQuestion]?.question : props.questionList[props.currentQuestion]?.question_k}
            currentQuestionIndex={props.currentQuestion}
            totalQuestions={props.questionList?.length}
            onNext={props.handleNextQuestion}
            onBack={props.handleBackQuestion}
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
            isPhotoDisplayed = {props.isPhotoDisplayed}
            kitchenCleanlinessReportPhotoUploadIn={props.kitchenCleanlinessReportPhotoUploadIn}
        />
      ) : (
        <Text style={styles.errorText}>{t('internetError')}</Text>
      )}
    </View>  

    {props.PermissionError && (
      <Text style={styles.errorText}>{props.PermissionError}</Text>
    )}
    </>
  )}
    </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    },
  header: {
    alignSelf: 'center'
    },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    },
  label: {
    fontSize: 16,
    color: 'blue',
    fontWeight: '600',
    width: 120,
    lineHeight: 20,
    },
  value: {
    fontSize: 16,
    color: '#000',
    lineHeight: 20,
    flexWrap: 'wrap',
    },
  colon: {
    marginHorizontal: 10,
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
    },
  nextComponent: {
      marginTop: 30,
    },
    errorText : {
      marginTop: 20,
      color: 'red',
      justifyContent: 'center',
      alignSelf: 'center',
      fontWeight: 'bold',
      fontSize: 16,
    },
});

export default KitchenCleanlinessReportSubmit;
