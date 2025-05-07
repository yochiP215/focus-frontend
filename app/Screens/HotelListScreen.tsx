import React, { useState, useMemo } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';

interface Props {
    cityName: String;
}
const HotelListScreen: React.FC<Props> = ({ cityName }) => {
    return (
        <View style={styles.container}>
            <Text> this is HotelListScreen component for a city: {cityName}</Text>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        padding: 16,
    }
});
export default HotelListScreen;