import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Animated, ScrollView, ActivityIndicator, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ViewShot from 'react-native-view-shot';
import { useTranslation } from 'react-i18next';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons'

const QuestionComponent = (props) => {
  const { t } = useTranslation();
  const [slideAnim] = useState(new Animated.Value(0));

  const handlePress = (direction) => {
    if (direction === 'next') {
      props.handleSubmitButton();

    } else {
    // console.log("back pressed");
      props.handleViewAnswers();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <Animated.View style={{ transform: [{ translateX: slideAnim }] }}>
      <View style={styles.questionContainer}>
        <Text style={styles.questionIndex}>
          Question {props.currentQuestionIndex + 1} of {props.totalQuestions}
        </Text>
        <Text style={styles.questionText}>{props.question}</Text>
        
        <View style={styles.answerContainer}>
          <TouchableOpacity onPress={() => { props.handleAnswerChange(true) }} 
          style={[styles.yesAnswerButton ,props.answer === true && styles.selectedAnswer]}>
            <Icon name="check" size={30} color={props.answer === true ? "#fff" : "green"} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { props.handleAnswerChange(false) }} 
          style={[styles.noAnswerButton,props.answer === false && styles.answer]}>
            <Icon name="close" size={30} color={props.answer === false ? "#fff" : "red"} />
          </TouchableOpacity>
        </View>
  
        {[1, 2, 3, 4].includes(props.level_id) ? (
          <View style={styles.infoRow}>
            <Text style={styles.label}>{t('remarks')} :</Text>
            <TextInput  
                style={styles.input}
                value={props.inspectionRemarks}
                onChangeText={props.setInspectionRemarks}
                maxLength={150}
                numberOfLines={3}
                placeholder={`Enter remark for question ${props.currentQuestionIndex + 1}`}
                placeholderTextColor="#888"
            />
          </View>
        ) : null}
  
        {!props.photoUri && !props.location && (
          <TouchableOpacity onPress={() => {
          props.capturePhotoWithLocation();
          props.setViewLoading(true);
        }} disabled={props.imgLoading}
        style={[props.imgLoading ? styles.disabledButton : styles.captureButton]}>
          <Text style={styles.captureButtonText}>{t('capture')}</Text>
          <Icon name="camera-alt" size={30} color={props.imgLoading ? 'gray' : 'white'} />
        </TouchableOpacity>
        )}

        {props.viewLoading || props.imgLoading ? (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#285b90" style={styles.loadingIndicator} />
            <Text style={styles.loadingText}>Loading..</Text>
          </View>
        ) : props.photoUri && props.location ? (
          <>

        <TouchableOpacity onPress={()=> {
          props.capturePhotoWithLocation();
          props.setViewLoading(true);
        }} style={styles.reCaptureButton}>
            <Text style={styles.captureButtonText}>{t('re_capture')}</Text>
            <Icon name="camera-alt" size={30} color="white" />
          </TouchableOpacity>

            <ViewShot style={styles.imageContainer} ref={props.imageContainerRef}>
              <Image 
                style={styles.capturedImage} 
                source={{ uri: props.photoUri }}
              />
              <View style={styles.textOverlay}>
                <Text style={styles.locationText}>Latitude: {props.location?.latitude}</Text>
                <Text style={styles.locationText}>Longitude: {props.location?.longitude}</Text>
                <Text style={styles.locationText}>TimeStamp: {props.timestamp}</Text>
              </View>
            </ViewShot>
  
          </>
        ) : null}
  
        {props.currentQuestionIndex === props.totalQuestions - 1 && [1, 2, 3, 4].includes(props.level_id) && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>{t('final_Description')} :</Text>
            <TextInput
              style={[styles.input, { marginTop: 10 }]}
              value={props.description}
              onChangeText={props.setDescription}
              maxLength={150}
              numberOfLines={3}
              placeholder="Enter final description"
              placeholderTextColor="#888"
            />
          </View>
        )}
  
          { props.currentQuestionIndex === props.totalQuestions - 1 ? (
            <TouchableOpacity
            style={[
              styles.submitContainer,
              props.submitDisabled || props.viewLoading || props.answer === null ? { backgroundColor: "#ccc" } : { backgroundColor: "#1772a9" },
            ]}
            onPress={props.handleSubmitButton}
            disabled={props.submitDisabled || props.viewLoading || props.answer === null || props.kitchenCleanlinessReportPhotoUploadIn}
          >
            <Text style={styles.submitText}>{t('submit')}</Text>
          </TouchableOpacity>
          ): null}
          

          </View>
          </Animated.View>
          
          <View style={styles.arrowContainer}>
        {props.currentQuestionIndex > 0 && (
          <LinearGradient
          colors={['#4c669f', '#3b5998', '#192f6a']} 
          style={styles.gradientButton}
        >
          <TouchableOpacity onPress={() => handlePress('back')} style={styles.arrowNextButton}>
            <Text style={styles.arrowText}>{t('View_Ans')}</Text>
          </TouchableOpacity>
          </LinearGradient>
          )}

        <View style={styles.flexSpacer} />

        {props.currentQuestionIndex < props.totalQuestions - 1 && (
          <TouchableOpacity 
          onPress={() => handlePress('next')} 
          style={[
            styles.arrowNextButton, 
            props.answer === null && { backgroundColor: '#ccc' } // Disabled state
          ]}
          disabled={props.answer === null || props.oneTimeClickNext || props.viewLoading || props.imgLoading || props.kitchenCleanlinessReportPhotoUploadIn}
        >
          <LinearGradient
            colors={props.answer === null || props.viewLoading || props.oneTimeClickNext || props.imgLoading ? ['#ccc', '#ccc'] : ['#4c669f', '#3b5998', '#192f6a']} 
            style={styles.gradientButton}
          >
            <Text style={[styles.arrowText, props.answer === null || props.viewLoading || props.imgLoading || props.oneTimeClickNext && { color: '#999' }]}>
              {t('next')}
            </Text>
            <Ionicons 
              name="arrow-forward-circle" 
              size={24} 
              color={props.answer === null || props.viewLoading || props.oneTimeClickNext ? '#999' : 'white'} 
              style={styles.arrowIcon}
            />
          </LinearGradient>
        </TouchableOpacity>        
        )}
          </View>
  </ScrollView>
  );
  
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  questionContainer: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#F7F7F7',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },  
    shadowOpacity: 0.3,                     
    shadowRadius: 10,                       
    elevation: 10,                          
  },
  questionIndex: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4081EC',
    marginBottom: 10,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  answerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
  },
  yesAnswerButton: {
    padding: 5,
    borderRadius: 40,
    width: 80,
    height: 80,
    backgroundColor: '#E7EFF9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#285b90',
  },
  noAnswerButton: {
    padding: 5,
    borderRadius: 40,
    width: 80,
    height: 80,
    backgroundColor: '#E7EFF9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#285b90',
  },
  answer: {
    backgroundColor: 'red',
  },
  selectedAnswer: {
    backgroundColor: 'green',
  },
  infoRow: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
