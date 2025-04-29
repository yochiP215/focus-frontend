// import React from 'react';
// import { createStackNavigator } from '@react-navigation/stack';
// import Auth from '../screens/Auth'; 
// import UserFeed from '../screens/UserFeed'; 
// import UpdateDetails from '../screens/UpdateDetails';


// export type RootStackParamList = {
//   Auth: undefined;
//   UserFeed: {
//     user:{
//       uid?:string;
//     }
//   };
//   UpdateDetails: { 
//       userDetails: { 
//           firstName?: string; 
//           lastName?: string; 
//           address?: string; 
//           imageUrl?: string;
//       };
//   };
// };


// const Stack = createStackNavigator<RootStackParamList>(); 
// const _Layout: React.FC = () => {
//   return (
//     <Stack.Navigator initialRouteName="Auth">
//       <Stack.Screen name="Auth" component={Auth} />
//       <Stack.Screen name="UserFeed" component={UserFeed} />
//       <Stack.Screen name="UpdateDetails" component={UpdateDetails} />
//     </Stack.Navigator>
//   );
// };

// export default _Layout;
