import React, { useState } from 'react';
import { Image, StyleSheet, Pressable, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Loader from '@/components/Loader';

type ImageGalleryModalProps = {
    pictures: string[];
    startIndex: number;
    onClose: () => void;
};

const ImageGalleryModal = ({ pictures, startIndex, onClose }: ImageGalleryModalProps): JSX.Element => {
    const [currentIndex, setCurrentIndex] = useState(startIndex);

    const goToPrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const goToNext = () => {
        if (currentIndex < pictures.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    if (!pictures || pictures.length === 0) {
        return (
            <View style={styles.container}>
                <Loader />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.counterText}>{`${currentIndex + 1} / ${pictures.length}`}</Text>
                <Pressable onPress={onClose} >
                    <Ionicons name="close-circle" size={36} color="rgba(255, 255, 255, 0.9)" />
                </Pressable>
            </View>

            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: pictures[currentIndex] }}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            <Pressable
                onPress={goToPrevious}
                disabled={currentIndex === 0}
                style={[styles.navButton, styles.prevButton]}
            >
                <Ionicons name="chevron-back-circle-outline" size={44} color={currentIndex === 0 ? 'rgba(255, 255, 255, 0.3)' : 'white'} />
            </Pressable>

            <Pressable
                onPress={goToNext}
                disabled={currentIndex === pictures.length - 1}
                style={[styles.navButton, styles.nextButton]}
            >
                <Ionicons name="chevron-forward-circle-outline" size={44} color={currentIndex === pictures.length - 1 ? 'rgba(255, 255, 255, 0.3)' : 'white'} />
            </Pressable>
        </View>
    );
};

export default ImageGalleryModal;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        justifyContent: 'center',
    },
    header: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        zIndex: 10,
    },
    counterText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
   
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    navButton: {
        position: 'absolute',
        top: '50%',
        transform: [{ translateY: -22 }],
        zIndex: 5,
    },
    prevButton: {
        left: 15,
    },
    nextButton: {
        right: 15,
    },
});