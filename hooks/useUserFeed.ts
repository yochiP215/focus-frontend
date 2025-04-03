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

export const useUserFeed = (user: User) => {
  const [search, setSearch] = useState<string>('');
  const [location, setLocation] = useState<Location | null>(null);
  const [address, setAddress] = useState<string>('');
  const [filter, setFilter] = useState<string>('bestReviews');
  const [lovedHotels, setLovedHotels] = useState<string[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>([]);

  //  פונקציה לקבלת מיקום משתמש
  const getUserLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        updateLocationOnServer(latitude, longitude);
        getAddressFromCoordinates(latitude, longitude);
      },
      (error) => console.error(error),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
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
  const fetchData = async () => {
    try {
      // const fetchedHotels = await fetchHotels(location?.latitude, location?.longitude);
      // setHotels(fetchedHotels);
      const fetchedLovedHotels = await fetchLovedHotels(user.id);
      setLovedHotels(fetchedLovedHotels);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  //  חישוב מרחק בין שתי נקודות
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // רדיוס כדור הארץ בק"מ
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))); // מרחק בק"מ
  };

  const toRadians = (degree: number): number => degree * (Math.PI / 180);

  //  סינון ומיון
  const filterAndSearchHotels = () => {
    let updatedHotels = [...hotels];

    if (search.trim() !== '') {
      updatedHotels = updatedHotels.filter(hotel =>
        hotel.name.toLowerCase().includes(search.toLowerCase()) ||
        hotel.city.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filter === 'bestReviews') {
      updatedHotels.sort((a, b) => b.averageRating - a.averageRating);
    } else if (filter === 'popular') {
      updatedHotels.sort((a, b) => b.popularityScore - a.popularityScore);
    } else if (filter === 'nearby' && location) {
      updatedHotels = updatedHotels.map(hotel => ({
        ...hotel,
        distance: calculateDistance(location.latitude, location.longitude, hotel.location.latitude, hotel.location.longitude)
      }));
      updatedHotels.sort((a, b) => a.distance - b.distance);
    }

    setFilteredHotels(updatedHotels);
  };
  const hotelsData: Hotel[] = [
    {
      id: '1',
      name: 'Royal Hotel',
      city: 'Jerusalem',
      pictures: ['6.jpg'],
      averageRating: 3,
      popularityScore: 90,
      location: {
        latitude: 31.7683,  // ירושלים
        longitude: 35.2137
      }
    },
    {
      id: '2',
      name: 'Beach Resort',
      city: 'Tel Aviv',
      pictures: ['6.jpg'],
      averageRating: 4.7,
      popularityScore: 95,
      location: {
        latitude: 32.0853,  // תל אביב
        longitude: 34.7818
      }
    },
    {
      id: '3',
      name: 'Mountain Inn',
      city: 'Haifa',
      pictures: ['1.jpg'],
      averageRating: 4.3,
      popularityScore: 85,
      location: {
        latitude: 32.7940,  // חיפה
        longitude: 34.9896
      }
    },
    {
      id: '4',
      name: 'Luxury Tower',
      city: 'Eilat',
      pictures: ['1.jpg'],
      averageRating: 4.9,
      popularityScore: 98,
      location: {
        latitude: 29.5577,  // אילת
        longitude: 34.9519
      }
    },
    {
      id: '5',
      name: 'City Center Hotel',
      city: 'Jerusalem',
      pictures: ['2.jpg'],
      averageRating: 4.2,
      popularityScore: 80,
      location: {
        latitude: 31.7716,  // ירושלים (מרכז העיר)
        longitude: 35.2170
      }
    },
    {
      id: '6',
      name: 'Sunset Resort',
      city: 'Tel Aviv',
      pictures: ['2.jpg'],
      averageRating: 4.6,
      popularityScore: 92,
      location: {
        latitude: 32.0950,  // תל אביב (צפון)
        longitude: 34.7800
      }
    },
    {
      id: '7',
      name: 'Green Hills Lodge',
      city: 'Tiberias',
      pictures: ['3.jpg'],
      averageRating: 4.1,
      popularityScore: 78,
      location: {
        latitude: 32.7957,  // טבריה
        longitude: 35.5315
      }
    },
    {
      id: '8',
      name: 'Skyline Hotel',
      city: 'Herzliya',
      pictures: ['3.jpg'],
      averageRating: 4.8,
      popularityScore: 96,
      location: {
        latitude: 32.1630,  // הרצליה
        longitude: 34.8426
      }
    },
    {
      id: '9',
      name: 'Desert Oasis',
      city: 'Mitzpe Ramon',
      pictures: ['4.jpg'],
      averageRating: 4.4,
      popularityScore: 87,
      location: {
        latitude: 30.5954,  // מצפה רמון
        longitude: 34.8024
      }
    },
    {
      id: '10',
      name: 'The Grand Palace',
      city: 'Ashdod',
      pictures: ['5.jpg'],
      averageRating: 4,
      popularityScore: 91,
      location: {
        latitude: 31.8010,  // אשדוד
        longitude: 34.6435
      }
    },
    {
      id: '11',
      name: 'The Grand Palace',
      city: 'Ashdod',
      pictures: ['5.jpg'],
      averageRating: 4.7,
      popularityScore: 94,
      location: {
        latitude: 31.8010,  // אשדוד
        longitude: 34.6435
      }
    },
    {
      id: '12',
      name: 'The Grand Palace',
      city: 'Ashdod',
      pictures: ['5.jpg'],
      averageRating: 5,
      popularityScore: 93,
      location: {
        latitude: 31.8010,  // אשדוד
        longitude: 34.6435
      }
    },
  ];
  
  // 📌 אפקטים
  useEffect(() => {
    getUserLocation();
    fetchData();
  }, []);

  useEffect(() => {
    filterAndSearchHotels();
  }, [search, filter, hotels]);
  //בשביל המוק דאטה מערך דמה 
  useEffect(() => {
    setHotels(hotelsData);
  }, []); 

  return {
    search, setSearch,
    location,
    address,
    filter, setFilter,
    lovedHotels, setLovedHotels,
    hotels,
    filteredHotels
  };
};
