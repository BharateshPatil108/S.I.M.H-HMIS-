import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import ViewShot from 'react-native-view-shot';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useTranslation} from 'react-i18next';
import LineDotsLoader from '../LineDotsLoader';
import ImageViewer from 'react-native-image-zoom-viewer';

const DailyMealDetails = props => {
  const {t} = useTranslation();

  return (
    <SafeAreaView style={styles.container}>
      {props.viewLoading ? (
        <View>
          <LineDotsLoader
            style={{alignSelf: 'center'}}
            color="#094e85"
            size={15}
            dotsNumber={7}
            betweenSpace={8}
          />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.card}>
            {props.useActionToShowOrHide && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>{t('hostelcode')}</Text>
                <Text style={styles.colon}>:</Text>
                <Text style={styles.value}>{props.hostel_Code}</Text>
              </View>
            )}

            {props.value === 'Submit' ? (
              <View style={styles.infoRow}>
                <Text style={styles.label}>{t('date')}</Text>
                <Text style={styles.colon}>:</Text>
                <Text style={styles.value}>{props.date}</Text>
              </View>
            ) : (
              <View style={styles.infoRow}>
                <Text style={styles.label}>{t('Submission_Date_Time')}</Text>
                <Text style={styles.colon}>:</Text>
                <Text style={styles.value}>{props.uploadedDateTime}</Text>
              </View>
            )}

            <View style={styles.infoRow}>
              <Text style={styles.label}>{t('meal_type')}</Text>
              <Text style={styles.colon}>:</Text>
              <Text style={styles.value}>{props.mealType}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>{t('menu')}</Text>
              <Text style={styles.colon}>:</Text>
              <Text style={styles.value}>{props.menu}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>
                {t('description')}
                <Text style={{color: 'red'}}> *</Text>
              </Text>
              <Text style={styles.colon}>:</Text>
              {props.value === 'Submit' ? (
                <View style={{flex: 1}}>
                  <TextInput
                    style={styles.input}
                    value={props.description}
                    onChangeText={text => {
                      props.setDescription(text);
                      props.setDescriptionError('');
                    }}
                    placeholder={t('ent_meal_desc')}
                    maxLength={150}
                    numberOfLines={3}
                    placeholderTextColor="#888"
                  />

                  {props.descriptionError ? (
                    <Text style={styles.descerrorText}>
                      {t('descriptionError')}
                    </Text>
                  ) : null}
                </View>
              ) : (
                <Text style={styles.input}>{props.description}</Text>
              )}
            </View>

            <View style={styles.photoSection}>
              <View style={styles.photoHeader}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>{t('ser_photo')} 
                    <Text style={{color: 'red'}}> *</Text>
                  </Text>
                  <Text style={styles.colon}>:</Text>
                </View>

                {props.useActionToShowOrHide &&
                  !props.isPhotoDisplayed &&
                  !props.servedPhotoUri &&
                  !props.servedPhotoLocation && (
                    <TouchableOpacity
                      style={[
                        props.loading || props.imgLoading
                          ? styles.disabledButton
                          : styles.captureButton,
                      ]}
                      disabled={props.loading || props.imgLoading}
                      onPress={() => {
                        props.capturePhotoWithLocation();
                        // console.log('type:-serve');
                      }}>
                      <Text style={styles.captureButtonText}>
                        {t('capture')}
                      </Text>
                      <Icon
                        name="camera-alt"
                        size={30}
                        color={props.loading ? 'gray' : 'white'}
                      />
                    </TouchableOpacity>
                  )}
              </View>

              {!props.useActionToShowOrHide && !props.uploadedPhotoUri && (
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={() => props.handleViewImage('serve')}>
                  <Text style={styles.submitButtonText}>{t('View_Image')}</Text>
                </TouchableOpacity>
              )}

              {props.uploadedPhotoUri && (
                <View style={styles.imageContainer}>
                  <ImageViewer
                    imageUrls={[{url: props.uploadedPhotoUri}]}
                    enableSwipeDown={true}
                    renderIndicator={() => null}
                  />
                </View>
              )}

              {props.loading || props.imgLoading ? (
                <View style={styles.loadingOverlay}>
                  <ActivityIndicator
                    size="large"
                    color="#285b90"
                    style={styles.loadingIndicator}
                  />
                  <Text style={styles.loadingText}>Loading..</Text>
                </View>
              ) : props.servedPhotoUri && props.servedPhotoLocation ? (
                <>
                  {!props.isOtpVerified && (
                    <TouchableOpacity
                    onPress={() => {
                      props.capturePhotoWithLocation();
                    }}
                    style={styles.captureButton}>
                    <Text style={styles.captureButtonText}>
                      {t('re_capture')}
                    </Text>
                    <Icon name="camera-alt" size={30} color="white" />
                  </TouchableOpacity>
                  )}

                  <ViewShot
                    style={styles.imageContainer}
                    ref={props.imageContainerRef}>
                    {props.servedPhotoUri && (
                      <Image
                        style={styles.capturedImage}
                        source={{uri: props.servedPhotoUri}}
                      />
                    )}
                    <View style={styles.textOverlay}>
                      {/* <Text style={styles.locationText}>
                        Latitude: {props.servedPhotoLocation.latitude}
                      </Text>
                      <Text style={styles.locationText}>
                        Longitude: {props.servedPhotoLocation.longitude}
                      </Text> */}
                      <Text style={styles.locationText}>
                        TimeStamp: {props.servedPhotoTimestamp}
                      </Text>
                    </View>
                  </ViewShot>
                </>
              ) : (
                ''
              )}
            </View>

            {/* Prepared Photo Section */}
            <View style={styles.photoSection}>
              <View style={styles.photoHeader}>
                <View style={styles.infoRow}>
                  <Text style={styles.label}>{t('pre_photo')} 
                    <Text style={{color: 'red'}}> *</Text>
                  </Text>
                  <Text style={styles.colon}>:</Text>
                </View>

                {props.useActionToShowOrHide &&
                  !props.preparedPhotoUri &&
                  !props.preparedPhotoLocation && (
                    <TouchableOpacity
                      style={[
                        props.loading || props.imgLoading
                          ? styles.disabledButton
                          : styles.captureButton,
                      ]}
                      disabled={props.loading || props.imgLoading}
                      onPress={() => {
                        props.handleCapturePreparedPhoto();
                        // console.log('type:-prepare');
                      }}>
                      <Text style={styles.captureButtonText}>
                        {t('capture')}
                      </Text>
                      <Icon
                        name="camera-alt"
                        size={30}
                        color={props.loading ? 'gray' : 'white'}
                      />
                    </TouchableOpacity>
                  )}
              </View>

              {props.preparedPhotoLoading || props.imgLoading ? (
                <View style={styles.loadingOverlay}>
                  <ActivityIndicator
                    size="large"
                    color="#285b90"
                    style={styles.loadingIndicator}
                  />
                  <Text style={styles.loadingText}>Loading..</Text>
                </View>
              ) : props.preparedPhotoUri && props.preparedPhotoLocation ? (
                <>
                {!props.isOtpVerified && (
                  <TouchableOpacity
                    onPress={() => {
                      props.handleCapturePreparedPhoto();
                      // console.log('type:-prepare');
                    }}
                    style={styles.captureButton}>
                    <Text style={styles.captureButtonText}>
                      {t('re_capture')}
                    </Text>
                    <Icon name="camera-alt" size={30} color="white" />
                  </TouchableOpacity>
                )}

                  <ViewShot
                    style={styles.imageContainer}
                    ref={props.preparedImageContainerRef}>
                    {props.preparedPhotoUri && (
                      <Image
                        style={styles.capturedImage}
                        source={{uri: props.preparedPhotoUri}}
                      />
                    )}
                    <View style={styles.textOverlay}>
                      {/* <Text style={styles.locationText}>
                        Latitude: {props.preparedPhotoLocation.latitude}
                      </Text>
                      <Text style={styles.locationText}>
                        Longitude: {props.preparedPhotoLocation.longitude}
                      </Text> */}
                      <Text style={styles.locationText}>
                        TimeStamp: {props.preparedPhotoTimestamp}
                      </Text>
                    </View>
                  </ViewShot>
                </>
              ) : (
                ''
              )}
            </View>

            {!props.useActionToShowOrHide &&
              !props.uploadedPreparedPhotoUri && (
                <TouchableOpacity
                  style={styles.submitButton}
                  onPress={() => props.handleViewImage('prepare')}>
                  <Text style={styles.submitButtonText}>{t('View_Image')}</Text>
                </TouchableOpacity>
              )}

            {props.uploadedPreparedPhotoUri && (
              <View style={styles.imageContainer}>
                <ImageViewer
                  imageUrls={[{url: props.uploadedPreparedPhotoUri}]}
                  enableSwipeDown={true}
                  renderIndicator={() => null}
                />
              </View>
            )}

            {props.value === 'Submit' && (
              <>
                {props.verify_otp && !props.toWardenSentOtp && (
                  <View style={styles.infoRow}>
                    <Text style={styles.label}>
                      {t('verify_otp_with_warden')}
                    </Text>
                    <Text style={styles.colon}>:</Text>
                    <TouchableOpacity
                      style={[styles.sendOtpButton,
                        !(props.preparedPhotoUri && props.servedPhotoUri && !props.singleClick) && { opacity: 0.5 }
                      ]}
                      onPress={props.handleSendOtp}
                      disabled={!(props.preparedPhotoUri && props.servedPhotoUri)}
                    >
                      <Text style={styles.submitButtonText}>
                        {t('send_otp')}
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

                {props.toWardenSentOtp && !props.isOtpVerified && (
                  <>
                    <View style={styles.infoRow}>
                      <TextInput
                        style={styles.enterField}
                        maxLength={4}
                        keyboardType="number-pad"
                        value={props.enteredOtp}
                        onChangeText={props.setEnteredOtp}
                        placeholder={t('ent_otp')}
                        placeholderTextColor="#888"
                      />
                      <Text style={styles.colon}>:</Text>
                      <TouchableOpacity
                        style={styles.sendOtpButton}
                        onPress={props.handleVerifyOtp}>
                        <Text style={styles.submitButtonText}>
                          {t('verify_otp')}
                        </Text>
                      </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={[styles.sendOtpButton, {marginLeft: 80, marginRight: 80}, props.singleReSendClick && { opacity: 0.5 }]}
                        onPress={props.handleReSendOtp}
                        disabled={props.singleReSendClick}>
                        <Text style={styles.submitButtonText}>
                          {t('resend_otp')}
                        </Text>
                    </TouchableOpacity>
                  </>
                )}

                {props.isOtpVerified && (
                  <Text style={{color: 'green', fontSize: 18}}>
                    {t('sucess_otp_veri')}
                  </Text>
                )}
              </>
            )}

            {props.value === 'Submit' && (
              <TouchableOpacity
                style={[
                  styles.submitButton,
                  props.submitDisabled ||
                  !props.servedPhotoUri ||
                  !props.preparedPhotoUri ||
                  props.loading ||
                  props.preparedPhotoLoading ||
                  (props.verify_otp && !props.isOtpVerified)
                    ? {backgroundColor: '#ccc'}
                    : {backgroundColor: '#1772a9'},
                ]}
                onPress={props.handleSubmitButton}
                disabled={
                  (props.submitDisabled ||
                  !props.servedPhotoUri ||
                  props.loading ||
                  props.preparedPhotoLoading ||
                  !props.preparedPhotoUri ||
                  props.messManagementUploadPhotosIn ||
                  (props.verify_otp && !props.isOtpVerified))
                }>
                {(props.loading ||
                props.setPreparedPhotoLoading ||
                props.messManagementUploadPhotosIn) ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.submitButtonText}>{t('submit')}</Text>
                )}
              </TouchableOpacity>
            )}

            {props.PermissionError && (
              <Text style={styles.errorText}>{props.PermissionError}</Text>
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default DailyMealDetails;
const styles = StyleSheet.create({
  scrollContainer: {
    padding: 10,
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginLeft: 20,
    marginRight: 20,
    padding: 15,
    elevation: 4, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOpacity: 0.2,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
  },
  photoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  photoSection: {
    marginTop: 20,
    backgroundColor: '#fff',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  enterField: {
    borderColor: '#ccc',
    borderWidth: 2,
    borderRadius: 15,
    color: '#000',
    fontSize: 16,
  },
  infoSendOtpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 16,
    color: 'blue',
    fontWeight: '600',
    width: 120,
    lineHeight: 22,
  },
  value: {
    fontSize: 15,
    flex: 1,
    lineHeight: 20,
    color: '#000',
    flexWrap: 'wrap',
  },
  colon: {
    marginHorizontal: 10,
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 8,
    color: '#333',
    flexWrap: 'wrap',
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
  captureButton: {
    backgroundColor: '#285b90',
    padding: 10,
    borderRadius: 30,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row', // Align icon and text in a row
    justifyContent: 'center',
    marginBottom: 10,
  },
  captureButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    paddingRight: 10,
  },
  imageContainer: {
    width: 250,
    height: 250,
    marginTop: 40,
    alignSelf: 'center',
    position: 'relative',
    borderRadius: 10,
    borderColor: '#285b90',
    borderWidth: 1,
    overflow: 'hidden',
    marginBottom: 20,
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
    // backgroundColor: 'rgba(0, 0, 0, 0.3)',
    padding: 5,
    borderRadius: 5,
  },
  locationText: {
    color: 'white',
    fontSize: 12,
  },
  submitButton: {
    width: 160,
    padding: 5,
    backgroundColor: '#1772a9',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  sendOtpButton: {
    marginLeft: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#1772a9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  disabledButton: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 30,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    marginBottom: 20,
    opacity: 0.6,
  },
  errorText: {
    marginTop: 20,
    color: 'red',
    justifyContent: 'center',
    alignSelf: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
  descerrorText: {
    color: 'red',
    fontSize: 14,
    marginTop: 5,
    flexWrap: 'wrap',
  },
});
