import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { RoomType } from '@/types/Hotel';
import RoomListItem from './RoomListItem';

interface RoomListProps {
    rooms: RoomType[];
}

const RoomList: React.FC<RoomListProps> = ({ rooms }) => {
    if (!rooms || rooms.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>Room Options</Text>
            {rooms.map(room => (
                <RoomListItem key={room.id} room={room} />
            ))}
        </View>
    );
};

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