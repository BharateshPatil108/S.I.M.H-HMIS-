import React, { useEffect, useState } from 'react'
import SplashScreenPresentation from "../Presentational/SplashScreenPresentation";
import { useNavigation } from '@react-navigation/native';

const SplashScreenContainer = () => {
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  // on loding
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
      navigation.navigate('LoginScreen');
    }, 3000)
  }, [])

  // useEffect(() => {
  //   const checkVersionAndConnectivity = async () => {
 
  //     try {
  //       const currentVersion = await VersionCheck.getCurrentVersion();
  //       const latestVersion = await VersionCheck.getLatestVersion({ provider: 'playStore' });
 
  //       if (latestVersion && latestVersion !== currentVersion) {
  //         Alert.alert(
  //           "",
  //           "Please update to the latest version",
  //           [
  //             {
  //               text: "Cancel",
  //               onPress: () => BackHandler.exitApp(),
  //             },
  //             {
  //               text: 'Yes',
  //               onPress: () => Linking.openURL("https://play.google.com/store/apps/details?id=com.hmis"),
  //             },
  //           ]
  //         );
  //       }
  //     } catch (error) {
  //       console.log("Error checking version:", error);
  //     }
  //   };
 
  //   checkVersionAndConnectivity();
  // }, [navigation]);

  return (
    <SplashScreenPresentation
      loading={loading}
    ></SplashScreenPresentation>
  )
}

export default SplashScreenContainer
