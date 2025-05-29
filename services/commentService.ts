import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
const API_URL = "https://api/comments";
import { Comment } from '../types/Comment';

// הוספת תגובה לשרת
export const addCommentToReview = async (reviewId: string, comment: Comment) => {
    const response = await axios.post(`/reviews/${reviewId}`, comment);
    return response.data;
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

//   export const loadCommentsFromServer = async (reviewId: string): Promise<Comment[]> => {
//     try {
//       const response = await axios.get<Comment[]>(`${API_URL}/comments/${reviewId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Failed to load comments from server:', error);
//       return [];
//     }
//   };
//עם LIMIT AND OFFSET
  export const loadCommentsFromServer = async (
    reviewId: string,
    offset: number = 0,
    limit: number = 5
  ): Promise<Comment[]> => {
    try {
      const response = await axios.get<Comment[]>(`${API_URL}/comments/${reviewId}`, {
        params: { offset, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Failed to load comments from server:', error);
      return [];
    }
  };
  