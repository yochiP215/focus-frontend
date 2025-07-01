import React, { useState } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert, Modal, I18nManager } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Review } from '../types/Review';
import { Comment } from '../types/Comment';
import { User } from '../types/User';
import { addCommentToReview, saveCommentLocally, loadCommentsLocally, loadCommentsFromServer } from '@/services/commentService';
import { deleteReview } from '@/services/reviewService';
import { getAuth } from 'firebase/auth';
import app from '../../focus-frontend/app/firebase/firebase';
import { getUser } from '../api/AuthService';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';

interface Props {
    review: Review;
    displayedReviews: Review[];
    setDisplayedReviews: React.Dispatch<React.SetStateAction<Review[]>>;
    user: User;
}

const ReviewCard: React.FC<Props> = ({ review, setDisplayedReviews, displayedReviews, user }) => {
    const [commentText, setCommentText] = useState('');
    const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
    const [showComments, setShowComments] = useState<string | null>(null);
    const [usersMap, setUsersMap] = useState<Record<string, User>>({});
    const [commentsOffsetMap, setCommentsOffsetMap] = useState<Record<string, number>>({});
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [isImageEnlarged, setIsImageEnlarged] = useState(false);
    const auth = getAuth(app);
    const currentUser = auth.currentUser;
    const router = useRouter();
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === 'he'; // קובע את הכיווניות לפי השפה הנבחרת

    //תאריך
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
    //כוכבים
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
        // שינוי כיוון הכוכבים לפי השפה
        return <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row' }}>{stars}</View>;
    };

    const handleAddComment = async (reviewId: string) => {
        if (!currentUser?.uid) {
            console.log("User is not logged in or UID is missing.");
            return;
        }
        const textToAdd = commentText.trim();
        if (!textToAdd) {
            Alert.alert('Please enter a comment before submitting.');
            return;
        }
        const newComment: Comment = {
            id: new Date().toISOString(),
            userId: currentUser.uid,
            reviewId: reviewId,
            text: textToAdd,
            timestamp: new Date().toISOString(),
        };
        setDisplayedReviews(prevReviews =>
            prevReviews.map(review =>
                review.id === reviewId
                    ? { ...review, comments: [...(review.comments || []), newComment] }
                    : review
            )
        );
        setCommentText('');
        setShowCommentInput(null);
        try {
            const serverResponse = await addCommentToReview({
                reviewId: reviewId,
                text: textToAdd,
                userId: currentUser.uid
            });
            setDisplayedReviews(prevReviews =>
                prevReviews.map(review => {
                    if (review.id === reviewId) {
                        const updatedComments = (review.comments || []).map(c =>
                            c.id === newComment.id ? { ...c, id: serverResponse.commentId } : c
                        );
                        return { ...review, comments: updatedComments };
                    }
                    return review;
                })
            );
        } catch (error) {
            console.error("Failed to add comment:", error);
            Alert.alert('Error', 'Failed to add comment. Please try again later.');
            setDisplayedReviews(prevReviews =>
                prevReviews.map(review =>
                    review.id === reviewId
                        ? { ...review, comments: (review.comments || []).filter(c => c.id !== newComment.id) }
                        : review
                )
            );
        }
    };

    const onPressPlus = () => {
        if (!currentUser?.uid) {
            console.log("User is not logged in or UID is missing.");
            setShowLoginModal(true);
            return;
        }
        setShowCommentInput(prev => prev === review.id ? null : review.id);
    };

    const fetchUsersByIds = async (userIds: string[]) => {
        try {
            const usersMap: Record<string, any> = {};
            const promises = userIds.map(async (userId) => {
                const userData = await getUser(userId);
                usersMap[userId] = userData;
            });
            await Promise.all(promises);
            return usersMap;
        } catch (error) {
            console.error('Error fetching multiple users:', error);
            throw error;
        }
    };

    const COMMENTS_LIMIT = 5;
    const loadInitialComments = async (reviewId: string) => {
        const comments = await loadCommentsFromServer(reviewId, 1, COMMENTS_LIMIT);
        const userIds = [...new Set(comments.map(c => c.userId))];
        const newUsersMap = await fetchUsersByIds(userIds);
        setDisplayedReviews(prev =>
            prev.map(r =>
                r.id === reviewId ? { ...r, comments } : r
            )
        );
        setUsersMap(prev => ({ ...prev, ...newUsersMap }));
        setCommentsOffsetMap(prev => ({ ...prev, [reviewId]: COMMENTS_LIMIT }));
    };

    const loadMoreComments = async (reviewId: string) => {
        const review = displayedReviews.find(r => r.id === reviewId);
        if (!review) return;
        const currentOffset = commentsOffsetMap[reviewId] || 0;
        const newComments = await loadCommentsFromServer(reviewId, currentOffset, COMMENTS_LIMIT);
        if (newComments.length === 0) return;
        const userIds = [...new Set(newComments.map(c => c.userId))];
        const newUsersMap = await fetchUsersByIds(userIds);
        setDisplayedReviews(prev =>
            prev.map(r =>
                r.id === reviewId
                    ? { ...r, comments: [...(r.comments || []), ...newComments] }
                    : r
            )
        );
        setUsersMap(prev => ({ ...prev, ...newUsersMap }));
        setCommentsOffsetMap(prev => ({ ...prev, [reviewId]: currentOffset + COMMENTS_LIMIT }));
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

    const handleDeleteReview = async (reviewId: string, userId: string) => {
        try {
            await deleteReview({ reviewId, userId });
            setDisplayedReviews(prevReviews => prevReviews.filter(r => r.id !== reviewId));
            Alert.alert('Review deleted successfully');
        } catch (error) {
            console.error('Failed to delete review:', error);
            Alert.alert('Error deleting review', 'Please try again later.');
        }
    };

    // יוצרים אובייקט סגנון דינמי עבור הרווח לצד התמונה
    const userInfoStyle = {
        flex: 1,
        [isRTL ? 'marginRight' : 'marginLeft']: 10,
    };

    // יוצרים אובייקט סגנון דינמי עבור הרווח לצד אייקון הפח
    const trashIconStyle = {
        [isRTL ? 'marginRight' : 'marginLeft']: 8,
    };

    return (
        <View style={styles.reviewCard}>
            {/* שינוי כיוון השורה הראשית לפי השפה */}
            <View style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center' }}>
                <TouchableOpacity onPress={() => setIsImageEnlarged(prev => !prev)}>
                    <Image source={{ uri: user.profile_picture }}
                        style={styles.image} />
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
                {/* שימוש בסגנון הדינמי שיצרנו */}
                <View style={userInfoStyle}>
                    <Text style={[styles.name, { textAlign: isRTL ? 'right' : 'left' }]}>{user.first_name}</Text>
                    <Text style={[styles.country, { textAlign: isRTL ? 'right' : 'left' }]}>{user.address}</Text>
                    {renderStars(review.rating)}
                </View>
                {review.userId === auth.currentUser?.uid && (
                    <TouchableOpacity onPress={() => handleDeleteReview(review.id, review.userId)}>
                        {/* שימוש בסגנון הדינמי שיצרנו */}
                        <Icon name="trash" size={20} color="black" style={trashIconStyle} />
                    </TouchableOpacity>
                )}
            </View>

            <Text style={[styles.reviewText, { textAlign: isRTL ? 'right' : 'left' }]}>{review.text}</Text>
            <Text style={[styles.dateText, { textAlign: isRTL ? 'right' : 'left' }]}>{t("review.Reviewed")}: {formatDateTime(review.timestamp)}</Text>

            {review.pictures.length > 0 && (
                <FlatList
                    data={review.pictures}
                    keyExtractor={(uri, index) => `${review.id}-pic-${index}`}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    // FlatList יטפל בכיווניות אוטומטית כאשר isRTL פעיל
                    renderItem={({ item: uri }) => (
                        <Image source={{ uri }} style={[styles.reviewImage, { [isRTL ? 'marginLeft' : 'marginRight']: 8 }]} resizeMode="cover" />
                    )}
                    contentContainerStyle={{ paddingVertical: 10 }}
                />
            )}

            {/* שינוי כיוון כפתור הוספת תגובה */}
            <TouchableOpacity style={{ flexDirection: isRTL ? 'row-reverse' : 'row', alignItems: 'center', alignSelf: isRTL ? 'flex-end' : 'flex-start' }} onPress={onPressPlus}>
                <Icon name="plus" size={20} color="green" />
                <Text style={{ color: 'green' }}> {t('review.add_comment')}</Text>
            </TouchableOpacity>

            {showCommentInput && (
                // שינוי כיוון שדה הכנסת תגובה
                <View style={[styles.commentInputContainer, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                    <TextInput
                        style={[styles.commentInput, { textAlign: isRTL ? 'right' : 'left', [isRTL ? 'marginLeft' : 'marginRight']: 8 }]}
                        placeholder={t('review.placeholder')}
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
                <View style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    backgroundColor: 'rgba(0,0,0,0.4)'
                }}>
                    <View style={{
                        backgroundColor: 'white',
                        padding: 24,
                        borderRadius: 12,
                        alignItems: 'center'
                    }}>
                        <Text style={{ fontSize: 16, marginBottom: 16 }}>
                            {t('review.must_login')}
                        </Text>
                        <TouchableOpacity
                            style={{
                                backgroundColor: '#007AFF',
                                paddingHorizontal: 24,
                                paddingVertical: 10,
                                borderRadius: 8,
                                marginBottom: 10
                            }}
                            onPress={() => {
                                setShowLoginModal(false);
                                router.push('../Screens/Auth');
                            }}
                        >
                            <Text style={{ color: 'white', fontWeight: 'bold' }}>{t('go')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setShowLoginModal(false)}>
                            <Text style={{ color: '#007AFF' }}>{t('cancel')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
            <TouchableOpacity onPress={() => handleToggleComments(review.id)} style={{ alignSelf: isRTL ? 'flex-end' : 'flex-start' }}>
                <Text style={styles.showCommentsText}>{t('review.all_comments')}</Text>
            </TouchableOpacity>
            {showComments === review.id && <FlatList
                data={(review.comments || []).slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
                keyExtractor={(comment) => comment.id}
                renderItem={({ item: comment }) => (
                    <View style={styles.comment}>
                        {/* שינוי כיוון כותרת התגובה */}
                        <View style={[styles.commentHeader, { flexDirection: isRTL ? 'row-reverse' : 'row' }]}>
                            {usersMap[comment.userId] ? (
                                <Text style={[styles.userName, { textAlign: isRTL ? 'right' : 'left' }]}>{usersMap[comment.userId].first_name}</Text>
                            ) : (
                                <Text style={[styles.userName, { textAlign: isRTL ? 'right' : 'left' }]}>{t('review.unknown_user')}</Text>)}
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

export default ReviewCard;

const styles = StyleSheet.create({
    reviewCard: {
        padding: 12,
        elevation: 2,
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    name: {
        fontWeight: 'bold',
        // textAlign יוגדר בתוך הקומפוננטה
    },
    country: {
        color: '#888',
        // textAlign יוגדר בתוך הקומפוננטה
    },
    reviewText: {
        marginTop: 10,
        // textAlign יוגדר בתוך הקומפוננטה
    },
    dateText: {
        color: '#aaa',
        marginTop: 5,
        // textAlign יוגדר בתוך הקומפוננטה
    },
    reviewImage: {
        width: 80,
        height: 80,
        borderRadius: 8,
        // marginRight/marginLeft יוגדר בתוך הקומפוננטה
    },
    commentInputContainer: {
        alignItems: 'center',
        marginTop: 10,
        // flexDirection יוגדר בתוך הקומפוננטה
    },
    commentInput: {
        flex: 1,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        paddingVertical: 4,
        // marginRight/marginLeft ו-textAlign יוגדרו בתוך הקומפוננטה
    },
    commentText: {
        fontSize: 14,
        color: '#000',
        // textAlign יוגדר בתוך הקומפוננטה
    },
    comment: {
        backgroundColor: '#f0f0f0',
        padding: 10,
        marginVertical: 5,
        borderRadius: 8,
    },
    commentHeader: {
        justifyContent: 'space-between',
        marginBottom: 5,
        // flexDirection יוגדר בתוך הקומפוננטה
    },
    userName: {
        fontWeight: 'bold',
        color: '#333',
        // textAlign יוגדר בתוך הקומפוננטה
    },
    timestamp: {
        fontSize: 12,
        color: '#666',
    },
    showCommentsText: {
        marginTop: 8,
        color: 'blue',
    },
    image: {
        width: 70,
        height: 70,
        borderRadius: 80,
    },
    enlargedImage: {
        width: 200,
        height: 200,
        borderRadius: 100,
        alignSelf: 'center',
        zIndex: 10,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    centeredView: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});