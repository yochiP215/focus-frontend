/**
 * A component that displays a list of a hotel's amenities and facilities.
 * It organizes facilities by category (e.g., "Room Services", "Internet & Tech")
 * and presents them in a two-column grid for readability.
 * This component supports multiple languages via the i18next library.
 *
 * @param {FacilityCategory[]} facilities - An array of facility categories.
 * Each category object contains a name, icon, and a list of its items.
 * @returns A component rendering the list of facilities, or null if the `facilities` array is empty.
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FacilityCategory } from '@/types/Hotel';
import { useTranslation } from 'react-i18next'; // Hook for handling translations

interface HotelFacilitiesListProps {
    facilities: FacilityCategory[];
}

const HotelFacilitiesList: React.FC<HotelFacilitiesListProps> = ({ facilities }) => {
    // Load the 't' function from the i18next library for translations.
    const { t } = useTranslation();

    // If no facilities are provided or the list is empty, render nothing.
    if (!facilities || facilities.length === 0) {
        return null;
    }

    return (
        <View style={styles.container}>
            {/* Main title, translated to the current app language. */}
            <Text style={styles.mainTitle}>{t('What this place offers')}</Text>

            <View style={styles.gridContainer}>
                {/* Loop through each facility category. */}
                {facilities.map(category => (
                    <View key={category.category} style={styles.categoryBlock}>
                        
                        {/* Category header, containing an icon and the translated category name. */}
                        <View style={styles.categoryHeader}>
                            <Ionicons name={category.icon as any} size={22} color="#101828" />
                            <Text style={styles.categoryTitle}>{t(category.category)}</Text>
                        </View>
                        
                        {/* Inner loop: iterate over each item within the category. */}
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

// Styles for the component.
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
    // The grid container, enabling a two-column layout.
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    // Each category block takes up ~48% of the width, creating two columns.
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
        flexShrink: 1, // Allows the title to wrap if it's too long.
    },
    // A single facility item row.
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 12,
    },
    itemText: {
        fontSize: 15,
        color: '#475467',
        flexShrink: 1, // Allows the item text to wrap if it's too long.
    },
});

export default HotelFacilitiesList;