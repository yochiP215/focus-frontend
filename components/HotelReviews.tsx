// import React, { useEffect, useState } from 'react';
// import { View, Text, StyleSheet, FlatList, Pressable, Image, TextInput, TouchableOpacity } from 'react-native';
// import { Review, Comment } from '../types/Review';
// // import { User } from '../types/User';
// import { useRouter } from 'expo-router';
// import ErrorScreen from '@/app/Screens/ErrorScreen';
// import Loader from './Loader';
// import { useFonts, Roboto_400Regular } from "@expo-google-fonts/roboto";
// import { Lora_400Regular } from "@expo-google-fonts/lora";
// import { Merriweather_400Regular } from "@expo-google-fonts/merriweather";
// import { addCommentToReview, saveCommentLocally, loadCommentsLocally } from '@/services/reviewService';
// import ReviewCard from './ReviewCard';
// // import { Comment } from '../types/Comment';

// interface Props {
//     filterRating?: number|null;
//     reviews: Review[];
//     loading: boolean;
//     error: string | null;
// }
// //בינתיים 
// type User = {
//     id: string;
//     userName: string;
//     profilePic: string;
//     country: string;
// };


// const HotelReviews: React.FC<Props> = ({ filterRating, reviews, loading, error }) => {
//     const [fontsLoaded] = useFonts({
//         Roboto_400Regular,
//         Lora_400Regular,
//         Merriweather_400Regular
//     });
//     const [displayedReviews, setDisplayedReviews] = useState<Review[]>([]);
//     //לאמיתי
//     // const [users, setUsers] = useState<Record<string, User>>({});
//     //טעינת המשתמשים
//     //  const loadUsersFromReviews = async (reviewData: Review[]): Promise<Record<string, User>> => {
//     //     const uniqueUserIds = [...new Set(reviewData.map(r => r.userId))];
//     //     const usersMap: Record<string, User> = {};
//     //     await Promise.all(
//     //       uniqueUserIds.map(async (userId) => {
//     //         try {
//     //           const user = await fetchUserByUserId(userId);
//     //           usersMap[userId] = user;
//     //         } catch (err) {
//     //           console.error(`Error loading user ${userId}`, err);
//     //         }
//     //       })
//     //     );

//     //     setUsers(usersMap) ;
//     //   };
//     //   useEffect(() => {
//     //      loadUsersFromReviews();
//     //     }, [hotelId]);

//     const router = useRouter();
//     const loadCommentsForReviews = async (reviewsToLoad: Review[]) => {
//         const reviewsWithComments = await Promise.all(
//             reviewsToLoad.map(async (review) => {
//                 const comments = await loadCommentsLocally(review.id);
//                 return { ...review, comments };
//             })
//         );
//         return reviewsWithComments;
//     };
//     useEffect(() => {
//         const loadAndSetReviews = async () => {
//             let filteredReviews = [];

//             if (filterRating) {
//                 filteredReviews = filterByRating();
//             } else {
//                 filteredReviews = sortByDate(reviews).slice(0, 3);
//             }

//             const reviewsWithComments = await loadCommentsForReviews(filteredReviews);
//             setDisplayedReviews(reviewsWithComments);
//         };

//         loadAndSetReviews();
//     }, [filterRating, reviews]);

//     // ממיין לפי תאריך    
//     const sortByDate = (array: Review[]): Review[] => {
//         return [...array].sort((a, b) => {
//             const dateA = new Date(a.timestamp).getTime();
//             const dateB = new Date(b.timestamp).getTime();
//             return dateB - dateA;
//         });
//     };

//     // מסנן לפי דירוג אם המשתמש בחר דירוג
//     const filterByRating = (): Review[] => {
//         const numericRating = parseFloat(filterRating != null ? filterRating.toString() : "0");
//         return sortByDate(
//           reviews.filter((review) => {
//             const reviewRating = parseFloat(review.rating.toString());
//             return reviewRating === numericRating || reviewRating === numericRating + 0.5;
//           })
//         );
//       };

//     const mockUsers: Record<string, User> = {
//         '1': {
//             id: '1',
//             userName: 'Daniel levi',
//             country: "israel",
//             profilePic: 'https://randomuser.me/api/portraits/men/31.jpg',
//         },
//         '2': {
//             id: '2',
//             userName: 'sara choen',
//             country: "USA",
//             profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
//         },
//         '3': {
//             id: '3',
//             userName: 'yossi dan',
//             country: "germany",
//             profilePic: 'https://randomuser.me/api/portraits/men/77.jpg',

//         },
//         '4': {
//             id: '4',
//             userName: 'miriam gold',
//             country: "holland",
//             profilePic: 'https://randomuser.me/api/portraits/women/12.jpg',
//         },
//     };


