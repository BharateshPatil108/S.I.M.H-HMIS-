import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Image, StyleSheet, Text, View } from 'react-native';
import { SplashScreenStyle } from '../Styles/SplashScreenStyle';
import Loading from '../Utils/loading';
import * as Color from '../res/Color';
import string from '../res/String';

const SplashScreenPresentation = ({navigation}) => {
  const imageScaleAnim = useRef(new Animated.Value(0)).current;
  const textTranslateXAnim = useRef(new Animated.Value(-300)).current;
  const fadeInAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Image zoom in and out animation
    Animated.sequence([
      Animated.timing(imageScaleAnim, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease),
      }),
      Animated.timing(imageScaleAnim, {
        toValue: 0,
        duration: 3000,
        useNativeDriver: true,
        easing: Easing.inOut(Easing.ease),
      }),
    ]).start();

    // Text slide in animation
    Animated.timing(textTranslateXAnim, {
      toValue: 0,
      duration: 4000,
      useNativeDriver: true,
      easing: Easing.out(Easing.exp),
    }).start();

    // Fade in animation for the entire component
    Animated.timing(fadeInAnim, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();
  }, [navigation]);

  return (
    <Animated.View style={[SplashScreenStyle.splashScreenContainer, { backgroundColor: Color.primary, opacity: fadeInAnim }]}>
      <View style={styles.textImageContainer}>
        <Animated.Image
          source={require('../../Asset/images/gvtlogo.png')} // Provide the path to your logo image
          style={[
            SplashScreenStyle.splashScreenLogo,
            {
              transform: [{ scale: imageScaleAnim }],
            },
          ]}
        />
        <Animated.Text
          style={[
            SplashScreenStyle.splashScreenText,
            {
              transform: [{ translateX: textTranslateXAnim }],
            },
          ]}
        >
          {string.nilaya}
        </Animated.Text>
      </View>
      {/* <Loading loading={props.loading} /> */}
    </Animated.View>
  );
};

export default SplashScreenPresentation;

const styles = StyleSheet.create({
  textImageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
