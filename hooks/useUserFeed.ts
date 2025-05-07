//בשביל לעשות את הדף של  USERFEED יותר נקי
import { useState, useEffect } from 'react';
import Geolocation from 'react-native-geolocation-service';
import updateLocationOnServer from '../services/locationService';
import { fetchHotels, fetchLovedHotels } from '../services/hotelService';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import Hotel from 'types/hotel';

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

interface User {
  id: string;
}
const PAGE_SIZE = 5;
export const useUserFeed = (user: User) => {
  const [search, setSearch] = useState<string>('');
  const [location, setLocation] = useState<Location | null>(null);
  const [address, setAddress] = useState<string>('');
  const [filter, setFilter] = useState<string>('bestReviews');
  const [lovedHotels, setLovedHotels] = useState<string[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [lastSearch, setLastSearch] = useState<string>('');
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [allHotels, setAllHotels] = useState<Hotel[]>([]); // כל המלונות המקוריים
  //  פונקציה לקבלת מיקום משתמש
  // const getUserLocation = () => {
  //   Geolocation.getCurrentPosition(
  //     (position) => {
  //       const { latitude, longitude } = position.coords;
  //       setLocation({ latitude, longitude });
  //       updateLocationOnServer(latitude, longitude);
  //       getAddressFromCoordinates(latitude, longitude);
  //     },
  //     (error) => console.error(error),
  //     { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  //   );
  // };
  
//בשביל האימולטור
  const getUserLocation = async () => {
    try {
      // בקשת הרשאות
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        alert('לא אושרה גישה למיקום. ודאי שהרשאות פתוחות');
        return;
      }
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });
      const { latitude, longitude } = location.coords;
      const timestamp = new Date(location.timestamp);
      console.log(' זמן קבלת המיקום:', timestamp.toLocaleString());
      console.log('מיקום נוכחי שהתקבל:', latitude, longitude);
      setLocation({ latitude, longitude });
      // getAddressFromCoordinates(latitude, longitude);
      updateLocationOnServer(latitude, longitude);
    } catch (error) {
      console.error(' שגיאה בקבלת מיקום:', error);
      alert('לא הצלחנו לקבל את המיקום. ודאי ש-GPS פעיל ויש הרשאות');
    }
  };
  //  המרת קואורדינטות לכתובת
  // const getAddressFromCoordinates = async (latitude: number, longitude: number) => {
  //   const apiKey = 'YOUR_GOOGLE_MAPS_API_KEY';
  //   const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

  //   try {
  //     const response = await fetch(url);
  //     const data = await response.json();
  //     if (data.results && data.results.length > 0) {
  //       setAddress(data.results[0].formatted_address);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching address:', error);
  //   }
  // };
  
  //הוספת הגלילה אינסופית-אמיתי
  // const fetchData = async (reset = false) => {
  //   try {
  //     setLoading(true); // 
  //     const currentOffset = reset ? 0 : offset;
  //     const fetchedHotels = await fetchHotels(
  //       location?.latitude,
  //       location?.longitude,
  //       currentOffset,
  //       PAGE_SIZE
  //     );
  
  //     if (reset) {
  //       setHotels(fetchedHotels);
  //     } else {
  //       setHotels(prev => [...prev, ...fetchedHotels]);
  //     }
  
  //     if (fetchedHotels.length < PAGE_SIZE) {
  //       setHasMore(false);
  //     } else {
  //       setOffset(prev => prev + PAGE_SIZE);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
  //   } finally {
  //     setLoading(false); 
  //   }
  // };
  // const loadMoreHotels = () => {
  //   if (hasMore) {
  //     fetchData();
  //   }
  // };
  //שליפת מלונות אהובים
  const loadLovedHotels = async () => {
    try {
      if (user) {
        // משתמש מחובר – בקשת המלונות האהובים מהשרת
        const fetchedLovedHotels = await fetchLovedHotels(user.id);
            setLovedHotels(fetchedLovedHotels);
      } else {
        const stored = await AsyncStorage.getItem('lovedHotels');
        setLovedHotels(stored ? JSON.parse(stored) : []);
      }
    } catch (error) {
      console.error('Failed to load loved hotels:', error);
    }
  };
