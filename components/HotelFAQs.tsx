import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FAQ } from '@/types/Hotel';

if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HotelFAQs = ({ faqs }: { faqs: FAQ[] }) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    if (!faqs || faqs.length === 0) {
        return null;
    }

    const handleToggle = (index: number) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>Frequently Asked Questions</Text>
            {faqs.map((faq, index) => {
                const isOpen = activeIndex === index;
                return (
                    <View key={index} style={styles.faqItemContainer}>
                        <TouchableOpacity
                            style={styles.questionContainer}
                            onPress={() => handleToggle(index)}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.questionText}>{faq.question}</Text>
                            <Ionicons
                                name={isOpen ? 'chevron-up' : 'chevron-down'}
                                size={22}
                                color="#007AFF"
                            />
                        </TouchableOpacity>

                        {isOpen && (
                            <View style={styles.answerContainer}>
                                <Text style={styles.answerText}>{faq.answer}</Text>
                            </View>
                        )}
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingTop: 30,
        paddingHorizontal: 16,
        paddingLeft:6,
        marginTop: 32,
        marginBottom: 24,
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 20,
        paddingLeft:12,
        textAlign: 'left',
    },
    faqItemContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#1D2939',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 5,
        overflow: 'hidden', 
    },
    questionContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 16,
    },
    questionText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#344054',
        marginRight: 12,
        lineHeight: 24,
        textAlign: 'left',
    },
    answerContainer: {
        paddingHorizontal: 16,
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: '#F2F4F7',
    },
    answerText: {
        paddingTop: 12,
        fontSize: 15,
        color: '#667085',
        lineHeight: 22,
        textAlign: 'left',
    },
});

export default HotelFAQs;