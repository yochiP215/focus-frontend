// import React from 'react';
// import { View, Text, ScrollView, StyleSheet } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';
// import { Hotel } from '@/types/Hotel';
// import { User } from '@/types/User';
// import HotelList from '@/components/HotelList';
// import ErrorScreen from './ErrorScreen';

// const lovedHotels: React.FC = () => {
//   const user: User = {
//     id: 'abc123',
//     userName: 'Dani',
//   };

//   const params = useLocalSearchParams();

//   const hotels: Hotel[] = params.hotels ? JSON.parse(params.hotels as string) : [];
//   const lovedHotels: string[] = params.lovedHotels ? JSON.parse(params.lovedHotels as string) : [];
//   if (!lovedHotels.length) {
//     return <ErrorScreen description="No favorite hotels found." />;
//   }

//   const favoriteHotels = hotels.filter((hotel) => lovedHotels.includes(hotel.id));
//   const fiveStarHotels = favoriteHotels.filter(h => h.rating === 5);
//   const fourStarHotels = favoriteHotels.filter(h => h.rating === 4);
//   console.log("fourStarHotels", fourStarHotels);
//   const telAvivHotels = favoriteHotels.filter(h => h.city === 'Tel Aviv');

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//        <Text style={styles.pageTitle}> Loved Places ❤️</Text>
//       {fiveStarHotels.length > 0 && (
//         <View style={styles.section}>
//           <Text style={styles.header}>🌟 5-Star Hotels</Text>
//           <HotelList
//             hotels={fiveStarHotels}
//             lovedHotels={lovedHotels}
//             setLovedHotels={() => {}}
//             loading={false}
//             keyPrefix="five"
//           />
//         </View>
//       )}
//       {fourStarHotels.length > 0 && (
//         <View style={styles.section}>
//           <Text style={styles.header}>⭐ 4-Star Hotels</Text>
//           <HotelList
//             hotels={fourStarHotels}
//             lovedHotels={lovedHotels}
//             setLovedHotels={() => {}}
//             loading={false}
//             keyPrefix="four"
//           />
//         </View>
//       )}
//       {telAvivHotels.length > 0 && (
//         <View style={styles.section}>
//           <Text style={styles.header}>🏙️ Tel Aviv Hotels</Text>
//           <HotelList
//             hotels={telAvivHotels}
//             lovedHotels={lovedHotels}
//             setLovedHotels={() => {}}
//             loading={false}
//             keyPrefix="telaviv"
//           />
//         </View>
//       )}
//     </ScrollView>
//   );
// };

// export default lovedHotels;

// const styles = StyleSheet.create({
//   container: {
//     padding: 16,
//   },
//   section: {
//     marginBottom: 24,
//   },
//   header: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     marginBottom: 8,
//   },
//   pageTitle: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     marginBottom: 16,
//     textAlign: 'center',
//     color: '#333',
//   }
// });
