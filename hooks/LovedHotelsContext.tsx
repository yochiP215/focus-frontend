// context/LovedHotelsContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { toggleLoveHotel,getUserFavorites } from '@/services/userServise';
import app from '@/app/firebase/firebase';
import { getAuth } from 'firebase/auth';
import { Alert } from 'react-native';
import Toast from 'react-native-toast-message';
interface LovedHotelsContextType {
  lovedHotels: string[];
  toggleLovedHotel: (hotelId: string, isLoved: boolean) => Promise<void>;
}

const LovedHotelsContext = createContext<LovedHotelsContextType | undefined>(undefined);

export const LovedHotelsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lovedHotels, setLovedHotels] = useState<string[]>([]);
  const auth = getAuth(app);
  const user = auth.currentUser;

  useEffect(() => {
    const loadLovedHotels = async () => {
        try {
          if (user?.uid) {
            const fetchedLovedHotels = await getUserFavorites(user.uid);
            setLovedHotels(fetchedLovedHotels);
          } else {
            const stored = await AsyncStorage.getItem('lovedHotels');
            setLovedHotels(stored ? JSON.parse(stored) : []);
          }
        } catch (error) {
          console.error('Failed to load loved hotels:', error);
        }
      };
    loadLovedHotels();
  }, []);

  const toggleLovedHotel = async (hotelId: string, isLoved: boolean) => {
    if (user?.uid) {
      const updated = await toggleLoveHotel(user.uid, hotelId, isLoved ? 'remove' : 'add');
      setLovedHotels(updated);
      Toast.show({
        type: 'success',
        text1: isLoved ? 'Removed from Favorites' : 'Added to Favorites',
      });
    } else {
      const updated = isLoved
        ? lovedHotels.filter(id => id !== hotelId)
        : [...lovedHotels, hotelId];
      await AsyncStorage.setItem('lovedHotels', JSON.stringify(updated));
      setLovedHotels(updated);
      Toast.show({
        type: 'success',
        text1: isLoved ? 'Removed from Favorites' : 'Added to Favorites',
      });
    }
   
  };

  return (
    <LovedHotelsContext.Provider value={{ lovedHotels, toggleLovedHotel }}>
      {children}
    </LovedHotelsContext.Provider>
  );
};

export const useLovedHotels = () => {
  const context = useContext(LovedHotelsContext);
  if (!context) throw new Error("useLovedHotels must be used within LovedHotelsProvider");
  return context;
};
