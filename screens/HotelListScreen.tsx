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
    return (
        <View>
            <Text>HotelListScreen</Text>
            <Text>תוצאות עבור: {query}</Text>
        </View>
    );
};

export default HotelListScreen;
