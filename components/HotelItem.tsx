
// import React from 'react';
// import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
// import Icon from 'react-native-vector-icons/FontAwesome';
// import { useNavigation } from '@react-navigation/native';
// interface Location {
//     latitude: number;
//     longitude: number;
//   }
// interface Hotel {
//     id: string;
//     name: string;
//     city: string;
//     pictures: string[];
//     averageRating: number;
//     popularityScore: number;
//     location: Location;
// }

// interface Props {
//     isLoved: boolean;
//     hotel: Hotel;
//     setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
// }

// const HotelItem: React.FC<Props> = ({ hotel, setLovedHotels, isLoved }) => {
//     const handleToggleLoveHotel = () => {
//         setLovedHotels((prev) =>
//             isLoved ? prev.filter((id) => id !== hotel.id) : [...prev, hotel.id]
//         );
//     };

//     const navigation = useNavigation();
//     const navigateToHotelReview = (hotelId: string) => {
//         // navigation.navigate('HotelReview', { hotelId });
//     };

//     return (
//         <View style={styles.hotelItem}>
//             <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
//                 <Image
//                     source={{ uri: `../assets/images/${hotel.pictures[0]}` }}
//                     style={styles.hotelImage}
//                 />
//             </TouchableOpacity>

//             {/* כפתור הלב */}
//             <TouchableOpacity onPress={handleToggleLoveHotel} style={styles.loveButton}>
//                 <Icon name="heart" size={20} color={isLoved ? 'red' : 'gray'} />
//             </TouchableOpacity>

//             <View style={styles.hotelInfo}>
//                 <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
//                     <Text style={styles.hotelName}>{hotel.name} </Text>
//                     <Text style={styles.hotelScore}>Popularity: {hotel.popularityScore}</Text>
//                 <Text style={styles.hotelScore}>loc: {hotel.location.latitude}{hotel.location.longitude}</Text>
                
//                 </TouchableOpacity>
//                 <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
//                     <Text style={styles.hotelCity}>{hotel.city}</Text>
//                 </TouchableOpacity>
//                 <Text style={styles.hotelRating}>{hotel.averageRating} ⭐</Text>
                
//             </View>
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     hotelItem: {
//         width: 180,
//         backgroundColor: '#fff',
//         borderRadius: 15,
//         marginRight: 15,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 5,
//         elevation: 3,
//     },
//     hotelImage: {
//         width: '100%',
//         height: 120,
//         borderTopLeftRadius: 15,
//         borderTopRightRadius: 15,
//     },
//     hotelInfo: {
//         padding: 10,
//     },
//     hotelName: {
//         fontSize: 16,
//         fontWeight: 'bold',
//         color: '#333',
//     },
//     hotelCity: {
//         fontSize: 14,
//         color: '#777',
//     },
//     hotelRating: {
//         fontSize: 14,
//         color: '#444',
//         fontWeight: 'bold',
//     },
//     hotelScore: {
//         fontSize: 12,
//         color: '#888',
//     },
//     loveButton: {
//         position: 'absolute',
//         top: 10,
//         left: 10, // שינוי לצידו השמאלי של התמונה
//         backgroundColor: 'rgba(255, 255, 255, 0.5)', // רקע שקוף-אפור
//         padding: 8,
//         borderRadius: 50,
//         borderWidth: 1,
//         borderColor: 'white', // מסגרת לבנה דקה
//         elevation: 5, // הוספת צל כדי שייראה טוב
//     },
// });

// export default HotelItem;



import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router'; // שימוש בuseRouter של Expo Router

interface Location {
  latitude: number;
  longitude: number;
}

interface Hotel {
  id: string;
  name: string;
  city: string;
  pictures: string[];
  averageRating: number;
  popularityScore: number;
  location: Location;
}

interface Props {
  isLoved: boolean;
  hotel: Hotel;
  setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
}

const HotelItem: React.FC<Props> = ({ hotel, setLovedHotels, isLoved }) => {
  const router = useRouter();  // הגדרת ה-router

  const handleToggleLoveHotel = () => {
    setLovedHotels((prev) =>
      isLoved ? prev.filter((id) => id !== hotel.id) : [...prev, hotel.id]
    );
  };

  const navigateToHotelReview = (hotelId: string) => {
    // ניווט לדף הביקורות של המלון
    router.push(`/reviews/${hotelId}`);
  };

  return (
    <View style={styles.hotelItem}>
      <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
        <Image
          source={{ uri: hotel.pictures[0] }}
          style={styles.hotelImage}
        />
      </TouchableOpacity>

      {/* כפתור הלב */}
      <TouchableOpacity onPress={handleToggleLoveHotel} style={styles.loveButton}>
        <Icon name="heart" size={20} color={isLoved ? 'red' : 'gray'} />
      </TouchableOpacity>

      <View style={styles.hotelInfo}>
        <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
          <Text style={styles.hotelName}>{hotel.name}</Text>
          <Text style={styles.hotelScore}>Popularity: {hotel.popularityScore}</Text>
          <Text style={styles.hotelScore}>Location: {hotel.location.latitude}, {hotel.location.longitude}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigateToHotelReview(hotel.id)}>
          <Text style={styles.hotelCity}>{hotel.city}</Text>
        </TouchableOpacity>
        <Text style={styles.hotelRating}>{hotel.averageRating} ⭐</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  hotelItem: {
    width: 180,
    backgroundColor: '#fff',
    borderRadius: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  hotelImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  hotelInfo: {
    padding: 10,
  },
  hotelName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  hotelCity: {
    fontSize: 14,
    color: '#777',
  },
  hotelRating: {
    fontSize: 14,
    color: '#444',
    fontWeight: 'bold',
  },
  hotelScore: {
    fontSize: 12,
    color: '#888',
  },
  loveButton: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: 8,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: 'white',
    elevation: 5,
  },
});

export default HotelItem;
