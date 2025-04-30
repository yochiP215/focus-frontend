import React from "react";
import { createStackNavigator } from '@react-navigation/stack';
import ScreenSearchFailed from "@/Screens/ScreenSearchFailed";


type RootStackParamList = {

  ScreenSearchFailed: undefined;

};

const Stack = createStackNavigator<RootStackParamList>();

const _layout: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="ScreenSearchFailed">
      <Stack.Screen name="ScreenSearchFailed" component={ScreenSearchFailed} />
    </Stack.Navigator>
  );
};

export default _layout;
