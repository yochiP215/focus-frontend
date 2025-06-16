import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, I18nManager } from 'react-native';
import { useTranslation } from 'react-i18next';

interface FilterBarProps {
  filter: string;
  setFilter: (filter: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ setFilter, filter }) => {
  const { t, i18n } = useTranslation();

  const filters = [
    { label: t('filter.bestReviews'), value: 'bestReviews' },
    { label: t('filter.popular'), value: 'popular' },
    { label: t('filter.nearby'), value: 'nearby' },
  ];

  const isRTL = i18n.language === 'he';

  return (
    <View style={styles.container}>
      <View style={[styles.filterContainer, isRTL ? styles.rtl : styles.ltr]}>
        {filters.map(({ label, value }) => (
          <TouchableOpacity key={value} onPress={() => setFilter(value)}>
            <Text
              style={[
                styles.allButtonText,
                filter === value && styles.activeButtonText,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingLeft: 5,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  rtl: {
    justifyContent: 'flex-end',
  },
  ltr: {
    justifyContent: 'flex-start',
  },
  allButtonText: {
    fontSize: 16,
    color: 'gray',
  },
  activeButtonText: {
    color: 'blue',
    fontWeight: 'bold',
  },
});

export default FilterBar;
