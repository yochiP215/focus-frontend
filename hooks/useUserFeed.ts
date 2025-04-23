//בשביל לעשות את הדף של  USERFEED יותר נקי
import { useState, useEffect } from 'react';
import Geolocation from 'react-native-geolocation-service';
import updateLocationOnServer from '../services/locationService';
import { fetchHotels, fetchLovedHotels } from '../services/hotelService';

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
const PAGE_SIZE = 2;
export const useUserFeed = (user: User) => {
  const [search, setSearch] = useState<string>('');
  const [location, setLocation] = useState<Location | null>(null);
  const [address, setAddress] = useState<string>('');
  const [filter, setFilter] = useState<string>('bestReviews');
  const [lovedHotels, setLovedHotels] = useState<string[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);
  const [notFound, setNotFound] = useState(false);
  const [lastSearch, setLastSearch] = useState<string>('');
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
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
  const getUserLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        console.log('📍 מיקום נוכחי שהתקבל:', latitude, longitude);
  
        setLocation({ latitude, longitude });
  
        // במידה ורוצה לבדוק כתובת אנושית לפי הקואורדינטות
        getAddressFromCoordinates(latitude, longitude);
  
        // עדכון לשרת (אם צריך)
        updateLocationOnServer(latitude, longitude);
      },
      (error) => {
        console.error('❌ שגיאה בקבלת מיקום:', error);
        alert('לא הצלחנו לקבל את המיקום. ודאי ש-GPS מופעל והרשאות פתוחות');
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0, // מחייב מיקום חדש לגמרי
      }
    );
  };
  

  //  המרת קואורדינטות לכתובת
  const getAddressFromCoordinates = async (latitude: number, longitude: number) => {
    const apiKey = 'YOUR_GOOGLE_MAPS_API_KEY';
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setAddress(data.results[0].formatted_address);
      }
    } catch (error) {
      console.error('Error fetching address:', error);
    }
  };

  //  הבאת נתונים מהשרת
  // const fetchData = async () => {
  //   try {
  //     // const fetchedHotels = await fetchHotels(location?.latitude, location?.longitude);
  //     // setHotels(fetchedHotels);
  //     const fetchedLovedHotels = await fetchLovedHotels(user.id);
  //     setLovedHotels(fetchedLovedHotels);
  //   } catch (error) {
  //     console.error('Error fetching data:', error);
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
  
  //     const fetchedLovedHotels = await fetchLovedHotels(user.id);
  //     setLovedHotels(fetchedLovedHotels);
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

    const fetchedLovedHotels = await fetchLovedHotels(user.id);
    setLovedHotels(fetchedLovedHotels);
    
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setLoading(false);
  }
};

const loadMoreHotels = () => {
  if (hasMore && !loading) {
    console.log('🔁 Loading more hotels...');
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

  // לפני הזכוכית סינון ומיון
  // const filterAndSearchHotels = () => {
  //   let updatedHotels = [...hotels];
  //   if (search.trim() !== '') {
  //     updatedHotels = updatedHotels.filter(hotel =>
  //       hotel.name.toLowerCase().includes(search.toLowerCase()) ||
  //       hotel.city.toLowerCase().includes(search.toLowerCase())
  //     );
  //   }

  //   if (filter === 'bestReviews') {
  //     updatedHotels.sort((a, b) => b.averageRating - a.averageRating);
  //   } else if (filter === 'popular') {
  //     updatedHotels.sort((a, b) => b.popularityScore - a.popularityScore);
  //   } else if (filter === 'nearby' && location) {
  //     updatedHotels = updatedHotels.map(hotel => ({
  //       ...hotel,
  //       distance: calculateDistance(location.latitude, location.longitude, hotel.location.latitude, hotel.location.longitude)
  //     }));
  //     updatedHotels.sort((a, b) => a.distance - b.distance);
  //   }

  //   setFilteredHotels(updatedHotels);
  // };
  const filterAndSearchHotels = (searchText?: string) => {
    let updatedHotels = [...hotels];
    const keyword = (searchText ?? search).toLowerCase().trim();
  
    // סינון לפי מילות מפתח
    if (keyword !== '') {
      updatedHotels = updatedHotels.filter(hotel =>
        hotel.name.toLowerCase().includes(keyword) ||
        hotel.city.toLowerCase().includes(keyword)
      );
    }
  
    // מיון לפי פילטר
    if (filter === 'bestReviews') {
      updatedHotels.sort((a, b) => b.averageRating - a.averageRating);
    } else if (filter === 'popular') {
      updatedHotels.sort((a, b) => b.popularityScore - a.popularityScore);
    } else if (filter === 'nearby' && location) {
      updatedHotels = updatedHotels.map(hotel => ({
        ...hotel,
        distance: calculateDistance(
          location.latitude,
          location.longitude,
          hotel.location.latitude,
          hotel.location.longitude
        )
      }));
      updatedHotels.sort((a, b) => a.distance - b.distance);
    }
  
    setFilteredHotels(updatedHotels);
  };
  
  const onSearch = () => {
    const trimmedSearch = search.trim().toLowerCase();
  
    // אם אין טקסט חיפוש - נחזור לתוצאה האחרונה
    if (trimmedSearch === '') {
      const last = lastSearch || '';
      setSearch(last);
      filterAndSearchHotels(last);
      setNotFound(false);
      return;
    }
  
    const result = hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(trimmedSearch) ||
      hotel.city.toLowerCase().includes(trimmedSearch)
    );
  
    if (result.length === 0) {
      // אין תוצאות - מציגים את התוצאות הקודמות או לפי מיקום
      if (lastSearch) {
        setFilteredHotels(
          hotels.filter(hotel =>
            hotel.city.toLowerCase().includes(lastSearch.toLowerCase()) ||
            hotel.name.toLowerCase().includes(lastSearch.toLowerCase())
          )
        );
      } else {
        filterAndSearchHotels();
      }
      setNotFound(true);
    } else {
      setFilteredHotels(result);
      setLastSearch(trimmedSearch);
      setNotFound(false);
    }
  };
  
  
  //  אפקטים
  useEffect(() => {
    getUserLocation();
    fetchData(true);
  }, []);

  useEffect(() => {
    filterAndSearchHotels();
  }, [search, filter, hotels]);
 

  return {
    search, setSearch,onSearch,notFound,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    filteredHotels,
    loadMoreHotels,
    loading
  };
};
