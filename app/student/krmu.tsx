import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock data for KRMU
const krmuData = {
  studentName: 'Rahul Sharma',
  enrollmentNo: 'KRMU2024001',
  course: 'B.Tech Computer Science',
  semester: '4th Semester',
  section: 'CS-A',
  classroom: {
    roomNo: 'LH-301',
    floor: '3rd Floor',
    building: 'Academic Block A',
  },
  collegeFees: {
    totalAmount: 150000,
    paidAmount: 150000,
    dueAmount: 0,
    lastPaymentDate: '15 Jan 2026',
    nextDueDate: 'July 2026',
  },
  teachers: [
    { name: 'Dr. Rajesh Kumar', subject: 'Data Structures', feedback: 4.5 },
    { name: 'Prof. Sunita Verma', subject: 'Database Systems', feedback: 4.8 },
    { name: 'Dr. Amit Singh', subject: 'Operating Systems', feedback: 4.2 },
    { name: 'Prof. Neha Sharma', subject: 'Computer Networks', feedback: 4.6 },
  ],
  attendance: {
    totalClasses: 120,
    attendedClasses: 96,
    percentage: 80,
    subjects: [
      { name: 'Data Structures', attended: 24, total: 30, percentage: 80 },
      { name: 'Database Systems', attended: 28, total: 30, percentage: 93 },
      { name: 'Operating Systems', attended: 22, total: 30, percentage: 73 },
      { name: 'Computer Networks', attended: 22, total: 30, percentage: 73 },
    ],
  },
  tasks: [
    { id: 1, title: 'DS Assignment 3', subject: 'Data Structures', dueDate: '10 Feb 2026', status: 'pending', penalty: 0 },
    { id: 2, title: 'DBMS Project', subject: 'Database Systems', dueDate: '05 Feb 2026', status: 'completed', completedDate: '04 Feb 2026', penalty: 0 },
    { id: 3, title: 'OS Lab Report', subject: 'Operating Systems', dueDate: '02 Feb 2026', status: 'late', completedDate: '04 Feb 2026', penalty: 2 },
    { id: 4, title: 'CN Case Study', subject: 'Computer Networks', dueDate: '15 Feb 2026', status: 'pending', penalty: 0 },
  ],
  canteen: {
    balance: 2500,
    lastRecharge: '01 Feb 2026',
    todayMenu: ['Aloo Paratha', 'Chole Bhature', 'Dosa', 'Biryani'],
  },
  sgpa: 8.5,
  parentContact: '+91 98765 43210',
};

