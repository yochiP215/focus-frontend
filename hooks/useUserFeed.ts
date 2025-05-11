//בשביל לעשות את הדף של  USERFEED יותר נקי
import { useState, useEffect, useMemo } from 'react';
import Geolocation from 'react-native-geolocation-service';
import updateLocationOnServer from '../services/locationService';
import { fetchHotels, fetchLovedHotels } from '../services/hotelService';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Hotel } from '../types/Hotel';
// import { getSearches } from '../api/ApiService';
import debounce from 'lodash.debounce';
// import { getHotelList } from '../api/ApiService';
import { useRouter } from 'expo-router';


interface Location {
  latitude: number;
  longitude: number;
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
  const [showError, setShowError] = useState(false);
  const [searchResults, setSearchResults] = useState<string[]>([]);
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

  const getSearches = async (search: string) => {
    return ["result 1", "result 2", "result 3"];
  };
  const router = useRouter();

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
      setShowError(true);
      return;
    }
    else { handleResultPress() };
    // אם יש חיפוש, נבצע את הפילטר
    // const result = hotels.filter(hotel =>
    //   hotel.name.toLowerCase().includes(trimmedSearch) ||
    //   hotel.city.toLowerCase().includes(trimmedSearch)
    // );

    // if (result.length === 0) {
    //   setNotFound(true);
    // } else {
    //   setNotFound(false);
    //   setShowHistory(false);
    //   setHotels(result); // מחליף את כל התוצאות בתוצאות החדשות
    // }
  };

  //  אפקטים
  useEffect(() => {
    getUserLocation();
    fetchData(true);
    loadLovedHotels();
  }, []);

  useEffect(() => {
    filterAndSearchHotels();
  }, [filter]);

  const debouncedSearch = useMemo(() =>
    debounce(async (text: string) => {
      if (text.trim() === '') {
        setSearchResults([]);
        return;
      }
      const results = await getSearches(text);
      setSearchResults(results);
    }, 400), []
  );

  useEffect(() => {
    debouncedSearch(search);
    return () => {
      debouncedSearch.cancel();
    };
  }, [search]);

  const handleResultPress = async () => {
    setSearch(search);
    try {
      const hotelList: Hotel[] = [
                  // {
                  //     id: '1',
                  //     name: 'Sea View Hotel',
                  //     city: 'Tel Aviv',
                  //     country: 'Israel',
                  //     rating: 4.5,
                  //     imageUrl: 'https://example.1',
                  //     isFavorite: false,
                  //     pictures:[],
                  //     averageRating: 9,
                  //     popularityScore: 8,
                  //     location: {
                  //       latitude: 1.2,
                  //       longitude: 1.5,
                  //     }
                  // },  
                  // {
                  //     id: '2',
                  //     name: 'Desert Inn',
                  //     city: 'Eilat',
                  //     country: 'Israel',
                  //     rating: 3.8,
                  //     imageUrl: 'https://example.2',
                  //     isFavorite: true,
                  //     pictures:[],
                  //     averageRating: 9,
                  //     popularityScore: 8,
                  //     location: {
                  //       latitude: 1.2,
                  //       longitude: 1.5,
                  //     }
                  // },
                  // {
                  //     id: '3',
                  //     name: 'City Center Hotel',
                  //     city: 'Jerusalem',
                  //     country: 'Israel',
                  //     rating: 4.2,
                  //     imageUrl: 'https://example.3',
                  //     isFavorite: false,
                  //     pictures:[],
                  //     averageRating: 9,
                  //     popularityScore: 8,
                  //     location: {
                  //       latitude: 1.2,
                  //       longitude: 1.5,
                  //     }
                  // },
              ];
      // const hotelList = await getHotelList(search);
      if (Array.isArray(hotelList) && hotelList.length === 1) {
        router.push(`/reviews/${hotelList[0].id}`);
      } else if (Array.isArray(hotelList) && hotelList.length > 1) {
        router.push({
          pathname: './HotelListScreen',
          params: { query: search },
        })
      } else {
        setNotFound(true)
        console.log("not found");
      }
    } catch (error) {
      console.error("Error handling result press:", error);
    }
  };

  return {
    search, setSearch, onSearch, notFound,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    loadMoreHotels,
    loading,
    setShowHistory, showHistory,
    searchResults,
    showError,
  };
};


