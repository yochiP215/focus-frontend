// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import AddReview from "../screens/addReview"



// export type RootStackParamList = {

//   AddReview: {
//     user:{
//       uid?:string;
//     }
//   };
// }

// const Stack = createStackNavigator<RootStackParamList>();
// const _Layout: React.FC = () => {
//   return (
//     <Stack.Navigator initialRouteName="AddReview"> 
//       <Stack.Screen name="AddReview" component={AddReview} /> 

//     </Stack.Navigator>
//   );
// };

// export default _Layout;
import { Slot } from "expo-router";

export default function _layout() {
  return <Slot />
}