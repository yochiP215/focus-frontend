import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
const API_URL = "https://api/reviews"; 
import { Comment } from '../types/Review';
export  const fetchReviewsHotels = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

export  const fetchReviewsByHotelId = async (hotelId: string) => {
  try {
    const response = await axios.get(API_URL, {
      params: { hotelId }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching reviews:', error);
    throw error;
  }
};

// הוספת תגובה לשרת
export const addCommentToReview = async (reviewId: string, comment: Comment) => {
  const response = await axios.post(`/reviews/${reviewId}/comments`, comment);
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