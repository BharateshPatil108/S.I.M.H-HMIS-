import React, { useEffect, useState } from 'react';
import { StyleSheet, BackHandler, Alert } from 'react-native';
import { NavigationContainer, useNavigation, CommonActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../Container/SplashScreenContainer';
import DepartmentUserLoginContainer from '../Container/DepartmentUserLoginContainer';
import DrawerNavigator from './DrawerNavigator';
import { Provider, useDispatch } from 'react-redux';
import store from '../../Store/Store';
import { UserProvider, useUser } from '../Utils/UserProvider';
import HomeScreenContainer from '../Container/HomeScreenContainer';
import DailyMealReportContainer from '../Container/DailyMealReportContainer';
import KitchenCleanlinessReportContainer from '../Container/KitchenCleanlinessReportContainer';
import DailyMealDetailsContainer from '../Container/DailyMealDetailsContainer';
import FoodInventoryStockDetailsContainer from '../Container/FoodInventoryStockDetailsContainer';
import KitchenCleanlinessReportSubmitContainer from '../Container/KitchenCleanlinessReportSubmitContainer';
import SubmenuScreen from '../Components/SubmenuScreen';
import ListOfHostelInspectionReportContainer from '../Container/ListOfHostelInspectionReportContainer';
import { useTranslation } from 'react-i18next';
import KitchenCleanlinessReportViewContainer from '../Container/KitchenCleanlinessReportViewContainer';
import HostelInspectionReportViewContainer from '../Container/HostelInspectionReportViewContainer';
import SubmitHostelInspectionReportContainer from '../Container/SubmitHostelInspectionReportContainer';
import InspectionActivityQuestions from '../Container/InspectionActivityQuestions';
import StockDetails from '../Components/uiScreens/StockDetails';
import EditQuestionAnswers from '../Components/EditQuestionAnswers';
import UserProfile from '../Components/uiScreens/UserProfile';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { createNavigationContainerRef } from '@react-navigation/native';
import InternetDisconnected from '../Utils/InternetDisconnected';

const Stack = createNativeStackNavigator();
export const navigationRef = createNavigationContainerRef();

const AppNavigator = ({ shouldRedirectToLogin }) => (
    <Provider store={store}>
      <UserProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName='AuthStack'>
            <Stack.Screen
              name="AuthStack"
              options={{ headerShown: false }}
              children={(props) => (
                <AuthStackNavigator
                  shouldRedirectToLogin={shouldRedirectToLogin}
                />
              )}
            />
            <Stack.Screen
              name="MainStack"
              component={MainStackNavigator}
              options={{ headerShown: false }}
            />
          </Stack.Navigator>
        </NavigationContainer>
        </GestureHandlerRootView>
      </UserProvider>
    </Provider>
  );

const AuthStackNavigator = ({ shouldRedirectToLogin }) => {
  const navigation = useNavigation();
  const { logInState } = useUser();
  const [prevShouldRedirect, setPrevShouldRedirect] = useState(null);

useEffect(() => {
  setPrevShouldRedirect(shouldRedirectToLogin);
  if (shouldRedirectToLogin) {
    // if (logInState) {
    //   navigation.navigate("HomeScreen");
    // } else {
    //   navigation.navigate("LoginScreen");
    // }
  }
}, [shouldRedirectToLogin, prevShouldRedirect]);


  // If shouldRedirectToLogin is true, navigate to the NoInternet screen
  // useEffect(() => {
  //   if (shouldRedirectToLogin && navigationRef.isReady()) {
  //       const routes = navigation.getState()?.routes;
  //       const updatedRoutes = routes.filter(route => route.name !== "NoInternet");
  //       navigation.dispatch(
  //         CommonActions.reset({
  //           index: updatedRoutes?.length - 1,
  //           routes: updatedRoutes,
  //         })
  //       );
  //   }
  // }, [shouldRedirectToLogin]);

  return (
    <Stack.Navigator initialRouteName='SplashScreen'>
      <Stack.Screen
        name="SplashScreen"
        component={SplashScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name='LoginScreen'
        component={DepartmentUserLoginContainer}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name='HomeScreen'
        component={HomeScreenContainer}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NoInternet"
        component={InternetDisconnected}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const MainStackNavigator = () => {
  // const navigation = useNavigation();

  // useEffect(() => {
  //   const backAction = () => {
  //     // If you're on the home screen or the main part of your app, exit the app
  //     Alert.alert('Exit App', 'Are you sure you want to exit?', [
  //       {
  //         text: 'Cancel',
  //         onPress: () => null,
  //         style: 'cancel',
  //       },
  //       { text: 'Yes', onPress: () => BackHandler.exitApp()},
  //     ]);
  //     return true; // Prevent default back button behavior
  //   };

  //   const backHandler = BackHandler.addEventListener(
  //     'hardwareBackPress',
  //     backAction
  //   );

  //   return () => backHandler.remove();
  // }, [navigation]);

  const { t } = useTranslation(); // Hook to access translation

  return (
    <Stack.Navigator>
      <Stack.Screen
        name='Drawer'
        component={DrawerNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
      name="SubmenuScreen" 
      component={SubmenuScreen} 
      options={{ headerShown: true,
        title:""
       }}
      />
      <Stack.Screen
      name="Daily Meal Report"
      component={DailyMealReportContainer}
      options={{ title: t('Daily_Meal_report') }} 
      />
      <Stack.Screen 
      name="Kitchen Cleanliness Report" 
      component={KitchenCleanlinessReportContainer}
      options={{ title: t('Kitchen_Cleanliness_Report') }} 
      />
      <Stack.Screen
      name="Food Inventory Stock Details" 
      component={FoodInventoryStockDetailsContainer}
      options={{ title: t('Food_Inventory_Stock_Details') }} 
      />
      <Stack.Screen
      name="Kitchen Cleanliness Report Submit" 
      component={KitchenCleanlinessReportSubmitContainer} 
      options={{ title: t('Kitchen_Cleanliness_Report_Submit') }} 
      />
      <Stack.Screen
      name="Kitchen Cleanliness Report View"
      component={KitchenCleanlinessReportViewContainer} 
      options={{ title: t('Kitchen_Cleanliness_Report_View') }}
      />
      <Stack.Screen
      name="Daily Meal Details" 
      component={DailyMealDetailsContainer}
      options={{ title: t('Daily_Meal_Details') }}
      />
      <Stack.Screen 
      name="List of Hostel Inspection Report"
      component={ListOfHostelInspectionReportContainer}
      options={{ title: t('List_of_Hostel_Inspection_Report') }}
      />
      <Stack.Screen
      name="Hostel Inspection Report View"
      component={HostelInspectionReportViewContainer}
      options={{title: t('Hostel_Inspection_Report_View')}}
      />
      <Stack.Screen
      name="Submit Hostel Inspection Report"
      component={SubmitHostelInspectionReportContainer}
      options={{title: t('Submit_Hostel_Inspection_Report')}}
      />
      <Stack.Screen
      name="Inspection Activity Questions"
      component={InspectionActivityQuestions}
      options={{title: t('Inspection_Activity_Questions')}}
      />
      <Stack.Screen
      name="Stock Deatils"
      component={StockDetails}
      options={{title: t('stock_Details')}}
      />
      <Stack.Screen
      name="Edit Answers"
      component={EditQuestionAnswers}
      options={{title: t('edit_Answers')}}
      />
      <Stack.Screen
        name="Profile"
        component={UserProfile}
        options={{title: t('profile')}}
      />
    </Stack.Navigator>
  );
};


export default AppNavigator;

const styles = StyleSheet.create({});