export default function KRMUDetails() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'tasks' | 'feedback'>('overview');
  const [feedbackInput, setFeedbackInput] = useState<{ [key: string]: string }>({});

  // Check attendance and show alert
  const checkAttendanceAlert = (percentage: number) => {
    if (percentage === 50) {
      Alert.alert(
        '⚠️ Attendance Warning',
        `Your attendance is at ${percentage}%. A WhatsApp message will be sent to your parents.`,
        [{ text: 'OK' }]
      );
    } else if (percentage < 50) {
      Alert.alert(
        '🚨 Critical Attendance Alert',
        `Your attendance is ${percentage}% (below 50%).\n\n• WhatsApp notification sent to parents\n• 1% SGPA deduction will be applied`,
        [{ text: 'Understood' }]
      );
    }
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 75) return '#10B981';
    if (percentage >= 50) return '#F59E0B';
    return '#EF4444';
  };

  const getTaskStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return { color: '#10B981', bg: '#D1FAE5', text: 'Completed' };
      case 'late':
        return { color: '#EF4444', bg: '#FEE2E2', text: 'Late (-2%)' };
      default:
        return { color: '#F59E0B', bg: '#FEF3C7', text: 'Pending' };
    }
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, index) => (
      <Ionicons
        key={index}
        name={index < Math.floor(rating) ? 'star' : index < rating ? 'star-half' : 'star-outline'}
        size={14}
        color={index < rating ? '#F59E0B' : '#D1D5DB'}
      />
    ));
  };

  const submitFeedback = (teacherName: string) => {
    if (feedbackInput[teacherName]) {
      Alert.alert('Feedback Submitted', `Your feedback for ${teacherName} has been submitted.`);
      setFeedbackInput({ ...feedbackInput, [teacherName]: '' });
    }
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
        <Text style={styles.headerTitle}>KRMU Campus</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(['overview', 'attendance', 'tasks', 'feedback'] as const).map((tab) => (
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
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Student Info Card */}
        <View style={styles.studentCard}>
          <View style={styles.studentAvatar}>
            <Ionicons name="person" size={40} color="#4F46E5" />
          </View>
          <View style={styles.studentInfo}>
            <Text style={styles.studentName}>{krmuData.studentName}</Text>
            <Text style={styles.enrollmentNo}>{krmuData.course}</Text>
            <Text style={styles.semester}>{krmuData.semester} | {krmuData.section}</Text>
          </View>
          <View style={styles.sgpaContainer}>
            <Text style={styles.sgpaLabel}>SGPA</Text>
            <Text style={styles.sgpaValue}>{krmuData.sgpa}</Text>
          </View>
        </View>

        {activeTab === 'overview' && (
          <>
            {/* Classroom Info */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="business-outline" size={24} color="#4F46E5" />
                <Text style={styles.sectionTitle}>Classroom Details</Text>
              </View>
              <View style={styles.classroomGrid}>
                <View style={styles.classroomItem}>
                  <Text style={styles.classroomLabel}>Room</Text>
                  <Text style={styles.classroomValue}>{krmuData.classroom.roomNo}</Text>
                </View>
                <View style={styles.classroomItem}>
                  <Text style={styles.classroomLabel}>Floor</Text>
                  <Text style={styles.classroomValue}>{krmuData.classroom.floor}</Text>
                </View>
                <View style={styles.classroomItem}>
                  <Text style={styles.classroomLabel}>Building</Text>
                  <Text style={styles.classroomValue}>{krmuData.classroom.building}</Text>
                </View>
              </View>
            </View>

            {/* College Fees */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="wallet-outline" size={24} color="#4F46E5" />
                <Text style={styles.sectionTitle}>College Fees</Text>
              </View>
              <View style={styles.feesSummary}>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Total</Text>
                  <Text style={styles.feeAmount}>₹{krmuData.collegeFees.totalAmount.toLocaleString()}</Text>
                </View>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Paid</Text>
                  <Text style={[styles.feeAmount, { color: '#10B981' }]}>
                    ₹{krmuData.collegeFees.paidAmount.toLocaleString()}
                  </Text>
                </View>
                <View style={styles.feeItem}>
                  <Text style={styles.feeLabel}>Due</Text>
                  <Text style={[styles.feeAmount, { color: krmuData.collegeFees.dueAmount > 0 ? '#EF4444' : '#10B981' }]}>
                    ₹{krmuData.collegeFees.dueAmount.toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>

            {/* Canteen */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="restaurant-outline" size={24} color="#4F46E5" />
                <Text style={styles.sectionTitle}>Canteen</Text>
              </View>
              <View style={styles.canteenBalance}>
                <Text style={styles.balanceLabel}>Canteen Balance</Text>
                <Text style={styles.balanceAmount}>₹{krmuData.canteen.balance}</Text>
              </View>
              <Text style={styles.menuTitle}>Today's Special</Text>
              <View style={styles.menuItems}>
                {krmuData.canteen.todayMenu.map((item, index) => (
                  <View key={index} style={styles.menuChip}>
                    <Text style={styles.menuChipText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Quick Attendance Overview */}
            <TouchableOpacity 
              style={styles.attendanceOverview}
              onPress={() => {
                setActiveTab('attendance');
                checkAttendanceAlert(krmuData.attendance.percentage);
              }}
            >
              <View style={styles.attendanceLeft}>
                <Ionicons name="pie-chart-outline" size={24} color="#4F46E5" />
                <View style={styles.attendanceInfo}>
                  <Text style={styles.attendanceTitle}>Attendance</Text>
                  <Text style={styles.attendanceSubtitle}>
                    {krmuData.attendance.attendedClasses}/{krmuData.attendance.totalClasses} classes
                  </Text>
                </View>
              </View>
              <View style={[
                styles.attendanceBadge, 
                { backgroundColor: getAttendanceColor(krmuData.attendance.percentage) }
              ]}>
                <Text style={styles.attendancePercent}>{krmuData.attendance.percentage}%</Text>
              </View>
            </TouchableOpacity>
          </>
        )}

        {activeTab === 'attendance' && (
          <>
            {/* Attendance Summary */}
            <View style={styles.attendanceSummaryCard}>
              <View style={styles.attendanceCircle}>
                <Text style={[
                  styles.attendanceMainPercent,
                  { color: getAttendanceColor(krmuData.attendance.percentage) }
                ]}>
                  {krmuData.attendance.percentage}%
                </Text>
                <Text style={styles.attendanceMainLabel}>Attendance</Text>
              </View>
              <View style={styles.attendanceStats}>
                <View style={styles.attendanceStat}>
                  <Text style={styles.statValue}>{krmuData.attendance.totalClasses}</Text>
                  <Text style={styles.statLabel}>Total Classes</Text>
                </View>
                <View style={styles.attendanceStat}>
                  <Text style={[styles.statValue, { color: '#10B981' }]}>{krmuData.attendance.attendedClasses}</Text>
                  <Text style={styles.statLabel}>Attended</Text>
                </View>
                <View style={styles.attendanceStat}>
                  <Text style={[styles.statValue, { color: '#EF4444' }]}>
                    {krmuData.attendance.totalClasses - krmuData.attendance.attendedClasses}
                  </Text>
                  <Text style={styles.statLabel}>Missed</Text>
                </View>
              </View>
            </View>

            {/* Warning Banner */}
            {krmuData.attendance.percentage <= 50 && (
              <View style={[
                styles.warningBanner,
                krmuData.attendance.percentage < 50 ? styles.criticalBanner : styles.warningBannerYellow
              ]}>
                <Ionicons 
                  name={krmuData.attendance.percentage < 50 ? "alert-circle" : "warning"} 
                  size={24} 
                  color="#FFFFFF" 
                />
                <View style={styles.warningContent}>
                  <Text style={styles.warningTitle}>
                    {krmuData.attendance.percentage < 50 ? 'Critical Alert!' : 'Warning!'}
                  </Text>
                  <Text style={styles.warningText}>
                    {krmuData.attendance.percentage < 50 
                      ? 'Attendance below 50%. Parents notified. 1% SGPA deduction applied.'
                      : 'Attendance at 50%. WhatsApp sent to parents.'}
                  </Text>
                </View>
              </View>
            )}

            {/* Subject-wise Attendance */}
            <View style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <Ionicons name="book-outline" size={24} color="#4F46E5" />
                <Text style={styles.sectionTitle}>Subject-wise Attendance</Text>
              </View>
              {krmuData.attendance.subjects.map((subject, index) => (
                <View key={index} style={styles.subjectItem}>
                  <View style={styles.subjectInfo}>
                    <Text style={styles.subjectName}>{subject.name}</Text>
                    <Text style={styles.subjectClasses}>{subject.attended}/{subject.total} classes</Text>
                  </View>
                  <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill, 
                          { 
                            width: `${subject.percentage}%`,
                            backgroundColor: getAttendanceColor(subject.percentage)
                          }
                        ]} 
                      />
                    </View>
                    <Text style={[
                      styles.subjectPercent,
                      { color: getAttendanceColor(subject.percentage) }
                    ]}>
                      {subject.percentage}%
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}

        {activeTab === 'tasks' && (
          <>
            {/* Tasks Header */}
            <View style={styles.tasksHeader}>
              <Text style={styles.tasksTitle}>Assignments & Tasks</Text>
              <Text style={styles.tasksSubtitle}>
                Complete tasks before due date to avoid penalties
              </Text>
            </View>

            {/* Task Penalty Info */}
            <View style={styles.penaltyInfo}>
              <Ionicons name="information-circle" size={20} color="#6B7280" />
              <Text style={styles.penaltyText}>
                Late submission: 2% attendance deduction
              </Text>
            </View>

            {/* Tasks List */}
            {krmuData.tasks.map((task) => {
              const statusBadge = getTaskStatusBadge(task.status);
              return (
                <View key={task.id} style={styles.taskCard}>
                  <View style={styles.taskHeader}>
                    <View style={styles.taskIcon}>
                      <Ionicons 
                        name={task.status === 'completed' ? 'checkmark-circle' : 'document-text'} 
                        size={24} 
                        color={statusBadge.color} 
                      />
                    </View>
                    <View style={styles.taskInfo}>
                      <Text style={styles.taskTitle}>{task.title}</Text>
                      <Text style={styles.taskSubject}>{task.subject}</Text>
                    </View>
                    <View style={[styles.taskBadge, { backgroundColor: statusBadge.bg }]}>
                      <Text style={[styles.taskBadgeText, { color: statusBadge.color }]}>
                        {statusBadge.text}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.taskFooter}>
                    <View style={styles.taskDate}>
                      <Ionicons name="calendar-outline" size={14} color="#6B7280" />
                      <Text style={styles.taskDateText}>Due: {task.dueDate}</Text>
                    </View>
                    {task.completedDate && (
                      <View style={styles.taskDate}>
                        <Ionicons name="checkmark-outline" size={14} color="#6B7280" />
                        <Text style={styles.taskDateText}>Completed: {task.completedDate}</Text>
                      </View>
                    )}
                  </View>
                  {task.status === 'late' && (
                    <View style={styles.penaltyBanner}>
                      <Ionicons name="warning" size={14} color="#EF4444" />
                      <Text style={styles.penaltyBannerText}>
                        2% attendance penalty applied
                      </Text>
                    </View>
                  )}
                </View>
              );
            })}
          </>
        )}

        {activeTab === 'feedback' && (
          <>
            {/* Teachers & Feedback */}
            <View style={styles.feedbackHeader}>
              <Text style={styles.feedbackTitle}>Teachers & Feedback</Text>
              <Text style={styles.feedbackSubtitle}>
                Rate your teachers and provide feedback
              </Text>
            </View>

            {krmuData.teachers.map((teacher, index) => (
              <View key={index} style={styles.teacherCard}>
                <View style={styles.teacherHeader}>
                  <View style={styles.teacherAvatar}>
                    <Ionicons name="person" size={30} color="#4F46E5" />
                  </View>
                  <View style={styles.teacherInfo}>
                    <Text style={styles.teacherName}>{teacher.name}</Text>
                    <Text style={styles.teacherSubject}>{teacher.subject}</Text>
                    <View style={styles.teacherRating}>
                      {renderStars(teacher.feedback)}
                      <Text style={styles.ratingText}>{teacher.feedback}/5</Text>
                    </View>
                  </View>
                </View>
                <View style={styles.feedbackInputContainer}>
                  <TextInput
                    style={styles.feedbackInput}
                    placeholder="Write your feedback..."
                    placeholderTextColor="#9CA3AF"
                    value={feedbackInput[teacher.name] || ''}
                    onChangeText={(text) => setFeedbackInput({ ...feedbackInput, [teacher.name]: text })}
                    multiline
                  />
                  <TouchableOpacity 
                    style={styles.submitButton}
                    onPress={() => submitFeedback(teacher.name)}
                  >
                    <Ionicons name="send" size={18} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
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
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  activeTab: {
    backgroundColor: '#4F46E5',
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
    backgroundColor: '#EEF2FF',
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
  semester: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  sgpaContainer: {
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    padding: 12,
    borderRadius: 12,
  },
  sgpaLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  sgpaValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4F46E5',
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
  classroomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  classroomItem: {
    flex: 1,
    minWidth: '30%',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
  },
  classroomLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  classroomValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  feesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  canteenBalance: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  balanceLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  balanceAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#10B981',
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
    marginBottom: 12,
  },
  menuItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  menuChip: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  menuChipText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '500',
  },
  attendanceOverview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  attendanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  attendanceInfo: {},
  attendanceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  attendanceSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  attendanceBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  attendancePercent: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  attendanceSummaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  attendanceCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  attendanceMainPercent: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  attendanceMainLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  attendanceStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  attendanceStat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  warningBannerYellow: {
    backgroundColor: '#F59E0B',
  },
  criticalBanner: {
    backgroundColor: '#EF4444',
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  warningText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
  subjectItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  subjectInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  subjectName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  subjectClasses: {
    fontSize: 12,
    color: '#6B7280',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  subjectPercent: {
    fontSize: 14,
    fontWeight: '600',
    width: 45,
    textAlign: 'right',
  },
  tasksHeader: {
    marginBottom: 16,
  },
  tasksTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  tasksSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  penaltyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8,
  },
  penaltyText: {
    fontSize: 13,
    color: '#6B7280',
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskIcon: {
    marginRight: 12,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  taskSubject: {
    fontSize: 13,
    color: '#6B7280',
  },
  taskBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  taskBadgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  taskFooter: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 16,
  },
  taskDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  taskDateText: {
    fontSize: 12,
    color: '#6B7280',
  },
  penaltyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
    padding: 8,
    borderRadius: 8,
    marginTop: 12,
    gap: 8,
  },
  penaltyBannerText: {
    fontSize: 12,
    color: '#EF4444',
    fontWeight: '500',
  },
  feedbackHeader: {
    marginBottom: 16,
  },
  feedbackTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  feedbackSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  teacherCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  teacherHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  teacherAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  teacherInfo: {
    flex: 1,
  },
  teacherName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  teacherSubject: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  teacherRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  feedbackInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  feedbackInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#1F2937',
    minHeight: 50,
    maxHeight: 100,
  },
  submitButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
