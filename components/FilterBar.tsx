import React, { useState } from 'react';
import { View, StyleSheet, I18nManager } from 'react-native';
import { Menu, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

interface FilterBarProps {
  filter: string;
  setFilter: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ setFilter, filter }) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'he';

  const filters = [
    { label: t('filter.bestReviews'), value: 'bestReviews' },
    { label: t('filter.popular'), value: 'popular' },
    { label: t('filter.nearby'), value: 'nearby' },
  ];

  const [visible, setVisible] = useState(false);
  const openMenu = () => setVisible(true);
  const closeMenu = () => setVisible(false);

  const handleSelect = (value: string) => {
    setFilter(value);
    closeMenu();
  };

  const currentLabel = filters.find(f => f.value === filter)?.label || t('filter.sortBy');

  return (
    <View style={[styles.container, isRTL ? styles.rtl : styles.ltr]}>
         <Text style={styles.selected}>{currentLabel}</Text>
      <Menu
        visible={visible}
        onDismiss={closeMenu}
        anchor={
          <TouchableOpacity onPress={openMenu} style={styles.iconButton}>
            <Ionicons name="filter-outline" size={24} color="#007AFF" />
          </TouchableOpacity>
        }
      >
        {filters.map(({ label, value }) => (
          <Menu.Item
            key={value}
            onPress={() => handleSelect(value)}
            title={label}
            titleStyle={filter === value ? styles.active : undefined}
          />
        ))}
      </Menu>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    
    paddingTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rtl: {
    flexDirection: 'row-reverse',
  },
  ltr: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 16,
    color: '#000',
  },
  selected: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  iconButton: {
    padding: 8,
  },
  active: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default FilterBar;
