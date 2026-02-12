import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock data for bus information
const busData = {
  studentName: 'Rahul Sharma',
  enrollmentNo: 'KRMU2024001',
  route: 'Route 5 - Delhi → Gurugram → Sohna',
  busNo: 'HR-26-AB-1234',
  busPass: {
    passNo: 'BP-2024-00523',
    validFrom: '01 Feb 2026',
    validTo: '31 July 2026',
    status: 'Active',
  },
  transportFees: {
    totalAmount: 25000,
    paidAmount: 25000,
    dueAmount: 0,
    lastPaymentDate: '15 Jan 2026',
    nextDueDate: 'N/A',
  },
  driverDetails: {
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
  },
  timing: {
    pickup: '7:30 AM',
    dropoff: '5:30 PM',
  },
  stops: [
    { name: 'Nehru Place', time: '7:30 AM' },
    { name: 'Saket Metro', time: '7:45 AM' },
    { name: 'Gurugram Sec-14', time: '8:15 AM' },
    { name: 'Sohna Road', time: '8:35 AM' },
    { name: 'KRMU Campus', time: '9:00 AM' },
  ],
};

export default function BusDetails() {
  const router = useRouter();
  const [showPassDetails, setShowPassDetails] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Bus Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Student Info Card */}
        <View style={styles.studentCard}>
          <View style={styles.studentAvatar}>
            <Ionicons name="person" size={40} color="#F59E0B" />
          </View>
          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{busData.studentName}</Text>
            <Text style={styles.enrollmentNo}>{busData.enrollmentNo}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: '#D1FAE5' }]}>
            <Text style={[styles.statusText, { color: '#059669' }]}>Active</Text>
          </View>
        </View>

        {/* Route Info */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="map-outline" size={24} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Route Information</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Route</Text>
            <Text style={styles.infoValue}>{busData.route}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Bus Number</Text>
            <Text style={styles.infoValueBold}>{busData.busNo}</Text>
          </View>
        </View>

        {/* Bus Pass Card */}
        <TouchableOpacity
          style={styles.passCard}
          onPress={() => setShowPassDetails(!showPassDetails)}
          activeOpacity={0.9}
        >
          <View style={styles.passHeader}>
            <View style={styles.passIconContainer}>
              <Ionicons name="card" size={32} color="#FFFFFF" />
            </View>
            <View style={styles.passInfo}>
              <Text style={styles.passTitle}>Bus Pass</Text>
              <Text style={styles.passNumber}>{busData.busPass.passNo}</Text>
            </View>
            <View style={[styles.passStatus, { backgroundColor: '#10B981' }]}>
              <Text style={styles.passStatusText}>{busData.busPass.status}</Text>
            </View>
          </View>
          
          {showPassDetails && (
            <View style={styles.passDetails}>
              <View style={styles.passDetailRow}>
                <Text style={styles.passDetailLabel}>Valid From</Text>
                <Text style={styles.passDetailValue}>{busData.busPass.validFrom}</Text>
              </View>
              <View style={styles.passDetailRow}>
                <Text style={styles.passDetailLabel}>Valid To</Text>
                <Text style={styles.passDetailValue}>{busData.busPass.validTo}</Text>
              </View>
            </View>
          )}
          
          <View style={styles.passFooter}>
            <Ionicons 
              name={showPassDetails ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="rgba(255,255,255,0.8)" 
            />
          </View>
        </TouchableOpacity>

        {/* Transport Fees */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="wallet-outline" size={24} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Transport Fees</Text>
          </View>
          
          <View style={styles.feesSummary}>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Total Amount</Text>
              <Text style={styles.feeAmount}>₹{busData.transportFees.totalAmount.toLocaleString()}</Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Paid Amount</Text>
              <Text style={[styles.feeAmount, { color: '#10B981' }]}>
                ₹{busData.transportFees.paidAmount.toLocaleString()}
              </Text>
            </View>
            <View style={styles.feeItem}>
              <Text style={styles.feeLabel}>Due Amount</Text>
              <Text style={[styles.feeAmount, { color: busData.transportFees.dueAmount > 0 ? '#EF4444' : '#10B981' }]}>
                ₹{busData.transportFees.dueAmount.toLocaleString()}
              </Text>
            </View>
          </View>

          <View style={styles.feeDates}>
            <View style={styles.feeDateItem}>
              <Ionicons name="checkmark-circle" size={16} color="#10B981" />
              <Text style={styles.feeDateText}>Last Payment: {busData.transportFees.lastPaymentDate}</Text>
            </View>
          </View>
        </View>

        {/* Timing & Driver Info */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="time-outline" size={24} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Timing & Driver</Text>
          </View>
          
          <View style={styles.timingRow}>
            <View style={styles.timingItem}>
              <Text style={styles.timingLabel}>Pickup</Text>
              <Text style={styles.timingValue}>{busData.timing.pickup}</Text>
            </View>
            <View style={styles.timingDivider} />
            <View style={styles.timingItem}>
              <Text style={styles.timingLabel}>Drop-off</Text>
              <Text style={styles.timingValue}>{busData.timing.dropoff}</Text>
            </View>
          </View>

          <View style={styles.driverInfo}>
            <View style={styles.driverAvatar}>
              <Ionicons name="person-circle" size={40} color="#6B7280" />
            </View>
            <View style={styles.driverDetails}>
              <Text style={styles.driverName}>{busData.driverDetails.name}</Text>
              <Text style={styles.driverRole}>Driver</Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Ionicons name="call" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Route Stops */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Ionicons name="location-outline" size={24} color="#F59E0B" />
            <Text style={styles.sectionTitle}>Route Stops</Text>
          </View>
          
          <View style={styles.stopsContainer}>
            {busData.stops.map((stop, index) => (
              <View key={index} style={styles.stopItem}>
                <View style={styles.stopTimeline}>
                  <View style={[
                    styles.stopDot,
                    index === 0 && { backgroundColor: '#10B981' },
                    index === busData.stops.length - 1 && { backgroundColor: '#EF4444' },
                  ]} />
                  {index < busData.stops.length - 1 && <View style={styles.stopLine} />}
                </View>
                <View style={styles.stopInfo}>
                  <Text style={styles.stopName}>{stop.name}</Text>
                  <Text style={styles.stopTime}>{stop.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  studentAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  studentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  enrollmentNo: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoValue: {
    fontSize: 14,
    color: '#1F2937',
    flex: 1,
    textAlign: 'right',
    marginLeft: 16,
  },
  infoValueBold: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  passCard: {
    backgroundColor: '#F59E0B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  passHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  passIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  passInfo: {
    flex: 1,
    marginLeft: 16,
  },
  passTitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  passNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 2,
  },
  passStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  passStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  passDetails: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  passDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  passDetailLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  passDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  passFooter: {
    alignItems: 'center',
    marginTop: 12,
  },
  feesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  feeItem: {
    alignItems: 'center',
  },
  feeLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  feeAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  feeDates: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  feeDateItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feeDateText: {
    fontSize: 13,
    color: '#6B7280',
  },
  timingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  timingItem: {
    flex: 1,
    alignItems: 'center',
  },
  timingLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  timingValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  timingDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E7EB',
  },
  driverInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  driverAvatar: {
    marginRight: 12,
  },
  driverDetails: {
    flex: 1,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  driverRole: {
    fontSize: 13,
    color: '#6B7280',
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopsContainer: {
    marginTop: 8,
  },
  stopItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stopTimeline: {
    alignItems: 'center',
    width: 24,
  },
  stopDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#F59E0B',
  },
  stopLine: {
    width: 2,
    height: 36,
    backgroundColor: '#E5E7EB',
    marginTop: 4,
  },
  stopInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 24,
    marginLeft: 12,
  },
  stopName: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  stopTime: {
    fontSize: 14,
    color: '#6B7280',
  },
});
