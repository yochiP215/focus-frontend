import { Hotel } from '@/types/Hotel';

const API_URL = "http://localhost:8080/focus/";


const mockHotelData: Hotel = {
    // Temporary data until the server is up and running
  id: '123',
  name: 'Luxury Example Hotel',
  location: { latitude: 32.08959, longitude: 34.77082 },
  imageUrl: 'https://picsum.photos/seed/picsum/536/354',
  city: 'Tel Aviv',
  country: 'Israel',
  rating: 4.5,
  reviews: [
    { id: 'r1', userId: 'u1', rating: 5, text: 'Wonderful hotel!' },
    { id: 'r2', userId: 'u2', rating: 4, text: 'Very good stay.' },
    { id: 'r3', userId: 'u3', rating: 3, text: 'It was okay.' },
    { id: 'r4', userId: 'u4', rating: 5, text: 'Highly recommended!' },
  ],
  popularityScore: 150,
  pictures: [
    'https://picsum.photos/id/1015/200/200',
    'https://picsum.photos/id/152/600/400',
    'https://picsum.photos/id/10/200/200',
  ],
  isFavorite: false,
};


export const getHotelById = async (hotelId: string): Promise<Hotel> => {
  try {

    // // -------------------This useEffect is for a real server-------------------------------------------


    // const response = await fetch(`${API_URL}/hotels/${hotelId}`);
    // if (!response.ok) {
    //   const errorData = await response.json(); 
    //   throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    // }
    // const data: Hotel = await response.json();
    // return data;

    return mockHotelData; 

  } catch (error: any) {
    console.error("API Error - getHotelById:", error);
    throw error; 
  }
};