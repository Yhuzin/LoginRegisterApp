import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const UserInfoScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.navigate('Login')}
        >
          <Ionicons name="arrow-back-outline" size={28} color="#fff" />
        </TouchableOpacity>

        <Image
          source={require('./assets/shanchai.jpg')} // make sure this path is correct
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>Shanchai Galgo</Text>
        <Text style={styles.profileSubtitle}>Programmer & UI Designer</Text>
      </View>

      {/* User Info Card */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Author / Submitted By</Text>
          <Text style={styles.value}>Shanchai Galgo</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Submitted To</Text>
          <Text style={styles.value}>Jay Ian Camelotes</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Bio</Text>
          <Text style={styles.value}>Programmer and UI Designer</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Address</Text>
          <Text style={styles.value}>Pilar, Bohol</Text>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>App Created 11-22-25</Text>
      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f7fa',
    padding: 20,
    alignItems: 'center',
  },

  /* Header */
  header: {
    width: '100%',
    backgroundColor: '#4DA3FF',
    borderRadius: 20,
    paddingVertical: 35,
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 6,
    position: 'relative',
  },

  backButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    padding: 5,
  },

  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: '#fff',
    marginBottom: 12,
  },

  profileName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#fff',
  },

  profileSubtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#dceefc',
    marginTop: 4,
  },

  /* Info Card */
  infoCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 25,
  },

  infoRow: {
    marginBottom: 15,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7a7a7a',
    marginBottom: 4,
    letterSpacing: 0.3,
  },

  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E1E1E',
  },

  /* Footer */
  footer: {
    marginTop: 10,
    alignItems: 'center',
  },

  footerText: {
    fontSize: 13,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default UserInfoScreen;