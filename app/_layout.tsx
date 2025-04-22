// import SplashScreen from '../Screens/SplashScreen';
// import 'react-native-reanimated';
// import OnboardingScreen from '@/Screens/OnboardingScreen ';

// export default function RootLayout() {
//   return < OnboardingScreen />;
// }




import React from "react";
import { createStackNavigator } from '@react-navigation/stack';
import Auth from "@/Screens/Auth";
import SignUp from "@/Screens/SignUp";
import OnboardingScreen from "@/Screens/OnboardingScreen ";

import SplashScreen from "@/Screens/SplashScreen"; 



type RootStackParamList = {// הגדרת סוגי מסכים
  SplashScreen:undefined;
    Auth: undefined; 
    SignUp: undefined
    OnboardingScreen:undefined
};

const Stack = createStackNavigator<RootStackParamList>();//יצירת הstack ניווט עם הטיפוס

const _layout: React.FC = () => {
    return (
        <Stack.Navigator initialRouteName="SplashScreen"  screenOptions={{ headerShown: false }}>
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="Auth" component={Auth} />
          <Stack.Screen name="SignUp" component={SignUp}/>
          <Stack.Screen name="OnboardingScreen" component={OnboardingScreen}/>

        </Stack.Navigator>
    );
};

export default _layout;

