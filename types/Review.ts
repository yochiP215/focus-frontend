import { Comment } from './Comment';
export interface Review {
    id: string;
    hotelId: string;
    userId: string;
    rating: number;
    text: string;
    timestamp: string;
    pictures: string[];
    comments?: Comment[];
  };

