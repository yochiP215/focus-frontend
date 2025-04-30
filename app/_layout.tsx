import React from "react";
import { createStackNavigator } from '@react-navigation/stack';

import HotelListScreen from "@/Screens/HotelListScreen";
import HotelDetailsScreen from "@/Screens/HotelDetailsScreen";

type RootStackParamList = {
  HotelListScreen: undefined;
  HotelDetailsScreen: { hotelId: string };
};

const Stack = createStackNavigator<RootStackParamList>();

const _layout: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="HotelListScreen">
      <Stack.Screen
        name="HotelListScreen"
        component={HotelListScreen}
        initialParams={{ cityName: 'Tel Aviv' }} // temporary
      />
      <Stack.Screen name="HotelDetailsScreen" component={HotelDetailsScreen} />

    </Stack.Navigator>
  );
};

export default _layout;
