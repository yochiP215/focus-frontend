// import React ,{ memo }from 'react';
// import UserFeed from './screens/UserFeed';
// import ErrorScreen from '@/app/screens/ErorScreen';

// const index = () => {
//   return <UserFeed user={{ id: '1',userName:'Aidy' }} />;
//   // return <ErrorScreen
//   //   title="Search field is empty"
//   //   description="Please type something before searching."
//   //   imageSource={"🔎"}
//   // />
// };
// export default index;

import React, { memo, useMemo } from 'react';
import UserFeed from './screens/UserFeed';

const index = () => {
  const user = useMemo(() => ({ id: '1', userName: 'Aidy' }), []);
  const MemoizedUserFeed = memo(UserFeed);
  
  return <MemoizedUserFeed user={user} />;
};

export default index;