import React from "react";
import { createStackNavigator } from '@react-navigation/stack';

import ReviewsScreen from "@/app/Screens/ReviewsScreen";

type RootStackParamList = {
  ReviewsScreen: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const _layout: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="ReviewsScreen">
      <Stack.Screen name="ReviewsScreen" component={ReviewsScreen} />
    </Stack.Navigator>
  );
};

export default _layout;
