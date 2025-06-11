import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
// const API_URL = "http://localhost:8080/api/comment";
const API_URL = "http://10.0.2.2:8080/api/comment";
import { Comment } from '../types/Comment';


interface AddCommentParams {
  reviewId: string;
  text: string;
  userId: string;
}
export const addCommentToReview = async ({ reviewId, text, userId }: AddCommentParams) => {
  console.log("adding comment to review", reviewId, text, userId);
  try {
    const body = {
      reviewId: reviewId,
      text: text
    };
    const config = {
      headers: {
        'x-user-uid': userId,
      }
    };
    const response = await axios.post(`${API_URL}/addComment/`, body, config);
    
    return response.data;
    

  } catch (error) {
    console.error(`Failed to add comment to review ${reviewId}:`, error);
    throw error;
  }
};


export const loadCommentsFromServer = async (
  reviewId: string,
  page: number = 1,
  limit: number = 5
): Promise<Comment[]> => {
  try {
    const response = await axios.get(`${API_URL}/getCommentsByReviewId/${reviewId}/`, {
      params: { page, limit }
    });

    console.log('Comments response:', response.data);

  
    return response.data.comments || [];
  } catch (error) {
    console.error('Failed to load comments from server:', error);
    return [];
  }
};


 
  export const saveCommentLocally = async (reviewId: string, comment: Comment) => {
    const storageKey = `review_${reviewId}_comments`;
    const existingComments = await AsyncStorage.getItem(storageKey);
    const comments = existingComments ? JSON.parse(existingComments) : [];
    comments.push(comment);
    await AsyncStorage.setItem(storageKey, JSON.stringify(comments));
  };
  
 
  export const loadCommentsLocally = async (reviewId: string) => {
    const storageKey = `review_${reviewId}_comments`;
    const existingComments = await AsyncStorage.getItem(storageKey);
    return existingComments ? JSON.parse(existingComments) : [];
  };
