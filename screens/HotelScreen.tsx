import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const HotelScreen: React.FC = () => {
    const { id } = useLocalSearchParams();

    return (
        <View>
            <Text>HotelScreen</Text>
            <Text>תוצאות עבור: {id}</Text>
        </View>
    );
};

export default HotelScreen;
