import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Policy } from '@/types/Hotel';

interface HotelPoliciesProps {
  policies: Policy[];
}

const HotelPolicies: React.FC<HotelPoliciesProps> = ({ policies }) => {
  if (!policies || policies.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Hotel Policies</Text>
      <View style={styles.policiesListContainer}>
        {policies.map((policy, index) => (
          <View 
            key={index} 
            style={[styles.policyItem, index < policies.length - 1 && styles.borderBottom]}
          >
            <Ionicons name={policy.icon} size={22} color="#475467" style={styles.icon} />
            <View style={styles.textContainer}>
              <Text style={styles.policyTitle}>{policy.title}</Text>
              <Text style={styles.policyDescription}>{policy.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingLeft:0,
    marginTop: 32,
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D2939',
    marginBottom: 16,
    paddingLeft:25

  },
  policiesListContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  policyItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  icon: {
    marginRight: 16,
    marginTop: 2,
  },
  textContainer: {
    flex: 1,
  },
  policyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#101828',
    marginBottom: 4,
  },
  policyDescription: {
    fontSize: 14,
    color: '#667085',
    lineHeight: 21,
  },
});

export default HotelPolicies;