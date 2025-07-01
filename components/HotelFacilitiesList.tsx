import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FacilityCategory } from '@/types/Hotel';
import { useTranslation } from 'react-i18next';

interface HotelFacilitiesListProps {
    facilities: FacilityCategory[];
}

const HotelFacilitiesList: React.FC<HotelFacilitiesListProps> = ({ facilities }) => {
    const { t } = useTranslation();

    if (!facilities || facilities.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>{t('What this place offers')}</Text>

            <View style={styles.gridContainer}>
                {facilities.map(category => (
                    <View key={category.category} style={styles.categoryBlock}>
                        <View style={styles.categoryHeader}>
                            <Ionicons name={category.icon as any} size={22} color="#101828" />
                            <Text style={styles.categoryTitle}>{t(category.category)}</Text>
                        </View>
                        {category.items.map(item => (
                            <View key={item} style={styles.itemRow}>
                                <Ionicons name="checkmark" size={18} color="#475467" />
                                <Text style={styles.itemText}>{t(item)}</Text>
                            </View>
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: 32,
        marginBottom: 16,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1D2939',
        marginBottom: 24,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryBlock: {
        width: '48%',
        marginBottom: 28,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 10,
    },
    categoryTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#101828',
        flexShrink: 1,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
    },
    itemText: {
        fontSize: 15,
        color: '#475467',
        flexShrink: 1,
    },
});

export default HotelFacilitiesList;