/**
 * A component that displays a single item in a room list (a room card).
 * It shows the room's name, a list of its key features (like "2 beds", "Wi-Fi"),
 * and the price per night.
 * The design divides the card into two main sections (info and price)
 * separated by a vertical line.
 *
 * @param {RoomType} room - An object containing all the details of the room.
 * @returns A visual component styled as a "card" that displays the room's details.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RoomType } from '@/types/Hotel';

interface RoomListItemProps {
  room: RoomType;
}

const RoomListItem: React.FC<RoomListItemProps> = ({ room }) => {
  return (
    // The card container, with background, border, and shadow.
    <View style={styles.card}>
      {/* Left side of the card: room name and features */}
      <View style={styles.infoContainer}>
        <Text style={styles.roomName}>{room.name}</Text>
        
        {/* Container for room features, allowing items to wrap to a new line */}
        <View style={styles.detailsContainer}>
          {/* Loop over each feature in the room's details array */}
          {room.details.map((detail, index) => (
            <View key={index} style={styles.detailItem}>
              {/* The feature's icon */}
              <Ionicons
                name={detail.icon as any}
                size={15}
                color="#667085"
              />
              {/* The feature's text */}
                <Text style={styles.detailText}>{detail.text}</Text>
              </View>
         ))}
        </View>
      </View>

      {/* Vertical separator line */}
      <View style={styles.verticalSeparator} />

      {/* Right side of the card: the price */}
      <View style={styles.priceContainer}>
        <Text style={styles.price}>${room.pricePerNight}</Text>
      </View>
    </View>
  );
};

// Styles for the component
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
    marginBottom: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row', // Arranges content (info, line, price) in a row
    alignItems: 'center', // Vertically aligns content to the center
  },
  infoContainer: {
    flex: 1, // Allows the info section to take up all available space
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
    flexWrap: 'wrap', // Allows features to wrap if there isn't enough space
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12, // Spacing between feature items
    marginBottom: 5,
  },
  detailText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#475467',
  },
  verticalSeparator: {
    width: 1,
    alignSelf: 'stretch', // Makes the line stretch to the full height of the card
    backgroundColor: '#EAECF0',
    marginHorizontal: 16,
  },
  priceContainer: {
    // No special style, just used as a container for the price
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D2939',
  },
});

export default RoomListItem;