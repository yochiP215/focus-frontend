import React, { useState } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { auth } from '../firebase'; // Adjust the import based on your file structure
import { formatDateTime } from '../utils'; // Adjust the import based on your file structure
import { useTranslation } from 'react-i18next';

interface Review {
    id: string;
    userId: string;
    text: string;
    rating: number;
    timestamp: string;
    pictures: string[];
    comments?: Comment[];
}

interface Comment {
    id: string;
    userId: string;
    reviewId: string;
    text: string;
    timestamp: string;
}

interface User {
    uid: string;
    first_name: string;
    last_name: string;
    profile_picture: string;
    address: string;
}

interface Props {
    review: Review;
    setDisplayedReviews: React.Dispatch<React.SetStateAction<Review[]>>;
    displayedReviews: Review[];
    user: User;
}

const ReviewCard: React.FC<Props> = ({ review, setDisplayedReviews, displayedReviews, user }) => {
    const [commentText, setCommentText] = useState('');
    const [showCommentInput, setShowCommentInput] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [isImageEnlarged, setIsImageEnlarged] = useState(false);
    const [showComments, setShowComments] = useState<number | null>(null);

    const { i18n } = useTranslation();
    const isRTL = i18n.language === 'he' || i18n.language === 'ar';

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <Icon
                    key={i}
                    name={i < rating ? 'star' : 'star-o'}
                    size={15}
                    color="#FFD700"
                    style={{ marginHorizontal: 1 }}
                />
            );
        }
        return <View style={{ flexDirection: 'row' }}>{stars}</View>;
    };

    const handleDeleteReview = (reviewId: string, userId: string) => {
        // Add your delete logic here
        Alert.alert(
            'Delete Review',
            'Are you sure you want to delete this review?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'OK',
                    onPress: () => {
                        // Call your delete function here
                        console.log('Review deleted:', reviewId);
                    },
                },
            ],
            { cancelable: false }
        );
    };

    const handleAddComment = (reviewId: string) => {
        if (!commentText.trim()) return;

        // Add your comment submission logic here
        console.log('Comment added:', commentText, 'for review:', reviewId);
        setCommentText('');
        setShowCommentInput(false);
    };

    const handleToggleComments = (reviewId: number) => {
        setShowComments(prev => (prev === reviewId ? null : reviewId));
    };

    const loadMoreComments = (reviewId: string) => {
        // Add your logic to load more comments
        console.log('Load more comments for review:', reviewId);
    };

    return (
        <View style={[styles.reviewCard, { direction: isRTL ? 'rtl' : 'ltr' }]}>
            <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => setIsImageEnlarged(prev => !prev)}>
                    <Image source={{ uri: user.profile_picture }} style={styles.image} />
                </TouchableOpacity>
                <Modal
                    visible={isImageEnlarged}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setIsImageEnlarged(false)}
                >
                    <TouchableOpacity
                        style={styles.modalOverlay}
                        activeOpacity={1}
                        onPress={() => setIsImageEnlarged(false)}
                    >
                        <View style={styles.centeredView}>
                            <Image
                                source={{ uri: user?.profile_picture }}
                                style={styles.enlargedImage}
                            />
                        </View>
                    </TouchableOpacity>
                </Modal>
                <View style={{ flex: 1, marginLeft: isRTL ? 0 : 10, marginRight: isRTL ? 10 : 0 }}>
                    <Text style={styles.name}>{user.first_name}</Text>
                    <Text style={styles.country}>{user.address}</Text>
                    {renderStars(review.rating)}
                </View>
                {review.userId === auth.currentUser?.uid && (
                    <TouchableOpacity onPress={() => handleDeleteReview(review.id, review.userId)}>
                        <Icon name="trash" size={20} color="black" style={{ marginLeft: isRTL ? 0 : 8, marginRight: isRTL ? 8 : 0 }} />
                    </TouchableOpacity>
                )}
            </View>

            <Text style={[styles.reviewText, { flexWrap: 'wrap', textAlign: isRTL ? 'right' : 'left' }]}>{review.text}</Text>
            <Text style={[styles.dateText, { textAlign: isRTL ? 'right' : 'left' }]}>Reviewed: {formatDateTime(review.timestamp)}</Text>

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

            <TouchableOpacity style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center' }} onPress={() => setShowCommentInput(prev => !prev)}>
                <Icon name="plus" size={20} color="green" />
                <Text style={{ color: 'green' }}> Add Comment</Text>
            </TouchableOpacity>

            {showCommentInput && (
                <View style={[styles.commentInputContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <TextInput
                        style={[styles.commentInput, { textAlign: isRTL ? 'right' : 'left' }]}
                        placeholder="Add your comment"
                        value={commentText}
                        onChangeText={setCommentText}
                    />
                    <TouchableOpacity onPress={() => handleAddComment(review.id)}>
                        <Icon name="send" size={20} color="green" />
                    </TouchableOpacity>
                </View>
            )}
            <Modal
                visible={showLoginModal}
                transparent
                animationType="fade"
                onRequestClose={() => setShowLoginModal(false)}
            >
                {/* ...existing code... */}
            </Modal>
            <TouchableOpacity onPress={() => handleToggleComments(review.id)}>
                <Text style={styles.showCommentsText}>View all comments</Text>
            </TouchableOpacity>
            {showComments === review.id && <FlatList
                data={(review.comments || []).slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
                keyExtractor={(comment) => comment.id}
                renderItem={({ item: comment }) => (
                    <View style={[styles.comment, { alignSelf: isRTL ? 'flex-end' : 'flex-start' }]}>
                        <View style={[styles.commentHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                            {usersMap[comment.userId] ? (
                                <Text style={styles.userName}>{usersMap[comment.userId].first_name}</Text>
                            ) : (
                                <Text style={styles.userName}>Unknown User</Text>)}
                            <Text style={styles.timestamp}>{formatDateTime(comment.timestamp)}</Text>
                        </View>
                        <Text style={[styles.commentText, { textAlign: isRTL ? 'right' : 'left' }]}>{comment.text}</Text>
                    </View>
                )}
                onEndReached={() => loadMoreComments(review.id)}
                onEndReachedThreshold={0.5}
            />}
        </View>
    );
};

const styles = StyleSheet.create({
    reviewCard: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginVertical: 10,
        elevation: 2,
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    centeredView: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
    },
    enlargedImage: {
        width: '90%',
        height: '90%',
        borderRadius: 10,
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    country: {
        color: '#777',
        fontSize: 14,
    },
    reviewText: {
        marginTop: 10,
        fontSize: 15,
        color: '#333',
    },
    dateText: {
        fontSize: 12,
        color: '#aaa',
        marginTop: 5,
    },
    reviewImage: {
        width: 100,
        height: 100,
        borderRadius: 10,
        marginRight: 10,
    },
    commentInputContainer: {
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 10,
        marginTop: 10,
    },
    commentInput: {
        flex: 1,
        padding: 10,
        borderRadius: 20,
        backgroundColor: '#f9f9f9',
        marginRight: 10,
    },
    showCommentsText: {
        color: 'blue',
        marginTop: 10,
        textAlign: 'center',
    },
    comment: {
        backgroundColor: '#f1f1f1',
        borderRadius: 10,
        padding: 10,
        marginVertical: 5,
        maxWidth: '80%',
    },
    commentHeader: {
        marginBottom: 5,
    },
    userName: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    timestamp: {
        fontSize: 12,
        color: '#aaa',
    },
    commentText: {
        fontSize: 14,
        color: '#333',
    },
});

export default ReviewCard;