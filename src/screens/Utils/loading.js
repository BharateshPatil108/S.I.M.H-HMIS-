import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {SplashScreenStyle} from '../Styles/SplashScreenStyle';

const loading = (props) => {
  return (
    <ActivityIndicator
        animating={props.loading}
        color="#FFFFFF"
        size="large"
        style={SplashScreenStyle.activityIndicator}
      />
  )
}

export default loading

const styles = StyleSheet.create({})