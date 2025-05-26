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

  export interface Comment {
    id: string;
    userId: string;
    text: string;
    timestamp: string;
}

