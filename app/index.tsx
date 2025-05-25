import React from 'react';
import HotelDashboard from '../components/HotelDashboard';
import { Hotel } from '@/types/Hotel';

const mockHotel: Hotel = {
  id: '1',
  name: 'Sea Breeze Resort',
  city: 'Eilat',
  country: 'Israel',
  imageUrl: 'https://picsum.photos/seed/picsum/536/354',
  pictures: [
    'https://picsum.photos/id/1015/200/200',
    'https://picsum.photos/id/152/600/400',
    'https://picsum.photos/id/10/200/200',
  ],
  rating: 4.5,
  popularityScore: 87,
  isFavorite: false,
  location: {
    latitude: 29.550274,
    longitude: 34.963358,
  },
  reviews: [ 
    {
      id: 'rev-1',
      userName: 'Alice',
      rating: 5,
      comment: 'Amazing experience!',
      createdAt: '2024-05-01T10:20:00Z',
    },
    {
      id: 'rev-2',
      userName: 'Ben',
      rating: 3,
      comment: 'Nice and clean hotel.',
      createdAt: '2024-04-22T09:15:00Z',
    },
  ],
};

const Index = () => {


  return <HotelDashboard hotel={mockHotel} />;
};

export default Index;
