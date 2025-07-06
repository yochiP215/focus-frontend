/**
 * @file Review.ts
 * @description Defines the data structure for a user's review of a hotel.
 */
import { Comment } from './Comment';

export interface Review {
    id: string;           // Unique review ID.
    hotelId: string;      // ID of the reviewed hotel.
    userId: string;       // ID of the authoring user.
    rating: number;       // The given rating (e.g., 1-5).
    text: string;         // The review's text content.
    timestamp: string;    // Creation timestamp.
    pictures: string[];   // Attached picture URLs.
    comments?: Comment[]; // Associated comments (optional).
  };