import React, { useEffect, useState } from 'react';
import { TextInput, View, StyleSheet, TouchableOpacity, Text, FlatList, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTranslation } from 'react-i18next';
import {Hotel} from '../types/Hotel'

interface Props {
  search: string;
  setSearch: (value: string) => void;
  onSearch: () => void;
  showHistory: boolean;
  setShowHistory: (value: boolean) => void;
  searchResults: Hotel[];
}
const SearchBar: React.FC<Props> = ({ search, setSearch, onSearch, showHistory, setShowHistory, searchResults }) => {
  const { t,i18n } = useTranslation();
  const isRTL = i18n.language === 'he';
  const [searchHistory, setSearchHistory] = useState<Hotel[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const insertDemoHistory = async () => {
    const demoData = [
      {name:'Sofia  Bulgaria'},
      {name:'Sharm El  Sheikh South Sinai, Egypt'},
      {name:'Seville  Andalucía, Spain'},
      {name:'Singapore  Singapore'},
    ];
    await AsyncStorage.setItem('hotelSearchHistory', JSON.stringify(demoData));
  };

  useEffect(() => {
    loadSearchHistory();
  }, []);
  const saveSearchToHistory = async () => {
    try {
      const existing = await AsyncStorage.getItem("hotelSearchHistory");
      const history: string[] = existing ? JSON.parse(existing) : [];
      const updated = [search, ...history.filter(item => item !== search)].slice(0, 10);
      await AsyncStorage.setItem("hotelSearchHistory", JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving search history:', error);
    }
  };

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
  const handleFocus = () => {
    if (search === '') {
      setShowHistory(true);
    }

  };
  const renderHistoryItem = ({ item }: { item: Hotel }) => (
    <TouchableOpacity
      onPress={() => {
        setSearch(item.name);   // מעדכן את השדה
        setShowHistory(false); // סוגר את ההצעות
        setShowSearchResults(false);
      }}
    >
      <View style={styles.historyItem}>
        <Ionicons name="location-outline" size={20} color="#000" style={{ marginRight: 10 }} />
        <View>
          <Text style={styles.historyTitle}>{item.name}</Text>
          {/* <Text style={styles.historySubtitle}>{item.location}</Text> */}
        </View>
      </View>
    </TouchableOpacity>
  );
  const handelPress = () => {
    setShowHistory(false);
    setShowSearchResults(false); // תציג את התוצאות מהשרת
    saveSearchToHistory();
    onSearch();
  };


  return (

    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={() => { }}>
        <View style={styles.inputWrapper}>
          <TextInput
         style={[
          styles.input,
          { textAlign: isRTL ? 'right' : 'left' }  // כיוון הטקסט בהתאם לשפה
        ]}
            placeholder={t("search.placeholder")}
            placeholderTextColor="#A0A0A0"
            value={search}
            onChangeText={(text) => {
              setSearch(text);
              if (text !== '') {
                setShowHistory(false);
                setShowSearchResults(true); // סגור את ההיסטוריה ברגע שמקלידים
              }
            }}
            onFocus={() => { handleFocus() }}
          />

          <TouchableOpacity style={styles.iconButton} onPress={handelPress} >
            <Ionicons name="search" size={20} color="#555" />
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>

      {
        showHistory && (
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
        )
      }
      {
        showSearchResults && (
          <FlatList
            data={searchResults}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderHistoryItem}
          />
        )
      }
    </View >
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