//בשביל הדמה
const fetchData = async (reset = false) => {
  try {
    setLoading(true);
    const currentOffset = reset ? 0 : offset;
    const fetchedHotels = await fetchHotels(
      currentOffset,
      PAGE_SIZE
    );
    if (reset) {
      setHotels(fetchedHotels);
    } else {
      setHotels(prev => [...prev, ...fetchedHotels]);
    }
    if (fetchedHotels.length < PAGE_SIZE) {
      setHasMore(false);
    } else {
      setOffset(prev => prev + PAGE_SIZE);
    }
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setLoading(false);
  }
};
//בשביל הגלילה 
const loadMoreHotels = () => {
  if (hasMore && !loading) {
    fetchData();
  }
};

  //  חישוב מרחק בין שתי נקודות
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; 
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))); // מרחק בק"מ
  };

  const toRadians = (degree: number): number => degree * (Math.PI / 180);

  const filterAndSearchHotels = () => {
    let updatedHotels = [...hotels];
    // מיון לפי פילטר
    if (filter === 'bestReviews') {
      updatedHotels.sort((a, b) => b.averageRating - a.averageRating);
    } else if (filter === 'popular') {
      updatedHotels.sort((a, b) => b.popularityScore - a.popularityScore);
    } else if (filter === 'nearby' && location) {
      updatedHotels.sort((a, b) => {
        const distA = calculateDistance(location.latitude, location.longitude, a.location.latitude, a.location.longitude);
        const distB = calculateDistance(location.latitude, location.longitude, b.location.latitude, b.location.longitude);
        return distA - distB;
      });
    }
    setHotels(updatedHotels);
  };
  
  

  
  const onSearch = () => {
    const trimmedSearch = search.trim().toLowerCase();
    
    // אם אין טקסט חיפוש - נחזור לתוצאה האחרונה או נציג היסטוריה
    if (trimmedSearch === '') {
      setShowHistory(true); 
      return;
    }
  
    // אם יש חיפוש, נבצע את הפילטר
    const result = hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(trimmedSearch) ||
      hotel.city.toLowerCase().includes(trimmedSearch)
    );
  
    if (result.length === 0) {
      setNotFound(true);
    } else {
      setNotFound(false);
      setShowHistory(false);
      setHotels(result); // מחליף את כל התוצאות בתוצאות החדשות
    }
  };
  
  
  
  
  //  אפקטים
  useEffect(() => {
    getUserLocation();
    fetchData(true);
    loadLovedHotels();
  }, []);

  useEffect(() => {
    filterAndSearchHotels();
  }, [ filter]);
 

  return {
    search, setSearch,onSearch,notFound,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    loadMoreHotels,
    loading,
    setShowHistory,showHistory
  };
};


  // const onSearch = () => {
  //   const trimmedSearch = search.trim().toLowerCase();
  //   // אם אין טקסט חיפוש - נחזור לתוצאה האחרונה
  //   if (trimmedSearch === '') {
  //     setNotFound(true);   
  //     return;
  //   }
    
  //   const result = hotels.filter(hotel =>
  //     hotel.name.toLowerCase().includes(trimmedSearch) ||
  //     hotel.city.toLowerCase().includes(trimmedSearch)
  //   );
  
  //   if (result.length === 0) {
  //     if (lastSearch) {
  //       setFilteredHotels(
  //         hotels.filter(hotel =>
  //           hotel.city.toLowerCase().includes(lastSearch.toLowerCase()) ||
  //           hotel.name.toLowerCase().includes(lastSearch.toLowerCase())
  //         )
  //       );
  //     } else {
  //       filterAndSearchHotels();
  //     }
  //     setNotFound(true);
  //   } else {
  //     setFilteredHotels(result);
  //     setLastSearch(trimmedSearch);
  //     setNotFound(false);
  //   }
  // };



