import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Image, TextInput, TouchableOpacity } from 'react-native';
import { Review, Comment } from '../types/Review';
// import { User } from '../types/User';
import Icon from 'react-native-vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import ErrorScreen from '@/app/Screens/ErrorScreen';
import Loader from './Loader';
import { useFonts, Roboto_400Regular } from "@expo-google-fonts/roboto";
import { Lora_400Regular } from "@expo-google-fonts/lora";
import { Merriweather_400Regular } from "@expo-google-fonts/merriweather";
import { addCommentToReview, saveCommentLocally, loadCommentsLocally } from '@/services/reviewService';
// import { Comment } from '../types/Comment';

interface Props {
    filterRating?: number|null;
    reviews: Review[];
    loading: boolean;
    error: string | null;
}
//בינתיים 
type User = {
    userId: string;
    userName: string;
    profilePic: string;
    country: string;
};


const HotelReviews: React.FC<Props> = ({ filterRating, reviews, loading, error }) => {
    const [fontsLoaded] = useFonts({
        Roboto_400Regular,
        Lora_400Regular,
        Merriweather_400Regular
    });
    const [showCommentInput, setShowCommentInput] = useState<string | null>(null);
    const [commentText, setCommentText] = useState('');
    const [showComments, setShowComments] = useState<string | null>(null);
    const [displayedReviews, setDisplayedReviews] = useState<Review[]>([]);
    // const [users, setUsers] = useState<Record<string, User>>({});
    //טעינת המשתמשים
    //  const loadUsersFromReviews = async (reviewData: Review[]): Promise<Record<string, User>> => {
    //     const uniqueUserIds = [...new Set(reviewData.map(r => r.userId))];
    //     const usersMap: Record<string, User> = {};
    //     await Promise.all(
    //       uniqueUserIds.map(async (userId) => {
    //         try {
    //           const user = await fetchUserByHotelId(userId);
    //           usersMap[userId] = user;
    //         } catch (err) {
    //           console.error(`Error loading user ${userId}`, err);
    //         }
    //       })
    //     );

    //     setUsers(usersMap) ;
    //   };
    //   useEffect(() => {
    //      loadUsersFromReviews();
    //     }, [hotelId]);

    const router = useRouter();
    const loadCommentsForReviews = async (reviewsToLoad: Review[]) => {
        const reviewsWithComments = await Promise.all(
            reviewsToLoad.map(async (review) => {
                const comments = await loadCommentsLocally(review.id);
                return { ...review, comments };
            })
        );
        return reviewsWithComments;
    };
    useEffect(() => {
        const loadAndSetReviews = async () => {
            let filteredReviews = [];

            if (filterRating) {
                filteredReviews = filterByRating();
            } else {
                filteredReviews = sortByDate(reviews).slice(0, 3);
            }

            const reviewsWithComments = await loadCommentsForReviews(filteredReviews);
            setDisplayedReviews(reviewsWithComments);
        };

        loadAndSetReviews();
    }, [filterRating, reviews]);

    // ממיין לפי תאריך    
    const sortByDate = (array: Review[]): Review[] => {
        return [...array].sort((a, b) => {
            const dateA = new Date(a.timestamp).getTime();
            const dateB = new Date(b.timestamp).getTime();
            return dateB - dateA;
        });
    };

    // מסנן לפי דירוג אם המשתמש בחר דירוג
    const filterByRating = (): Review[] => {
        const numericRating = parseFloat(filterRating != null ? filterRating.toString() : "0");        return sortByDate(
            reviews.filter((review) => {
                const reviewRating = parseFloat(review.rating.toString());
                return Math.abs(reviewRating - numericRating) <= 0.5;
            })
        );
    };

    const mockUsers: Record<string, User> = {
        '1': {
            userId: '1',
            userName: 'Daniel levi',
            country: "israel",
            profilePic: 'https://randomuser.me/api/portraits/men/31.jpg',
        },
        '2': {
            userId: '2',
            userName: 'sara choen',
            country: "USA",
            profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
        },
        '3': {
            userId: '3',
            userName: 'yossi dan',
            country: "germany",
            profilePic: 'https://randomuser.me/api/portraits/men/77.jpg',

        },
        '4': {
            userId: '4',
            userName: 'miriam gold',
            country: "holland",
            profilePic: 'https://randomuser.me/api/portraits/women/12.jpg',
        },
    };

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
        const validRating = Math.min(5, Math.max(0, rating));
        const fullStars = Math.floor(validRating);
        const hasHalfStar = validRating % 1 > 0;
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push(
                    <Icon key={i} name="star" size={16} color="gold" />
                );
            } else if (i === fullStars && hasHalfStar) {
                stars.push(
                    <Icon key={i} name="star-half-full" size={16} color="gold" />
                );
            } else {
                stars.push(
                    <Icon key={i} name="star-o" size={16} color="#ccc" />
                );
            }
        }

        return <View style={{ flexDirection: 'row' }}>{stars}</View>;
    };

    if (loading) {
        return (
            <Loader />
        );
    }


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
        <View style={styles.container}>
            {error ? (<ErrorScreen description={error} />) :
                (<FlatList
                    data={displayedReviews}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
                    renderItem={({ item }) => {
                        const user = mockUsers[item.userId];
                        return (
                            <View style={styles.reviewCard}>
                                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                    <Image
                                        source={{ uri: user.profilePic }}
                                        style={styles.profilePic}
                                    />
                                    <View style={{ flex: 1, marginLeft: 10 }}>
                                        <Text style={styles.name}>{user.userName}</Text>
                                        <Text style={styles.country}>{user.country}</Text>
                                        {renderStars(item.rating)}
                                    </View>
                                </View>

                                <Text style={[styles.reviewText, { flexWrap: 'wrap' }]}>
                                    {item.text}
                                </Text>
                                <Text style={styles.dateText}>Reviewed: {formatDateTime(item.timestamp)}</Text>

                                {item.pictures.length > 0 && (
                                    <FlatList
                                        data={item.pictures}
                                        keyExtractor={(uri, index) => `${item.id}-pic-${index}`}
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        renderItem={({ item: uri }) => (
                                            <Image source={{ uri }} style={styles.reviewImage} resizeMode="cover" />
                                        )}
                                        contentContainerStyle={{ paddingVertical: 10 }}
                                    />
                                )}

                                <TouchableOpacity onPress={() => setShowCommentInput(prev => prev === item.id ? null : item.id)}>
                                    <Icon name="plus" size={20} color="blue" />
                                </TouchableOpacity>
                                {showCommentInput === item.id && (
                                    <View style={styles.commentInputContainer}>
                                        <TextInput
                                            style={styles.commentInput}
                                            placeholder="Add your comment"
                                            value={commentText}
                                            onChangeText={setCommentText}
                                        />
                                        <TouchableOpacity onPress={() => handleAddComment(item.id)}>
                                            <Icon name="send" size={20} color="green" />
                                        </TouchableOpacity>
                                    </View>
                                )}

                                <TouchableOpacity onPress={() => setShowComments(prev => prev === item.id ? null : item.id)}>
                                    <Text style={styles.showCommentsText}>View all comments</Text>
                                </TouchableOpacity>

                                {showComments === item.id && <FlatList
                                    data={(item.comments || []).slice().sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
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
                    }}
                />


                )}
            {/* כפתור חזור */}
            <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
                <Text style={{ fontSize: 16 }}>← back</Text>
            </Pressable>
        </View>
    );


};
export default HotelReviews;
const styles = StyleSheet.create({
    container: {
        padding: 16,
        flex: 1,
        backgroundColor: '#fff',
    },
    reviewCard: {
        padding: 10,
        borderBottomWidth: 1,
        borderColor: '#ccc',
        width: '100%',
    },
    name: {
        fontWeight: 'bold',
        fontSize: 16,
        flexWrap: 'wrap',
    },
    country: {
        fontSize: 12,
        color: '#666',
        flexWrap: 'wrap',
    },
    reviewText: {
        fontSize: 15,
        marginVertical: 8,
        flexShrink: 1,
    },
    profilePic: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    reviewImage: {
        width: 100,
        height: 100,
        borderRadius: 8,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    dateText: {
        fontSize: 12,
        color: '#666',
        marginTop: 5,
    },
    commentInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    commentInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 8,
        borderRadius: 8,
        marginRight: 8,
    },
    showCommentsText: {
        marginTop: 8,
        color: 'blue',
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
    commentText: {
        fontSize: 14,
        color: '#000',
    },
});

