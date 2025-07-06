/**
 * A container component for displaying a list of available hotel rooms.
 * It receives an array of rooms, displays a main title, and then renders
 * a `RoomListItem` component for each room in the array.
 * Its purpose is to organize the room display under a single, clear heading.
 *
 * @param {RoomType[]} rooms - An array of `RoomType` objects, each representing a room.
 * @returns A component that displays a title and a list of room items, or null if the rooms array is empty.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RoomType } from '@/types/Hotel';
import RoomListItem from './RoomListItem'; // Import the component that displays a single room

interface RoomListProps {
    rooms: RoomType[];
}

const RoomList: React.FC<RoomListProps> = ({ rooms }) => {
    // Validation: If there are no rooms, render nothing.
    if (!rooms || rooms.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            {/* Main title for the section */}
            <Text style={styles.mainTitle}>Room Options</Text>
            
            {/* 
              Loop through the rooms array.
              For each 'room', it renders the RoomListItem component,
              passing it the room details and a unique key.
            */}
            {rooms.map(room => (
                <RoomListItem key={room.id} room={room} />
            ))}
        </View>
    );
};

// Styles for the component
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
        paddingLeft: 0,
        marginTop: 32,
        marginBottom: 16,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1D2939',
        paddingLeft:16,
        marginBottom: 16,
    },
});

export default RoomList;