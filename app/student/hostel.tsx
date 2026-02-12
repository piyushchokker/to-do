import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock data for hostel information
const hostelData = {
  studentName: 'Rahul Sharma',
  enrollmentNo: 'KRMU2024001',
  hostelBlock: 'Block A - Boys Hostel',
  roomNo: 'A-204',
  floorNo: '2nd Floor',
  roomType: 'Double Sharing',
  roommates: ['Amit Kumar'],
  hostelPass: {
    passNo: 'HP-2024-00523',
    validFrom: '01 Feb 2026',
    validTo: '31 July 2026',
    status: 'Active',
  },
  hostelFees: {
    totalAmount: 60000,
    paidAmount: 60000,
    dueAmount: 0,
    lastPaymentDate: '15 Jan 2026',
    breakdown: [
      { item: 'Room Charges', amount: 40000 },
      { item: 'Mess Charges', amount: 15000 },
      { item: 'Electricity', amount: 3000 },
      { item: 'Maintenance', amount: 2000 },
    ],
  },
  messDetails: {
    messType: 'Vegetarian',
    messTimings: {
      breakfast: '7:30 AM - 9:00 AM',
      lunch: '12:30 PM - 2:00 PM',
      snacks: '5:00 PM - 6:00 PM',
      dinner: '7:30 PM - 9:00 PM',
    },
    messRating: 4,
  },
  wardenDetails: {
    name: 'Dr. Suresh Verma',
    phone: '+91 98765 12345',
    email: 'warden.blocka@krmu.edu.in',
  },
  amenities: [
    { name: 'WiFi', icon: 'wifi' },
    { name: 'Laundry', icon: 'shirt' },
    { name: 'Gym', icon: 'fitness' },
    { name: 'Library', icon: 'library' },
    { name: 'Medical', icon: 'medical' },
    { name: 'Parking', icon: 'car' },
  ],
};

