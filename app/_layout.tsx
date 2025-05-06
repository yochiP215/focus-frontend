// import 'react-native-gesture-handler';
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import InteractiveSearch from '../screens/InteractiveSearch';
// import HotelListScreen from '../screens/HotelListScreen';
// import HotelScreen from  '../screens/HotelScreen'

// export type RootStackParamList = {
//   InteractiveSearch: undefined;
//   HotelListScreen: { query: string; hotels?: any[] }; 
//   HotelScreen: { hotel: any }; 
// };


// const Stack = createNativeStackNavigator<RootStackParamList>();

// export default function App() {
//   return (

//     <Stack.Navigator initialRouteName="InteractiveSearch">
//       <Stack.Screen name="InteractiveSearch" component={InteractiveSearch} />
//       <Stack.Screen name="HotelListScreen" component={HotelListScreen} />
//       <Stack.Screen name="HotelScreen" component={HotelScreen} />
//     </Stack.Navigator>

//   );
// }
import {Slot} from "expo-router";

export default function _layout(){
  return <Slot/>
}


