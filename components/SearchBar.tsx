

import React from 'react';
import { TextInput, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  search: string;
  setSearch: (value: string) => void;
  
}


const SearchBar: React.FC<Props> = ({ search, setSearch }) => {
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
        <TouchableOpacity style={styles.iconButton} >
          <Ionicons name="search" size={20} color="#555" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '55%',
    paddingHorizontal: 0,
    marginTop: 10,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderTopWidth: 2, 
    borderBottomWidth: 2, 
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
});

export default SearchBar;
