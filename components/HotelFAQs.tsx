/**
 * A component that displays a list of Frequently Asked Questions (FAQs) in an accordion format.
 * Users see a list of questions, and tapping a question expands it to reveal the answer.
 * Tapping the same question again collapses it. Only one answer can be open at a time.
 * The transition between expanded and collapsed states is smoothly animated.
 *
 * @param {qa[]} faqs - An array of objects, where each object represents a question-answer pair.
 * @returns A component rendering the FAQ accordion, or null if the `faqs` array is empty.
 */
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, LayoutAnimation, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { qa } from '@/types/Hotel'; // Import the QA data type

// This line is necessary to enable LayoutAnimation on Android.
if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HotelFAQs = ({ faqs }: { faqs: qa[] }) => {
    // State to keep track of the currently open question's index.
    // The value is a number (the index) or null if all questions are closed.
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    // If there are no FAQs, render nothing.
    if (!faqs || faqs.length === 0) {
        return null;
    }

    // Handles the toggle action when a question is pressed.
    const handleToggle = (index: number) => {
        // Trigger an automatic animation for any layout changes.
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        
        // Accordion logic:
        // If the clicked question is already open -> close it (set to null).
        // If a different question is clicked -> open it (set its index).
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.mainTitle}>Frequently Asked Questions</Text>
            
            {/* Loop through each FAQ pair and create a component for it */}
            {faqs.map((faq, index) => {
                // A boolean indicating if the current item in the loop is the open one.
                const isOpen = activeIndex === index;
                
                return (
                    <View key={index} style={styles.faqItemContainer}>
                        {/* The question is always visible and acts as the toggle button */}
                        <TouchableOpacity
                            style={styles.questionContainer}
                            onPress={() => handleToggle(index)}
                            activeOpacity={0.9}
                        >
                            <Text style={styles.questionText}>{faq.question}</Text>
                            <Ionicons
                                // The icon changes based on the state (up for open, down for closed)
                                name={isOpen ? 'chevron-up' : 'chevron-down'}
                                size={22}
                                color="#007AFF"
                            />
                        </TouchableOpacity>

                        {/* The answer is only rendered if the current item is open (isOpen === true) */}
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

// Styles for the component.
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
        overflow: 'hidden', // Essential for border-radius to work with shadow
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