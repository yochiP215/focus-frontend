/** Defines data structures for the Hotel entity. */

/** Represents a Question & Answer pair. */
export interface qa {
  question: string; // The question text.
  answer: string;   // The answer text.
}

/** Represents a type of hotel room. */
export interface RoomType {
  id: string;                 // Unique ID.
  name: string;               // Room type name (e.g., "Presidential Suite").
  pricePerNight: number;      // Price per night.
  details: RoomDetail[];      // List of room features.
}

/** A specific feature of a room. */
export interface RoomDetail {
  icon: string; // Icon name.
  text: string; // Descriptive text.
}

/** A single hotel policy or rule. */
export interface rules {
  text: string; // The rule's text.
  icon: string; // Associated icon.
}

/** A key highlight or feature of the hotel. */
export interface highlights {
  text: string; // The highlight's text.
  icon: string; // Associated icon.
}

/** A category of hotel facilities (e.g., "Sports"). */
export interface FacilityCategory {
  category: string; // The category name.
  icon: string;     // The category icon.
  items: string[];  // List of facility names in this category.
}

/** The main interface representing a Hotel object. */
export interface Hotel {
  id: string;                   // Unique hotel ID.
  name: string;                 // Hotel's name.
  city: string;                 // City location.
  country: string;              // Country location.
  imageUrl: string;             // Primary image URL.
  pictures: string[];           // Additional image URLs.
  rating: number;               // Average rating.
  reviews: string[];            // Associated review IDs.
  popularityScore: number;      // Popularity score.
  isFavorite: boolean;          // Is favorited by user.
  location: {                   // Geographic coordinates.
    latitude: number;
    longitude: number;
  };
  qa?: qa[];                    // Q&A list (optional).
  description?: string;         // Hotel description (optional).
  roomTypes?: RoomType[];       // Available room types (optional).
  rules?: rules[];              // Rules & policies (optional).
  highlights?: highlights[];    // Highlights (optional).
  facilities_by_category?: FacilityCategory[]; // Categorized facilities (optional).
}