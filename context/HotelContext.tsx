//אולי נשתמש בקונטקסט עבור המלונות
// import React, { createContext, useState, ReactNode } from 'react';

// interface Hotel {
//   id: string;
//   name: string;
//   city: string;
//   pictures: string[];
//   averageRating: number;
//   popularityScore: number;
// }

// interface HotelContextType {
//   hotels: Hotel[];
//   setHotels: React.Dispatch<React.SetStateAction<Hotel[]>>;
//   lovedHotels: string[];
//   setLovedHotels: React.Dispatch<React.SetStateAction<string[]>>;
// }

// export const HotelContext = createContext<HotelContextType | undefined>(undefined);

// export const HotelProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
//   const [hotels, setHotels] = useState<Hotel[]>([]);
//   const [lovedHotels, setLovedHotels] = useState<string[]>([]);

//   return (
//     <HotelContext.Provider value={{ hotels, setHotels, lovedHotels, setLovedHotels }}>
//       {children}
//     </HotelContext.Provider>
//   );
// };
