import React, { useEffect, useState } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { fetchReviewsHotels } from '@/services/reviewService';

const LotsOfHotelsReview: React.FC = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadReviews = async () => {
            try {
                const fetchedReviews = await fetchReviewsHotels();
                setReviews(fetchedReviews);
            } catch (error) {
                console.error('Error fetching reviews:', error);
            } finally {
                setLoading(false);
            }
        };

        loadReviews();
    }, []);

    return (
        <View >
            <Text>LotsOfHotelsReview</Text>
            
        </View>
    );
};

export default LotsOfHotelsReview;

const styles = StyleSheet.create({

});
