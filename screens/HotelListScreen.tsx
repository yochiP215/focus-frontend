import React from 'react';
import { View, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const HotelListScreen: React.FC = () => {
    const { id } = useLocalSearchParams();

    return (
        <View>
            <Text>HotelListScreen</Text>
            <Text>תוצאות עבור: {id}</Text>
        </View>
    );
};

export default HotelListScreen;
