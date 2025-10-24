import { StyleSheet } from 'react-native';

export const SplashScreenStyle = StyleSheet.create({
  splashScreenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: '#255383', // Change this to the background color you want
  },
  splashScreenLogo: {
    width: 250, // Adjust the width as needed
    height: 250, // Adjust the height as needed
    marginBottom:-50
  },
  splashScreenText: {
    fontSize: 25, // Adjust the font size as needed
    fontWeight: 'bold', // Change to the desired font weight
    color: '#fff', // Change to the desired text color
    textAlign: 'center', // Center the text
    marginBottom: 0, // Remove any margin at the bottom
  },
  textImageContainer: {
    alignItems: 'center', // Center the items horizontally
  },
  activityIndicator: {
    alignItems: 'center',
    height: 80,  
  },
});
