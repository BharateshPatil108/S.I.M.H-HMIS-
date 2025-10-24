import { KeyboardAvoidingView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import string from '../res/String'

const FooterView = () => {
  return (
    <KeyboardAvoidingView   style={ styles.footerView}>
    <Text style={ styles.footerText}>{string.footerLineOne} </Text>
    <Text style={ styles.footerText}>{string.footerLineTwo}</Text>
  </KeyboardAvoidingView >
  )
}

export default FooterView

const styles = StyleSheet.create({
    footerView: {
        height:45,
        width:"100%",
        alignSelf: 'stretch',
        alignItems: 'center',
        justifyContent:'center',
        position: 'absolute',
        bottom:0,
        backgroundColor: '#000',
      },
      footerText: {
        color: '#FFF',
        fontSize: 8,
        backgroundColor: '#000',
      },
})