//     if (loading) {
//         return (
//             <Loader />
//         );
//     }
//     return (
//         <View style={styles.container}>
//             {error ? (<ErrorScreen description={error} />) :
//                 (<FlatList
//                     data={displayedReviews}
//                     keyExtractor={(item) => item.id}
//                     contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
//                     renderItem={({ item }) => {
//                         const user = mockUsers[item.userId];
//                       return  <ReviewCard review={item} user={user} setDisplayedReviews={setDisplayedReviews} />
//                     }}
//                 />
//                 )}
//             {/* כפתור חזור */}
//             <Pressable onPress={() => router.back()} style={{ marginBottom: 16 }}>
//                 <Text style={{ fontSize: 16 }}>← back</Text>
//             </Pressable>
//         </View>
//     );


// };
// export default HotelReviews;
// const styles = StyleSheet.create({
//     container: {
//         padding: 16,
//         flex: 1,
//         backgroundColor: '#fff',
//     }
// });

import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { Review } from '../types/Review';
import { useRouter } from 'expo-router';
import ErrorScreen from '@/app/Screens/ErrorScreen';
import Loader from './Loader';
import { useFonts, Roboto_400Regular } from "@expo-google-fonts/roboto";
import { Lora_400Regular } from "@expo-google-fonts/lora";
import { Merriweather_400Regular } from "@expo-google-fonts/merriweather";
import ReviewCard from './ReviewCard';
import { fetchReviewsByHotelId } from '@/services/reviewService';
import { useTranslation } from 'react-i18next';
import { User } from '../types/User';
import { fetchUserByUserId } from '../services/userServise'
import { getUser } from '../api/AuthService'
interface Props {
    hotelId: string;
    filterRating?: number | null;
}
const HotelReviews: React.FC<Props> = ({ filterRating, hotelId }) => {
    const { t } = useTranslation();
    const [fontsLoaded] = useFonts({
        Roboto_400Regular,
        Lora_400Regular,
        Merriweather_400Regular
    });

    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState<number>(0);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [usersMap, setUsersMap] = useState<Record<string, User>>({});

    const router = useRouter();


    // ----- Load Function -----
    const loadReviews = async (reset: boolean = false) => {
        // מניעת קריאות כפולות או מיותרות
        if (loading || (!hasMore && !reset)) {
            return;
        }

        try {
            setLoading(true);
            // קביעת העמוד הנוכחי לטעינה
            const currentPage = reset ? 1 : page;
            const LIMIT = filterRating ? 10 : 3;

            const response = await fetchReviewsByHotelId({
                hotelId: hotelId,
                rating: filterRating || undefined,
                limit: LIMIT,
                page: currentPage,
            });

            // if (reset) {
            //     setReviews(response);
            // } else {
            //     setReviews(prev => [...prev, ...response]);
            // }
            const newReviews: Review[] = reset ? response : [...reviews, ...response]
            setReviews(newReviews);
            setPage(currentPage + 1);
            if (response.length < LIMIT) {
                setHasMore(false);
            }

            const userdids = [...new Set(newReviews.map(review => review.userId))];
            const usermapres = await fetchUsersByIds(userdids);
            setUsersMap(prev => ({ ...prev, ...usermapres }));
            console.log("users", usermapres);
        } catch (err: any) {
            const message = err?.message || '';

            if (message.includes('No reviews found')) {
                setError('No matching reviews found.');
            } else {
                setError('Failed to load reviews.');
            }
        } finally {
            setLoading(false);
        }
    };
    const fetchUsersByIds = async (userIds: string[]) => {
        try {
            const usersMap: Record<string, any> = {};
            const promises = userIds.map(async (userId) => {
                console.log("id", userId);

                const userData = await getUser(userId);
                usersMap[userId] = userData;
            });

            await Promise.all(promises); // מחכים שכל הקריאות יסיימו
            return usersMap;
        } catch (error) {
            console.error('Error fetching multiple users:', error);
            throw error;
        }
    };
    useEffect(() => {
        // בכל פעם שהפילטר משתנה,  טעינה מחדש עם איפוס
        loadReviews(true);
    }, [filterRating]);
    if (!fontsLoaded) return null;
    console.log('loading:', loading, 'error:', error, 'reviews length:', reviews.length);
    if (error) return <ErrorScreen description={error} />;
    if (loading && reviews.length === 0) return <Loader />;
    return (
        error ? (
            <ErrorScreen description={error} />
        ) : (
            <View style={styles.container}>
                <FlatList
                    data={reviews}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }}
                    renderItem={({ item }) => {

                        // return <ReviewCard review={item} setDisplayedReviews={setReviews} displayedReviews={reviews} />;
                        return <ReviewCard review={item} setDisplayedReviews={setReviews} displayedReviews={reviews} user={usersMap[item.userId]} />;
                    }}
                    onEndReached={() => {
                        if (!loading && hasMore) {
                            loadReviews();
                        }
                    }}
                    onEndReachedThreshold={0.5}
                    ListFooterComponent={loading ? <Loader /> : null}
                />
            </View>
        ));
};

export default HotelReviews;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flex: 1,
        backgroundColor: '#fff',
    },
    viewMoreButton: {
        padding: 12,
        backgroundColor: '#eee',
        alignItems: 'center',
        marginVertical: 12,
        borderRadius: 8,
    },
    viewMoreText: {
        fontSize: 16,
        color: '#333',
    }
});