export default function HostelDetails() {
  const router = useRouter();
  const [showPassDetails, setShowPassDetails] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'mess' | 'fees'>('overview');

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Ionicons
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={16}
        color={index < rating ? '#F59E0B' : '#D1D5DB'}
      />
    ));
  };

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
        <Text style={styles.headerTitle}>Hostel Details</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {(['overview', 'mess', 'fees'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Student Info Card */}
        <View style={styles.studentCard}>
          <View style={styles.studentAvatar}>
            <Ionicons name="person" size={40} color="#10B981" />
          </View>
          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{hostelData.studentName}</Text>
            <Text style={styles.enrollmentNo}>{hostelData.enrollmentNo}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: '#D1FAE5' }]}>
            <Text style={[styles.statusText, { color: '#059669' }]}>Resident</Text>
          </View>
        </View>

        {activeTab === 'overview' && (
          <>
            {/* Room Info */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="bed-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Room Information</Text>
              </View>
              <View style={styles.roomGrid}>
                <View style={styles.roomGridItem}>
                  <Text style={styles.roomGridLabel}>Room No</Text>
                  <Text style={styles.roomGridValue}>{hostelData.roomNo}</Text>
                </View>
                <View style={styles.roomGridItem}>
                  <Text style={styles.roomGridLabel}>Floor</Text>
                  <Text style={styles.roomGridValue}>{hostelData.floorNo}</Text>
                </View>
                <View style={styles.roomGridItem}>
                  <Text style={styles.roomGridLabel}>Block</Text>
                  <Text style={styles.roomGridValue}>Block A</Text>
                </View>
                <View style={styles.roomGridItem}>
                  <Text style={styles.roomGridLabel}>Type</Text>
                  <Text style={styles.roomGridValue}>{hostelData.roomType}</Text>
                </View>
              </View>
              
              <View style={styles.roommateSection}>
                <Text style={styles.roommateLabel}>Roommate</Text>
                <View style={styles.roommateInfo}>
                  <Ionicons name="person-circle" size={32} color="#6B7280" />
                  <Text style={styles.roommateName}>{hostelData.roommates[0]}</Text>
                </View>
              </View>
            </View>

            {/* Hostel Pass Card */}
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
                  <Text style={styles.passTitle}>Hostel Pass</Text>
                  <Text style={styles.passNumber}>{hostelData.hostelPass.passNo}</Text>
                </View>
                <View style={[styles.passStatus, { backgroundColor: '#10B981' }]}>
                  <Text style={styles.passStatusText}>{hostelData.hostelPass.status}</Text>
                </View>
              </View>
              
              {showPassDetails && (
                <View style={styles.passDetails}>
                  <View style={styles.passDetailRow}>
                    <Text style={styles.passDetailLabel}>Valid From</Text>
                    <Text style={styles.passDetailValue}>{hostelData.hostelPass.validFrom}</Text>
                  </View>
                  <View style={styles.passDetailRow}>
                    <Text style={styles.passDetailLabel}>Valid To</Text>
                    <Text style={styles.passDetailValue}>{hostelData.hostelPass.validTo}</Text>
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

            {/* Warden Info */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="person-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Warden Details</Text>
              </View>
              <View style={styles.wardenInfo}>
                <View style={styles.wardenAvatar}>
                  <Ionicons name="person-circle" size={50} color="#6B7280" />
                </View>
                <View style={styles.wardenDetails}>
                  <Text style={styles.wardenName}>{hostelData.wardenDetails.name}</Text>
                  <Text style={styles.wardenRole}>Block Warden</Text>
                </View>
                <View style={styles.wardenActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="call" size={20} color="#10B981" />
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons name="mail" size={20} color="#10B981" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Amenities */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="grid-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Amenities</Text>
              </View>
              <View style={styles.amenitiesGrid}>
                {hostelData.amenities.map((amenity, index) => (
                  <View key={index} style={styles.amenityItem}>
                    <View style={styles.amenityIcon}>
                      <Ionicons name={amenity.icon as any} size={24} color="#10B981" />
                    </View>
                    <Text style={styles.amenityName}>{amenity.name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}

        {activeTab === 'mess' && (
          <>
            {/* Mess Details */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="restaurant-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Mess Information</Text>
              </View>
              <View style={styles.messTypeRow}>
                <Text style={styles.messTypeLabel}>Meal Type</Text>
                <View style={styles.messTypeBadge}>
                  <Ionicons name="leaf" size={14} color="#10B981" />
                  <Text style={styles.messTypeText}>{hostelData.messDetails.messType}</Text>
                </View>
              </View>
              <View style={styles.ratingRow}>
                <Text style={styles.ratingLabel}>Mess Rating</Text>
                <View style={styles.starsContainer}>
                  {renderStars(hostelData.messDetails.messRating)}
                </View>
              </View>
            </View>

            {/* Mess Timings */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="time-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Mess Timings</Text>
              </View>
              {Object.entries(hostelData.messDetails.messTimings).map(([meal, timing]) => (
                <View key={meal} style={styles.timingRow}>
                  <View style={styles.mealIcon}>
                    <Ionicons 
                      name={
                        meal === 'breakfast' ? 'sunny-outline' :
                        meal === 'lunch' ? 'partly-sunny-outline' :
                        meal === 'snacks' ? 'cafe-outline' : 'moon-outline'
                      } 
                      size={20} 
                      color="#6B7280" 
                    />
                  </View>
                  <Text style={styles.mealName}>
                    {meal.charAt(0).toUpperCase() + meal.slice(1)}
                  </Text>
                  <Text style={styles.mealTiming}>{timing}</Text>
                </View>
              ))}
            </View>

            {/* Today's Menu (Mock) */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="list-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Today's Menu</Text>
              </View>
              <View style={styles.menuItem}>
                <Text style={styles.menuMeal}>Breakfast</Text>
                <Text style={styles.menuFood}>Aloo Paratha, Curd, Tea</Text>
              </View>
              <View style={styles.menuItem}>
                <Text style={styles.menuMeal}>Lunch</Text>
                <Text style={styles.menuFood}>Rice, Dal, Paneer, Roti, Salad</Text>
              </View>
              <View style={styles.menuItem}>
                <Text style={styles.menuMeal}>Snacks</Text>
                <Text style={styles.menuFood}>Samosa, Tea</Text>
              </View>
              <View style={styles.menuItem}>
                <Text style={styles.menuMeal}>Dinner</Text>
                <Text style={styles.menuFood}>Rice, Rajma, Roti, Sweet</Text>
              </View>
            </View>
          </>
        )}

        {activeTab === 'fees' && (
          <>
            {/* Fees Summary */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="wallet-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Hostel Fees</Text>
              </View>
              
              <View style={styles.feesSummary}>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Total Amount</Text>
                  <Text style={styles.feeAmount}>₹{hostelData.hostelFees.totalAmount.toLocaleString()}</Text>
                </View>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Paid Amount</Text>
                  <Text style={[styles.feeAmount, { color: '#10B981' }]}>
                    ₹{hostelData.hostelFees.paidAmount.toLocaleString()}
                  </Text>
                </View>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Due Amount</Text>
                  <Text style={[styles.feeAmount, { color: hostelData.hostelFees.dueAmount > 0 ? '#EF4444' : '#10B981' }]}>
                    ₹{hostelData.hostelFees.dueAmount.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>

            {/* Fee Breakdown */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="receipt-outline" size={24} color="#10B981" />
                <Text style={styles.sectionTitle}>Fee Breakdown</Text>
              </View>
              {hostelData.hostelFees.breakdown.map((item, index) => (
                <View key={index} style={styles.breakdownItem}>
                  <Text style={styles.breakdownLabel}>{item.item}</Text>
                  <Text style={styles.breakdownAmount}>₹{item.amount.toLocaleString()}</Text>
                </View>
              ))}
              <View style={styles.totalRow}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>₹{hostelData.hostelFees.totalAmount.toLocaleString()}</Text>
              </View>
            </View>

            {/* Payment Button */}
            <TouchableOpacity style={styles.payButton}>
              <Text style={styles.payButtonText}>Download Receipt</Text>
              <Ionicons name="download-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </>
        )}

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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  activeTab: {
    backgroundColor: '#10B981',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  activeTabText: {
    color: '#FFFFFF',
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
    backgroundColor: '#D1FAE5',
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
  roomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  roomGridItem: {
    width: '47%',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
  },
  roomGridLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  roomGridValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  roommateSection: {
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  roommateLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  roommateInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roommateName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  passCard: {
    backgroundColor: '#10B981',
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
  wardenInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wardenAvatar: {
    marginRight: 12,
  },
  wardenDetails: {
    flex: 1,
  },
  wardenName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  wardenRole: {
    fontSize: 13,
    color: '#6B7280',
  },
  wardenActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D1FAE5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amenityItem: {
    width: '30%',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  amenityIcon: {
    marginBottom: 8,
  },
  amenityName: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  messTypeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  messTypeLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  messTypeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  messTypeText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#10B981',
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ratingLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  starsContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  timingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  mealIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  mealName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  mealTiming: {
    fontSize: 13,
    color: '#6B7280',
  },
  menuItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuMeal: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '500',
    marginBottom: 4,
  },
  menuFood: {
    fontSize: 14,
    color: '#1F2937',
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
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  breakdownLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  breakdownAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#10B981',
  },
  payButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#10B981',
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
