import React, { useState } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Review, Comment } from '../types/Review';
import { User } from '../types/User';
import { addCommentToReview, saveCommentLocally, loadCommentsLocally } from '@/services/reviewService';

interface Props {
    review: Review;
    user: {
        userId: string;
        userName: string;
        country: string;
        profilePic: string;
    };
    //   user: User;
    onAddComment: (reviewId: string, commentText: string) => void;
}

const ReviewCard: React.FC<Props> = ({ review, user, onAddComment }) => {
    const [commentText, setCommentText] = useState('');
    const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
    const [showComments, setShowComments] = useState<string | null>(null);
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
    const [displayedReviews, setDisplayedReviews] = useState<Review[]>([]);
    const handleAddComment = async (reviewId: string) => {
        if (!commentText.trim()) return;

        const newComment: Comment = {
            id: Math.random().toString(), // מזהה זמני
            userId: 'currentUser', // פה תשני ל-userId הנוכחי
            text: commentText,
            timestamp: new Date().toISOString(),
        };

        // שמירה בשרת
        // await addCommentToReview(reviewId, newComment);

        // שמירה מקומית
        await saveCommentLocally(reviewId, newComment);

        // עדכון התגובות מקומית
        setDisplayedReviews((prevReviews) =>
            prevReviews.map((review) =>
                review.id === reviewId ? { ...review, comments: [...(review.comments || []), newComment] } : review
            )
        );

        setCommentText('');
        setShowCommentInput(null);
    };

    return (
        <View style={styles.reviewCard}>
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
            <TouchableOpacity onPress={() => setShowComments(prev => prev === review.id ? null : review.id)}>
                <Text style={styles.showCommentsText}>View all comments</Text>
            </TouchableOpacity>
            {showComments === review.id && <FlatList
                data={(review.comments || []).slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
                keyExtractor={(comment) => comment.id}
                renderItem={({ item: comment }) => (
                    <View style={styles.comment}>
                        <View style={styles.commentHeader}>
                            <Text style={styles.userName}>{user.userName}</Text>
                            {/* <Text style={styles.userName}>{currentuser.userName}</Text> */}
                            <Text style={styles.timestamp}>{formatDateTime(comment.timestamp)}</Text>
                        </View>
                        <Text style={styles.commentText}>{comment.text}</Text>
                    </View>
                )}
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
