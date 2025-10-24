import React from 'react';
import { StatusBar, View, StyleSheet } from 'react-native';

const CustomStatusBar = ({ backgroundColor, ...props }) => (
  <View style={[styles.statusBar, { backgroundColor }]}>
    <StatusBar translucent backgroundColor={backgroundColor} {...props} />
  </View>
);

const styles = StyleSheet.create({
  statusBar: {
    height: 25,
  },
});

export default CustomStatusBar;
