import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
// const API_URL = "http://localhost:8080/api/comment";
const API_URL = "http://10.0.2.2:8080/api/comment";
import { Comment } from '../types/Comment';

// הוספת תגובה לשרת
// ממשק שמתאר את כל מה שצריך כדי להוסיף תגובה
interface AddCommentParams {
  reviewId: string;
  text: string;
  userId: string;
}
export const addCommentToReview = async ({ reviewId, text, userId }: AddCommentParams) => {
  try {
    const body = {
      reviewId: reviewId,
      text: text
    };
    const config = {
      headers: {
        'userId': userId
      }
    };
    const response = await axios.post(`${API_URL}/addComment/`, body, config);
    return response.data;

  } catch (error) {
    console.error(`Failed to add comment to review ${reviewId}:`, error);
    throw error;
  }
};

//עם LIMIT AND OFFSET
export const loadCommentsFromServer = async (
  reviewId: string,
  page: number = 0,
  limit: number = 5
): Promise<Comment[]> => {
  try {
    const response = await axios.get<Comment[]>(`${API_URL}/getCommentsByReviewId/${reviewId}/`, {
      params: { page, limit }
    });
    return response.data;
  } catch (error) {
    console.error('Failed to load comments from server:', error);
    return [];
  }
};

  // שמירת תגובה ב-AsyncStorage
  export const saveCommentLocally = async (reviewId: string, comment: Comment) => {
    const storageKey = `review_${reviewId}_comments`;
    const existingComments = await AsyncStorage.getItem(storageKey);
    const comments = existingComments ? JSON.parse(existingComments) : [];
    comments.push(comment);
    await AsyncStorage.setItem(storageKey, JSON.stringify(comments));
  };
  
  // טעינת תגובות מקומיות
  export const loadCommentsLocally = async (reviewId: string) => {
    const storageKey = `review_${reviewId}_comments`;
    const existingComments = await AsyncStorage.getItem(storageKey);
    return existingComments ? JSON.parse(existingComments) : [];
  };
