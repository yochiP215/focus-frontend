import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import { Hotel } from '@/types/Hotel';

interface HotelItemProps {
    hotel: Hotel;
    onFavoriteChange: (hotelId: string, isFavorite: boolean) => void;
    onPress: () => void;
}

const renderRatingStars = (rating: number): JSX.Element[] => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
        stars.push(<FontAwesome key={`full-${i}`} name="star" size={16} color="#FFC107" />);
    }
    if (hasHalfStar) {
        stars.push(<FontAwesome key="half" name="star-half-o" size={16} color="#FFC107" />);
    }
    for (let i = 0; i < emptyStars; i++) {
        stars.push(<FontAwesome key={`empty-${i}`} name="star-o" size={16} color="#FFC107" />);
    }
    return stars;
};

const HotelItem: React.FC<HotelItemProps> = ({ hotel, onFavoriteChange, onPress }) => {
    const [isFavorite, setIsFavorite] = useState(hotel.isFavorite);

    const toggleFavorite = () => {
        const newIsFavorite = !isFavorite;
        setIsFavorite(newIsFavorite);
        onFavoriteChange(hotel.id, newIsFavorite);
        console.log(`(simulation) Sender to server: /api/users/updatLovedHotels/USER_ID/`);
        console.log(`(simulation) Request body: { hotelId: ${hotel.id}, action: ${newIsFavorite ? 'add' : 'delete'} }`);
    };

    return (
        <TouchableOpacity onPress={onPress} style={styles.hotelItem}>
            <Image source={{ uri: hotel.imageUrl }} style={styles.hotelImage} />
            <View style={styles.hotelInfo}>
                <Text style={styles.hotelName}>{hotel.name}</Text>
                <Text style={styles.hotelCity}>{hotel.city}</Text>
                <View style={styles.ratingContainer}>{renderRatingStars(hotel.rating)}</View>
            </View>
            <TouchableOpacity style={styles.favoriteButton} onPress={toggleFavorite}>
                <FontAwesome
                    name={isFavorite ? 'heart' : 'heart-o'}
                    size={24}
                    color={isFavorite ? 'red' : 'gray'}
                />
            </TouchableOpacity>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    hotelItem: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 16,
        marginBottom: 12,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 2,
        elevation: 2,
    },
    hotelImage: {
        width: 90,
        height: 90,
        borderRadius: 8,
        marginRight: 16,
    },
    hotelInfo: {
        flex: 1,
    },
    hotelName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    hotelCity: {
        fontSize: 14,
        color: 'gray',
        marginBottom: 4,
    },
    ratingContainer: {
        flexDirection: 'row',
    },
    favoriteButton: {
        padding: 8,
    },
});

export default HotelItem;
