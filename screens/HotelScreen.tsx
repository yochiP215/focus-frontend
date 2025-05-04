import React from 'react';
import { View, Text } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../app/_layout';

type HotelListRouteProp = RouteProp<RootStackParamList, 'HotelScreen'>;

type Props = {
    route: HotelListRouteProp;
};

const HotelScreen: React.FC<Props> = ({ route }) => {
    const { hotel } = route.params;

    return (
        <View>
            <Text>HotelScreen</Text>
            <Text>תוצאות עבור: {hotel}</Text>
        </View>
    );
};

export default HotelScreen;