label: {
    fontSize: 16,
    color: 'blue',
    fontWeight: '600',
    width: 120,
  },
value: {
    fontSize: 16,
    flex: 1,
    color: '#000',
  },
  captureButton: {
    backgroundColor: '#285b90',
    padding: 10,
    borderRadius: 30,
    alignSelf:'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop:30,
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 30,
    alignSelf:'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop:30,
    marginBottom: 20,
    opacity: 0.6,
  },
  reCaptureButton: {
    backgroundColor: '#285b90',
    padding: 10,
    borderRadius: 30,
    alignSelf:'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop:30,
    marginBottom: 20,
  },
  imageContainer: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    position: 'relative',
    borderRadius: 10,
    borderColor: '#285b90',
    borderWidth: 1,
    overflow: 'hidden',
  },
  capturedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  textOverlay: {
    position: 'absolute',
    bottom: 5,
    left: 5,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 5,
    borderRadius: 5,
  },
  locationText: {
    color: '#fff',
    fontSize: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    color: '#333',
  },
  captureButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    paddingRight: 10,
  },
  submitContainer:{
    paddingHorizontal: 30,
    paddingVertical: 15,
    backgroundColor: '#1772a9',
    alignItems: 'center',
    alignSelf: 'center',
    top: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  submitText:{
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  highlight: {
    backgroundColor: 'green',
  },
  arrowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    paddingLeft: 20,
    paddingRight: 20,
  },
  flexSpacer: {
    flex: 1,
  },
  nextIcon: {
    transform: [{ rotate: '180deg' }],
  },
  arrowNextButton: {
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 25,
  },
  loadingIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  loadingOverlay: {
    position: 'static',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  loadingText: {
    marginTop: 10,
    color: '#285b90',
    fontSize: 16,
    fontWeight: 'bold',
  },
  arrowText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  arrowIcon: {
    marginLeft: 8,
  },
});

export default QuestionComponent;
