import React from 'react';
import { View, Text } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../app/_layout';

type HotelListRouteProp = RouteProp<RootStackParamList, 'HotelListScreen'>;

type Props = {
    route: HotelListRouteProp;
};

const HotelListScreen: React.FC<Props> = ({ route }) => {
    const query = route.params?.query;

    // if (!query) {
    //     return <Text>לא נמצאו תוצאות</Text>;  // הצג הודעה אם ה-query לא קיים
    // }
    return (
        <View>
            <Text>תוצאות עבור: {query}</Text>
        </View>
    );
};

export default HotelListScreen;
