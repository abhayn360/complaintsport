import {View, Text, useColorScheme, LogBox} from 'react-native';
import React from 'react';
import {
  CardStyleInterpolators,
  createStackNavigator,
} from '@react-navigation/stack';
import {NavigationContainer} from '@react-navigation/native';
import UploadImage from '../screens/dashboard/UploadImage';
import Main from '../screens/dashboard/Main';
import NavigationService from '../global/NavigationService';
import AnalysisResults from '../screens/prediction/AnalysisResult';
import Login from '../screens/login/Login';
import Register from '../screens/register/Register';
import Splash from '../screens/splash/Splash';
import ForgotPassword from '../screens/forgotPassword/ForgotPassword';
import History from '../screens/dashboard/History';
import Profile from '../screens/profile/Profile';
import ChangePassword from '../screens/profile/changePassword/ChangePassword';
import {Provider} from 'react-redux';
import store from '../store/Store';
const Stack = createStackNavigator();

export default function Route() {
  const themeScheme = useColorScheme();

  LogBox.ignoreLogs(['Warning: ...']); // Ignore log notification by message
  LogBox.ignoreAllLogs(); //Ignore all log notifications

  return (
    <Provider store={store}>
      <NavigationContainer
        ref={navigatorRef =>
          NavigationService.setTopLevelNavigator(navigatorRef)
        }
        // theme={themeScheme === 'dark' ? darkTheme : lightTheme}
      >
        <Stack.Navigator
          initialRouteName="main"
          screenOptions={{
            headerShown: false,
            gestureEnabled: false,
            cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
          }}>
          <Stack.Screen name="splash" component={Splash} />
          <Stack.Screen name="login" component={Login} />
          <Stack.Screen name="history" component={History} />
          <Stack.Screen name="forgot-password" component={ForgotPassword} />
          <Stack.Screen name="register" component={Register} />
          <Stack.Screen name="main" component={Main} />
          <Stack.Screen name="upload-image" component={UploadImage} />
          <Stack.Screen name="analysis-result" component={AnalysisResults} />
          <Stack.Screen name="profile" component={Profile} />
          <Stack.Screen name="change-password" component={ChangePassword} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
