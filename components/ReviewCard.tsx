import React, { useState } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, StyleSheet ,Alert} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Review } from '../types/Review';
import { Comment } from '../types/Comment';
import { User } from '../types/User';
import { addCommentToReview, saveCommentLocally, loadCommentsLocally, loadCommentsFromServer } from '@/services/commentService';
import { fetchUserByUserId } from '@/services/userServise';
import { deleteReview } from '@/services/reviewService';
import { getAuth } from 'firebase/auth';
import app from '../../focus-frontend/app/firebase/firebase';
interface Props {
    review: Review;
    displayedReviews: Review[];
    setDisplayedReviews: React.Dispatch<React.SetStateAction<Review[]>>;
}

const ReviewCard: React.FC<Props> = ({ review, setDisplayedReviews, displayedReviews }) => {
    const [commentText, setCommentText] = useState('');
    const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
    const [showComments, setShowComments] = useState<string | null>(null);
    const [usersMap, setUsersMap] = useState<Record<string, User>>({});
    const [commentsOffsetMap, setCommentsOffsetMap] = useState<Record<string, number>>({});
    const auth = getAuth(app);
    const currentUser=auth.currentUser;
    const mockUsers: Record<string, User> = {
        '1': { id: '1', userName: 'Daniel levi', country: 'israel', profilePic: 'https://randomuser.me/api/portraits/men/31.jpg' },
        '2': { id: '2', userName: 'sara choen', country: 'USA', profilePic: 'https://randomuser.me/api/portraits/women/44.jpg' },
        '3': { id: '3', userName: 'yossi dan', country: 'germany', profilePic: 'https://randomuser.me/api/portraits/men/77.jpg' },
        '4': { id: '4', userName: 'miriam gold', country: 'holland', profilePic: 'https://randomuser.me/api/portraits/women/12.jpg' }
    };
    
    const user = mockUsers[review.userId];
    const formatDateTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const time = date.toLocaleTimeString('he-IL', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        });
        const formattedDate = date.toLocaleDateString('he-IL');
        return `${time}, ${formattedDate}`;
    };

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 > 0;
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(<Icon key={i} name="star" size={16} color="gold" />);
            } else if (i === fullStars && hasHalfStar) {
                stars.push(<Icon key={i} name="star-half-full" size={16} color="gold" />);
            } else {
                stars.push(<Icon key={i} name="star-o" size={16} color="#ccc" />);
            }
        }
        return <View style={{ flexDirection: 'row' }}>{stars}</View>;
    };
    //מקומי לוקאל סטוראג
    const loadCommentsForReviews = async (reviewsToLoad: Review[]) => {
        const reviewsWithComments = await Promise.all(
            reviewsToLoad.map(async (review) => {
                const comments = await loadCommentsLocally(review.id);
                return { ...review, comments };
            })
        );
        return reviewsWithComments;
    };
    //הוספת תגובה
    // const handleAddComment = async (reviewId: string) => {
    //     if (!commentText.trim()||!currentUser) return;
    //     const newComment: Comment = {
    //         id: Math.random().toString(),
    //         userId: currentUser?.uid,
    //         reviewId: reviewId,
    //         text: commentText,
    //         timestamp: new Date().toISOString(),
    //     };
    //     // שמירה בשרת
    //     await addCommentToReview(reviewId, commentText, currentUser?.uid);
    //     // שמירה מקומית
    //     // await saveCommentLocally(reviewId, newComment);
    //     // עדכון התגובות מקומית
    //     setDisplayedReviews((prevReviews) =>
    //         prevReviews.map((review) =>
    //             review.id === reviewId ? { ...review, comments: [...(review.comments || []), newComment] } : review
    //         )
    //     );
    //     setCommentText('');
    //     setShowCommentInput(null);
    // };
    const handleAddComment = async (reviewId: string) => {
        if (!currentUser?.uid || commentText.trim() === '') {
            return;
        }
        const newComment: Comment = {
            id: Math.random().toString(),
            userId: currentUser?.uid,
            reviewId: reviewId,
            text: commentText,
            timestamp: new Date().toISOString(),
        };
        // 2. עדכון אופטימי של הממשק
        setDisplayedReviews(prevReviews =>
            prevReviews.map(review =>
                review.id === reviewId ? { ...review, comments: [...(review.comments || []), newComment] } : review
            )
        );
        
        // איפוס השדות בממשק המשתמש מיד
        setCommentText('');
        setShowCommentInput(null);
    //קריאה לשרת
        try {
            const serverResponse = await addCommentToReview({
                reviewId: reviewId,
                text: commentText,
                userId: currentUser.uid
            });
            setDisplayedReviews(prevReviews =>
                prevReviews.map(review => {
                    if (review.id === reviewId) {
                        // השתמש במערך ריק כברירת מחדל אם 'comments' לא קיים
                        const currentComments = review.comments || [];
                        const updatedComments = currentComments.map(c => 
                            c.timestamp === newComment.timestamp ? { ...c, id: serverResponse.commentId } : c
                        );
                        return { ...review, comments: updatedComments };
                    }
                    return review;
                })
            );
        } catch (error) {
            console.error("Failed to add comment:", error);
            Alert.alert('Error', 'Failed to add comment. Please try again later.');
        }
    };


    const fetchUsersByIds = async (userIds: string[]) => {
        try {
            const usersMap: Record<string, any> = {};
            const promises = userIds.map(async (userId) => {
                const userData = await fetchUserByUserId(userId);
                usersMap[userId] = userData;
            });

            await Promise.all(promises); // מחכים שכל הקריאות יסיימו

            return usersMap;
        } catch (error) {
            console.error('Error fetching multiple users:', error);
            throw error;
        }
    };
    const COMMENTS_LIMIT = 5;
    const loadInitialComments = async (reviewId: string) => {
        const comments = await loadCommentsFromServer(reviewId, 0, COMMENTS_LIMIT);
        const userIds = [...new Set(comments.map(c => c.userId))];
        const newUsersMap = await fetchUsersByIds(userIds);
        // עדכון תגובות בתוך מערך הביקורות
        setDisplayedReviews(prev =>
            prev.map(r =>
                r.id === reviewId ? { ...r, comments } : r
            )
        );

        // עדכון usersMap (גלובלי)
        setUsersMap(prev => ({
            ...prev,
            ...newUsersMap,
        }));

        // עדכון offset
        setCommentsOffsetMap(prev => ({
            ...prev,
            [reviewId]: COMMENTS_LIMIT,
        }));
    };

    const loadMoreComments = async (reviewId: string) => {
        const review = displayedReviews.find(r => r.id === reviewId);
        if (!review) return;

        const currentOffset = commentsOffsetMap[reviewId] || 0;
        const newComments = await loadCommentsFromServer(reviewId, currentOffset, COMMENTS_LIMIT);
        if (newComments.length === 0) return;

        const userIds = [...new Set(newComments.map(c => c.userId))];
        const newUsersMap = await fetchUsersByIds(userIds);

        // עדכון תגובות בתוך מערך הביקורות
        setDisplayedReviews(prev =>
            prev.map(r =>
                r.id === reviewId
                    ? { ...r, comments: [...(r.comments || []), ...newComments] }
                    : r
            )
        );
        // עדכון usersMap (גלובלי)
        setUsersMap(prev => ({
            ...prev,
            ...newUsersMap,
        }));

        // עדכון offset
        setCommentsOffsetMap(prev => ({
            ...prev,
            [reviewId]: currentOffset + COMMENTS_LIMIT,
        }));
    };


    const handleToggleComments = async (reviewId: string) => {
        if (showComments === reviewId) {
            setShowComments(null);
        } else {
            const review = displayedReviews.find(r => r.id === reviewId);
            if (!review?.comments) {
                await loadInitialComments(reviewId);
            }
            setShowComments(reviewId);
        }
    };

    // const handleToggleComments = async (reviewId: string) => {
    //     const reviewToToggle = displayedReviews.find(r => r.id === reviewId);
    //     if (!reviewToToggle) return;
    //     if (showComments === reviewId) {
    //         setShowComments(null);
    //     } else {
    //         if (!reviewToToggle.comments || reviewToToggle.comments.length === 0) {
    //             try {
    //                 const comments = await loadCommentsFromServer(reviewId);
    //                 setDisplayedReviews(prevReviews =>
    //                     prevReviews.map(r =>
    //                         r.id === reviewId ? { ...r, comments } : r
    //                     )
    //                 );
    //             } catch (error) {
    //                 console.error(`error loading comments${reviewId}:`, error);
    //             }
    //         }

    //         setShowComments(reviewId);
    //     }
    // };
    const handleDeleteReview = async (reviewId: string,userId:string) => {
        try {
            await deleteReview({ reviewId, userId });
            setDisplayedReviews(prevReviews => prevReviews.filter(r => r.id !== reviewId));
            Alert.alert('Review deleted successfully');
        } catch (error) {
            console.error('Failed to delete review:', error);
            Alert.alert('Error deleting review', 'Please try again later.');

        }
    }
    return (
        <View style={styles.reviewCard}>
            {review.userId === auth.currentUser?.uid && (
                <TouchableOpacity onPress={() => handleDeleteReview(review.id,review.userId)}>
                    <Icon name="trash" size={20} color="red" style={{ marginLeft: 8 }} />
                </TouchableOpacity>
            )}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image source={{ uri: user.profilePic }} style={styles.profilePic} />
                <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.name}>{user.userName}</Text>
                    <Text style={styles.country}>{user.country}</Text>
                    {renderStars(review.rating)}
                </View>
            </View>

            <Text style={[styles.reviewText, { flexWrap: 'wrap' }]}>{review.text}</Text>
            <Text style={styles.dateText}>Reviewed: {formatDateTime(review.timestamp)}</Text>

            {review.pictures.length > 0 && (
                <FlatList
                    data={review.pictures}
                    keyExtractor={(uri, index) => `${review.id}-pic-${index}`}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item: uri }) => (
                        <Image source={{ uri }} style={styles.reviewImage} resizeMode="cover" />
                    )}
                    contentContainerStyle={{ paddingVertical: 10 }}
                />
            )}

            <TouchableOpacity onPress={() => setShowCommentInput(prev => prev === review.id ? null : review.id)}>
                <Icon name="plus" size={20} color="blue" />
            </TouchableOpacity>

            {showCommentInput && (
                <View style={styles.commentInputContainer}>
                    <TextInput
                        style={styles.commentInput}
                        placeholder="Add your comment"
                        value={commentText}
                        onChangeText={setCommentText}
                    />
                    <TouchableOpacity onPress={() => handleAddComment(review.id)}>
                        <Icon name="send" size={20} color="green" />
                    </TouchableOpacity>
                </View>
            )}
            <TouchableOpacity onPress={() => handleToggleComments(review.id)}>
                <Text style={styles.showCommentsText}>View all comments</Text>
            </TouchableOpacity>
            {showComments === review.id && <FlatList
                data={(review.comments || []).slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
                keyExtractor={(comment) => comment.id}
                renderItem={({ item: comment }) => (
                    <View style={styles.comment}>
                        <View style={styles.commentHeader}>
                            <Text style={styles.userName}>{usersMap[comment.userId].userName}</Text>
                            <Text style={styles.timestamp}>{formatDateTime(comment.timestamp)}</Text>
                        </View>
                        <Text style={styles.commentText}>{comment.text}</Text>
                    </View>
                )}
                onEndReached={() => loadMoreComments(review.id)}
                onEndReachedThreshold={0.5}
            />}
        </View>
    );
};

export default ReviewCard;

const styles = StyleSheet.create({
    reviewCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 12,
        marginVertical: 8,
        marginHorizontal: 16,
        elevation: 2,
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    name: { fontWeight: 'bold' },
    country: { color: '#888' },
    reviewText: { marginTop: 10 },
    dateText: { color: '#aaa', marginTop: 5 },
    reviewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 8,
    },
    commentInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    commentInput: {
        flex: 1,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        marginRight: 8,
        paddingVertical: 4,
    },
    commentText: {
        fontSize: 14,
        color: '#000',
    },
    comment: {
        backgroundColor: '#f0f0f0',
        padding: 10,
        marginVertical: 5,
        borderRadius: 8,
    },
    commentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    userName: {
        fontWeight: 'bold',
        color: '#333',
    },
    timestamp: {
        fontSize: 12,
        color: '#666',
    },
    showCommentsText: {
        marginTop: 8,
        color: 'blue',
    },
});
