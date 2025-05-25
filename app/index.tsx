import React from 'react';
import HotelDashboard from '../components/HotelDashboard';

const Index = () => {
  const fixedHotelId = "123";

  return <HotelDashboard hotelId={fixedHotelId} />;
};

export default Index;
