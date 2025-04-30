// import React, { useState, useEffect } from 'react';
// import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
// import { getSearches } from '../api/ApiService';
// import debounce from 'lodash.debounce';

// interface InteractiveSearchProps {
//     uid: string;
// }
// const InteractiveSearch: React.FC<InteractiveSearchProps> = ({ uid }) => {
//     const [searchText, setSearchText] = useState('');

//     const [searchResults, setSearchResults] = useState<string[]>([]);


//     const getSearches = async (search: string) => {
//         return ["result 1", "result 2", "result 3"];
//     };



//     const handleInputChange = debounce(async (text: string) => {
//         setSearchText(text);
//         const searchResults = await getSearches(text);
//         setSearchResults(searchResults);

//     }, 400);

//     return (
//         <View style={styles.container}>
//             <Text style={styles.header}>InteractinveSearches</Text>
//             <TextInput
//                 style={styles.input}
//                 placeholder="search..."
//                 value={searchText}
//                 onChangeText={handleInputChange}

//             />



//             {searchResults.length > 0 && (
//                 <View style={styles.searchResultsContainer}>
//                     {searchResults.map((search, index) => (
//                         <TouchableOpacity key={index} style={styles.searchResultItem}>
//                             <Text style={styles.searchResultText}>{search}</Text>
//                         </TouchableOpacity>
//                     ))}
//                 </View>
//             )}
//         </View>
//     );
// };

// const styles = StyleSheet.create({
//     container: {
//         padding: 16,
//         position: 'relative',
//     },
//     input: {
//         marginTop: 16,
//         height: 48,
//         borderColor: '#ccc',
//         borderWidth: 1,
//         borderRadius: 8,
//         paddingHorizontal: 12,
//         backgroundColor: '#fff',
//     },
//     searchResultsContainer: {
//         position: 'absolute',
//         top: 130,
//         left: 0,
//         right: 0,
//         backgroundColor: '#fff',
//         borderRadius: 8,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 5,
//         maxHeight: 200,
//         zIndex: 999,
//     },
//     searchResultItem: {
//         paddingVertical: 10,
//         paddingHorizontal: 12,
//     },
//     searchResultText: {
//         fontSize: 16,
//         color: '#333',
//     },
//     header: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         color: '#333',
//         marginBottom: 16,
//     },
// });

// export default InteractiveSearch;

import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import debounce from 'lodash.debounce';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../app/_layout';
import { useRoute, RouteProp } from '@react-navigation/native';
import {getSearches} from '../api/ApiService'
import AsyncStorage from '@react-native-async-storage/async-storage';

type NavigationType = NativeStackNavigationProp<RootStackParamList, 'InteractiveSearch'>;

const InteractiveSearch: React.FC = () => {
    // const route = useRoute<RouteProp<RootStackParamList, 'InteractiveSearch'>>();
    const SEARCH_HISTORY_KEY = 'search_history';
    const navigation = useNavigation<NavigationType>();
    const [searchText, setSearchText] = useState('');
    const [searchResults, setSearchResults] = useState<string[]>([]);

    // const getSearches = async (search: string) => {
    //     return ["result 1", "result 2", "result 3"];
    // };
    const handleResultPress = async (search: string) => {
        await saveSearchToHistory(search);
        navigation.navigate('HotelListScreen', { query: search });
    };

const saveSearchToHistory = async (search: string) => {
    try {
        const existing = await AsyncStorage.getItem(SEARCH_HISTORY_KEY);
        const history: string[] = existing ? JSON.parse(existing) : [];
        const updated = [search, ...history.filter(item => item !== search)].slice(0, 10); // שמירה של עד 10 אחרונים
        await AsyncStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
        console.error('Error saving search history:', error);
    }
};
    const debouncedSearch = useMemo(() =>
        debounce(async (text: string) => {
            if (text.trim() === '') {
                setSearchResults([]);
                return;
            }
            const results = await getSearches(text);
            setSearchResults(results);
        }, 400), []
    );

    useEffect(() => {
        debouncedSearch(searchText);
        return () => {
            debouncedSearch.cancel();
        };
    }, [searchText]);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>InteractiveSearches</Text>
            <TextInput
                style={styles.input}
                placeholder="search..."
                value={searchText}
                onChangeText={setSearchText}
            />
            {searchResults.length > 0 && (
                <View style={styles.searchResultsContainer}>
                    {searchResults.map((search, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.searchResultItem}
                            onPress={() => handleResultPress(search)}
                        >
                            <Text style={styles.searchResultText}>{search}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        position: 'relative',
    },
    input: {
        marginTop: 16,
        height: 48,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: '#fff',
    },
    searchResultsContainer: {
        position: 'absolute',
        top: 130,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        maxHeight: 200,
        zIndex: 999,
    },
    searchResultItem: {
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    searchResultText: {
        fontSize: 16,
        color: '#333',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 16,
    },
});

export default InteractiveSearch;
