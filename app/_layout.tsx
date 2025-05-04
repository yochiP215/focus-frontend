import React from "react";
import { createStackNavigator } from '@react-navigation/stack';
import CameraButton from "@/components/CameraButton";
import LocationButton from "@/components/LocationButton";


type RootStackParamList = {

  LocationButton: undefined;
  CameraButton:undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const _layout: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="LocationButton">
      <Stack.Screen name="LocationButton" component={LocationButton} />
      <Stack.Screen name="CameraButton" component={CameraButton} />
    </Stack.Navigator>
  );
};

export default _layout;