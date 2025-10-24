/**
 * @format
 */
import { enableScreens } from 'react-native-screens';
import PushNotification from "react-native-push-notification";

enableScreens();

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);
