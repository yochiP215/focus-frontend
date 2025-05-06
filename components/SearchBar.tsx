import React, { useEffect, useState } from 'react';
import { TextInput, View, StyleSheet, TouchableOpacity, Text, FlatList, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';


interface Props {
    search: string;
    setSearch: (value: string) => void;
    onSearch: () => void;
    showHistory: boolean;
    setShowHistory: (value: boolean) => void;
  }
  const SearchBar: React.FC<Props> = ({ search, setSearch ,onSearch,showHistory,setShowHistory}) => {
  const [searchHistory, setSearchHistory] = useState<{ name: string; location: string }[]>([]); 
    const insertDemoHistory = async () => {
      const demoData = [
        { name: 'Sofia', location: 'Bulgaria' },
        { name: 'Sharm El Sheikh', location: 'South Sinai, Egypt' },
        { name: 'Seville', location: 'Andalucía, Spain' },
        { name: 'Singapore', location: 'Singapore' },

      ];
      await AsyncStorage.setItem('hotelSearchHistory', JSON.stringify(demoData));
    };
 
    useEffect(() => {
      loadSearchHistory();
    }, []);

  const loadSearchHistory = async () => {
    insertDemoHistory();
    try {
      const data = await AsyncStorage.getItem('hotelSearchHistory');
      if (data) {
        setSearchHistory(JSON.parse(data));
      } else {
        setSearchHistory([]);
      }
    } catch (error) {
      console.error('Failed to load history', error);
    }
  };
  const renderHistoryItem = ({ item }: { item: { name: string; location: string } }) => (
    <TouchableOpacity
    onPress={() => {
      setSearch(item.name);   // מעדכן את השדה
      setShowHistory(false); // סוגר את ההצעות
    }}
  >
    <View style={styles.historyItem}>
      <Ionicons name="location-outline" size={20} color="#000" style={{ marginRight: 10 }} />
      <View>
        <Text style={styles.historyTitle}>{item.name}</Text>
        <Text style={styles.historySubtitle}>{item.location}</Text>
      </View>
    </View>
  </TouchableOpacity>
  );

  return (
    
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Type a hotel or a city"
          placeholderTextColor="#A0A0A0"
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity style={styles.iconButton} onPress={onSearch }>
          <Ionicons name="search" size={20} color="#555" />
        </TouchableOpacity>
      </View>

      {showHistory && (
        
          <View style={styles.historyContainer}>
            {searchHistory.length === 0 ? (
              <Text style={styles.noHistoryText}>No recent searches</Text>
            ) : (
              <FlatList
                data={searchHistory}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderHistoryItem}
              />
            )}
          </View>
          
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'gray',
    borderRadius: 6,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#333',
    outlineColor: 'transparent',
  },
  iconButton: {
    marginLeft: 10,
  },
  historyContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    zIndex: 1000,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 15,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  noHistoryText: {
    fontSize: 16,
    color: '#888',
    fontStyle: 'italic',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  historySubtitle: {
    fontSize: 14,
    color: '#666',
  },
});

export default SearchBar;



