import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoomType } from '@/types/Hotel';

interface RoomListItemProps {
  room: RoomType;
}

const RoomListItem: React.FC<RoomListItemProps> = ({ room }) => {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.roomName}>{room.name}</Text>
        <View style={styles.detailsContainer}>
          {room.details.map((detail, index) => (
            <View key={index} style={styles.detailItem}>
              <Ionicons
                name={detail.icon as any}
                size={15}
                color="#667085"
              />
                <Text style={styles.detailText}>{detail.text}</Text>
              </View>
         ))}
        </View>
      </View>

      <View style={styles.verticalSeparator} />

      <View style={styles.priceContainer}>
        <Text style={styles.price}>${room.pricePerNight}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
    marginBottom: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoContainer: {
    flex: 1,
  },
  roomName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#101828',
    marginBottom: 8,
  },
  detailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 5,
  },
  detailText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#475467',
  },
  verticalSeparator: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: '#EAECF0',
    marginHorizontal: 16,
  },
  priceContainer: {},
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D2939',
  },
});

export default RoomListItem;