import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RoleSelection() {
  const router = useRouter();

  const handleRoleSelect = (role: 'admin' | 'student') => {
    if (role === 'admin') {
      router.push('/admin');
    } else {
      router.push('/student');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Select Your Role</Text>
          <Text style={styles.subtitle}>
            Choose how you want to access the portal
          </Text>
        </View>

        {/* Role Cards */}
        <View style={styles.cardsContainer}>
          {/* Admin Card */}
          <TouchableOpacity
            style={[styles.card, styles.adminCard]}
            onPress={() => handleRoleSelect('admin')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="shield-checkmark" size={48} color="#FFFFFF" />
            </View>
            <Text style={styles.cardTitle}>Admin</Text>
            <Text style={styles.cardDescription}>
              Manage trainers, assignments, attendance, and timetables
            </Text>
            <View style={styles.cardArrow}>
              <Ionicons name="arrow-forward-circle" size={32} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          {/* Student Card */}
          <TouchableOpacity
            style={[styles.card, styles.studentCard]}
            onPress={() => handleRoleSelect('student')}
            activeOpacity={0.8}
          >
            <View style={styles.cardIconContainer}>
              <Ionicons name="school" size={48} color="#FFFFFF" />
            </View>
            <Text style={styles.cardTitle}>Student</Text>
            <Text style={styles.cardDescription}>
              Access bus, hostel, and KRMU campus services
            </Text>
            <View style={styles.cardArrow}>
              <Ionicons name="arrow-forward-circle" size={32} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#4F46E5" />
          <Text style={styles.backButtonText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  cardsContainer: {
    gap: 20,
    marginBottom: 32,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    minHeight: 180,
    position: 'relative',
    overflow: 'hidden',
  },
  adminCard: {
    backgroundColor: '#7C3AED',
  },
  studentCard: {
    backgroundColor: '#4F46E5',
  },
  cardIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    maxWidth: '80%',
  },
  cardArrow: {
    position: 'absolute',
    right: 24,
    bottom: 24,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#4F46E5',
    fontSize: 16,
    fontWeight: '500',
  },
});
