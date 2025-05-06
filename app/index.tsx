import React from 'react';
import UserFeed from '../screens/UserFeed';
import ErrorScreen from '@/screens/ErorScreen';

const index = () => {
  return <UserFeed user={{ id: '1',userName:'Aidy' }} />;
  // return <ErrorScreen
  //   title="Search field is empty"
  //   description="Please type something before searching."
  //   imageSource={"🔎"}
  // />
};
export default index;