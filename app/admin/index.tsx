import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mock data for Admin
const adminData = {
  name: 'Dr. Priya Singh',
  role: 'Department Admin',
  department: 'Computer Science',
  trainers: [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      post: 'Associate Professor',
      specialization: 'Data Structures & Algorithms',
      rating: 5,
      totalLectures: 120,
      completedLectures: 115,
      classes: ['CS-A', 'CS-B'],
      labs: ['DSA Lab 1', 'DSA Lab 2'],
    },
    {
      id: 2,
      name: 'Prof. Sunita Verma',
      post: 'Assistant Professor',
      specialization: 'Database Management Systems',
      rating: 4,
      totalLectures: 90,
      completedLectures: 88,
      classes: ['CS-A', 'CS-C'],
      labs: ['DBMS Lab'],
    },
    {
      id: 3,
      name: 'Dr. Amit Singh',
      post: 'Associate Professor',
      specialization: 'Operating Systems',
      rating: 3,
      totalLectures: 100,
      completedLectures: 85,
      classes: ['CS-B', 'CS-C'],
      labs: ['OS Lab'],
    },
    {
      id: 4,
      name: 'Prof. Neha Sharma',
      post: 'Assistant Professor',
      specialization: 'Computer Networks',
      rating: 2,
      totalLectures: 80,
      completedLectures: 65,
      classes: ['CS-A'],
      labs: ['CN Lab'],
    },
    {
      id: 5,
      name: 'Dr. Vikram Patel',
      post: 'Professor',
      specialization: 'Machine Learning',
      rating: 1,
      totalLectures: 60,
      completedLectures: 30,
      classes: ['CS-B'],
      labs: ['ML Lab'],
    },
  ],
  assignments: [
    {
      id: 1,
      title: 'DS Assignment 3',
      subject: 'Data Structures',
      assignedBy: 'Dr. Rajesh Kumar',
      dueDate: '10 Feb 2026',
      submissions: 45,
      totalStudents: 60,
      plagiarismChecked: true,
      plagiarismResults: { clean: 38, suspicious: 5, copied: 2 },
    },
    {
      id: 2,
      title: 'DBMS Project Phase 1',
      subject: 'Database Systems',
      assignedBy: 'Prof. Sunita Verma',
      dueDate: '15 Feb 2026',
      submissions: 30,
      totalStudents: 55,
      plagiarismChecked: false,
      plagiarismResults: null,
    },
    {
      id: 3,
      title: 'OS Lab Report 5',
      subject: 'Operating Systems',
      assignedBy: 'Dr. Amit Singh',
      dueDate: '08 Feb 2026',
      submissions: 52,
      totalStudents: 58,
      plagiarismChecked: true,
      plagiarismResults: { clean: 45, suspicious: 4, copied: 3 },
    },
  ],
  attendance: {
    today: '05 Feb 2026',
    classes: [
      { className: 'CS-A', present: 48, total: 60, marked: true },
      { className: 'CS-B', present: 52, total: 58, marked: true },
      { className: 'CS-C', present: 40, total: 55, marked: false },
    ],
  },
  timetable: [
    { time: '9:00 AM', subject: 'Data Structures', class: 'CS-A', room: 'LH-301', trainer: 'Dr. Rajesh Kumar' },
    { time: '10:00 AM', subject: 'Database Systems', class: 'CS-B', room: 'LH-302', trainer: 'Prof. Sunita Verma' },
    { time: '11:00 AM', subject: 'Operating Systems', class: 'CS-C', room: 'LH-303', trainer: 'Dr. Amit Singh' },
    { time: '12:00 PM', subject: 'Break', class: '-', room: '-', trainer: '-' },
    { time: '2:00 PM', subject: 'CN Lab', class: 'CS-A', room: 'Lab 1', trainer: 'Prof. Neha Sharma' },
    { time: '4:00 PM', subject: 'ML Lab', class: 'CS-B', room: 'Lab 2', trainer: 'Dr. Vikram Patel' },
  ],
};

const getFeedbackMessage = (rating: number) => {
  switch (rating) {
    case 5:
      return { message: '🌟 Best Work!', color: '#10B981', bgColor: '#D1FAE5' };
    case 4:
      return { message: '👏 Doing Great!', color: '#3B82F6', bgColor: '#DBEAFE' };
    case 3:
      return { message: '📈 Needs Improvement', color: '#F59E0B', bgColor: '#FEF3C7' };
    case 2:
      return { message: '⚠️ About to Change - Please Improve', color: '#F97316', bgColor: '#FFEDD5' };
    case 1:
      return { message: '🔄 Change the Faculty', color: '#EF4444', bgColor: '#FEE2E2' };
    default:
      return { message: 'No Rating', color: '#6B7280', bgColor: '#F3F4F6' };
  }
};

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'trainers' | 'assignments' | 'attendance' | 'timetable'>('trainers');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [attendanceEdit, setAttendanceEdit] = useState<any>(null);

  const renderStars = (rating: number, size: number = 16) => {
    return [...Array(5)].map((_, index) => (
      <Ionicons
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={size}
        color={index < rating ? '#F59E0B' : '#D1D5DB'}
      />
    ));
  };

  const runPlagiarismCheck = (assignmentId: number) => {
    Alert.alert(
      '🤖 AI Plagiarism Check',
      'Running advanced plagiarism detection...',
      [
        {
          text: 'OK',
          onPress: () => {
            Alert.alert(
              'Plagiarism Check Complete',
              'Results:\n• Clean: 85%\n• Suspicious: 10%\n• Copied: 5%\n\nDetailed report has been generated.',
            );
          },
        },
      ],
    );
  };

  const editAssignment = (assignment: any) => {
    setSelectedAssignment(assignment);
    setEditModalVisible(true);
  };

  const markAttendance = (className: string) => {
    Alert.alert(
      'Mark Attendance',
      `Mark attendance for ${className}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Mark Present',
          onPress: () => Alert.alert('Success', `Attendance marked for ${className}`),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/role-selection')}
        >
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Welcome, Admin!</Text>
          <Text style={styles.headerTitle}>{adminData.name}</Text>
        </View>
        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={() => router.push('/')}
        >
          <Ionicons name="log-out-outline" size={24} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(['trainers', 'assignments', 'attendance', 'timetable'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab)}
            >
              <Ionicons
                name={
                  tab === 'trainers' ? 'people-outline' :
                  tab === 'assignments' ? 'document-text-outline' :
                  tab === 'attendance' ? 'checkbox-outline' : 'calendar-outline'
                }
                size={18}
                color={activeTab === tab ? '#FFFFFF' : '#6B7280'}
              />
              <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'trainers' && (
          <>
            <View style={styles.sectionHeader2}>
              <Text style={styles.sectionTitle2}>Faculty Management</Text>
              <Text style={styles.sectionSubtitle}>Monitor trainer performance and feedback</Text>
            </View>

            {adminData.trainers.map((trainer) => {
              const feedback = getFeedbackMessage(trainer.rating);
              return (
                <View key={trainer.id} style={styles.trainerCard}>
                  <View style={styles.trainerHeader}>
                    <View style={styles.trainerAvatar}>
                      <Ionicons name="person" size={30} color="#7C3AED" />
                    </View>
                    <View style={styles.trainerInfo}>
                      <Text style={styles.trainerName}>{trainer.name}</Text>
                      <Text style={styles.trainerPost}>{trainer.post}</Text>
                      <Text style={styles.trainerSpec}>{trainer.specialization}</Text>
                    </View>
                  </View>

                  {/* Rating & Feedback */}
                  <View style={styles.ratingSection}>
                    <View style={styles.starsRow}>
                      {renderStars(trainer.rating, 20)}
                      <Text style={styles.ratingNumber}>{trainer.rating}/5</Text>
                    </View>
                    <View style={[styles.feedbackBadge, { backgroundColor: feedback.bgColor }]}>
                      <Text style={[styles.feedbackText, { color: feedback.color }]}>
                        {feedback.message}
                      </Text>
                    </View>
                  </View>

                  {/* Stats */}
                  <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                      <Ionicons name="book-outline" size={16} color="#6B7280" />
                      <Text style={styles.statText}>
                        {trainer.completedLectures}/{trainer.totalLectures} Lectures
                      </Text>
                    </View>
                  </View>

                  {/* Classes & Labs */}
                  <View style={styles.tagsSection}>
                    <View style={styles.tagsRow}>
                      <Text style={styles.tagsLabel}>Classes:</Text>
                      {trainer.classes.map((cls, idx) => (
                        <View key={idx} style={styles.tag}>
                          <Text style={styles.tagText}>{cls}</Text>
                        </View>
                      ))}
                    </View>
                    <View style={styles.tagsRow}>
                      <Text style={styles.tagsLabel}>Labs:</Text>
                      {trainer.labs.map((lab, idx) => (
                        <View key={idx} style={[styles.tag, { backgroundColor: '#FEF3C7' }]}>
                          <Text style={[styles.tagText, { color: '#D97706' }]}>{lab}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              );
            })}
          </>
        )}

        {activeTab === 'assignments' && (
          <>
            <View style={styles.sectionHeader2}>
              <Text style={styles.sectionTitle2}>Assignment Management</Text>
              <Text style={styles.sectionSubtitle}>Edit, track & check plagiarism</Text>
            </View>

            {/* AI Support Banner */}
            <View style={styles.aiBanner}>
              <Ionicons name="sparkles" size={24} color="#7C3AED" />
              <View style={styles.aiBannerContent}>
                <Text style={styles.aiBannerTitle}>AI Plagiarism Detection</Text>
                <Text style={styles.aiBannerText}>
                  Advanced AI system to detect copied and plagiarized content
                </Text>
              </View>
            </View>

            {adminData.assignments.map((assignment) => (
              <View key={assignment.id} style={styles.assignmentCard}>
                <View style={styles.assignmentHeader}>
                  <View style={styles.assignmentIcon}>
                    <Ionicons name="document-text" size={24} color="#7C3AED" />
                  </View>
                  <View style={styles.assignmentInfo}>
                    <Text style={styles.assignmentTitle}>{assignment.title}</Text>
                    <Text style={styles.assignmentSubject}>{assignment.subject}</Text>
                    <Text style={styles.assignmentBy}>By: {assignment.assignedBy}</Text>
                  </View>
                  <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => editAssignment(assignment)}
                  >
                    <Ionicons name="create-outline" size={20} color="#7C3AED" />
                  </TouchableOpacity>
                </View>

                <View style={styles.assignmentStats}>
                  <View style={styles.assignmentStat}>
                    <Ionicons name="calendar-outline" size={14} color="#6B7280" />
                    <Text style={styles.assignmentStatText}>Due: {assignment.dueDate}</Text>
                  </View>
                  <View style={styles.assignmentStat}>
                    <Ionicons name="people-outline" size={14} color="#6B7280" />
                    <Text style={styles.assignmentStatText}>
                      {assignment.submissions}/{assignment.totalStudents} Submitted
                    </Text>
                  </View>
                </View>

                {/* Plagiarism Section */}
                <View style={styles.plagiarismSection}>
                  {assignment.plagiarismChecked && assignment.plagiarismResults ? (
                    <View style={styles.plagiarismResults}>
                      <Text style={styles.plagiarismTitle}>Plagiarism Results:</Text>
                      <View style={styles.plagiarismStats}>
                        <View style={[styles.plagiarismStat, { backgroundColor: '#D1FAE5' }]}>
                          <Text style={[styles.plagiarismStatValue, { color: '#10B981' }]}>
                            {assignment.plagiarismResults.clean}
                          </Text>
                          <Text style={styles.plagiarismStatLabel}>Clean</Text>
                        </View>
                        <View style={[styles.plagiarismStat, { backgroundColor: '#FEF3C7' }]}>
                          <Text style={[styles.plagiarismStatValue, { color: '#F59E0B' }]}>
                            {assignment.plagiarismResults.suspicious}
                          </Text>
                          <Text style={styles.plagiarismStatLabel}>Suspicious</Text>
                        </View>
                        <View style={[styles.plagiarismStat, { backgroundColor: '#FEE2E2' }]}>
                          <Text style={[styles.plagiarismStatValue, { color: '#EF4444' }]}>
                            {assignment.plagiarismResults.copied}
                          </Text>
                          <Text style={styles.plagiarismStatLabel}>Copied</Text>
                        </View>
                      </View>
                    </View>
                  ) : (
                    <TouchableOpacity
                      style={styles.checkPlagiarismButton}
                      onPress={() => runPlagiarismCheck(assignment.id)}
                    >
                      <Ionicons name="shield-checkmark" size={18} color="#FFFFFF" />
                      <Text style={styles.checkPlagiarismText}>Run AI Plagiarism Check</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}

            {/* Add Assignment Button */}
            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={24} color="#FFFFFF" />
              <Text style={styles.addButtonText}>Add New Assignment</Text>
            </TouchableOpacity>
          </>
        )}

        {activeTab === 'attendance' && (
          <>
            <View style={styles.sectionHeader2}>
              <Text style={styles.sectionTitle2}>Attendance Management</Text>
              <Text style={styles.sectionSubtitle}>Today: {adminData.attendance.today}</Text>
            </View>

            {adminData.attendance.classes.map((cls, index) => (
              <View key={index} style={styles.attendanceCard}>
                <View style={styles.attendanceHeader}>
                  <View style={styles.attendanceClassInfo}>
                    <Text style={styles.attendanceClassName}>{cls.className}</Text>
                    <Text style={styles.attendanceCount}>
                      {cls.present}/{cls.total} Present
                    </Text>
                  </View>
                  <View style={[
                    styles.attendanceStatus,
                    { backgroundColor: cls.marked ? '#D1FAE5' : '#FEF3C7' }
                  ]}>
                    <Text style={[
                      styles.attendanceStatusText,
                      { color: cls.marked ? '#10B981' : '#F59E0B' }
                    ]}>
                      {cls.marked ? 'Marked' : 'Pending'}
                    </Text>
                  </View>
                </View>

                <View style={styles.attendanceProgressContainer}>
                  <View style={styles.attendanceProgressBar}>
                    <View
                      style={[
                        styles.attendanceProgressFill,
                        { width: `${(cls.present / cls.total) * 100}%` }
                      ]}
                    />
                  </View>
                  <Text style={styles.attendancePercent}>
                    {Math.round((cls.present / cls.total) * 100)}%
                  </Text>
                </View>

                <View style={styles.attendanceActions}>
                  {!cls.marked && (
                    <TouchableOpacity
                      style={styles.markButton}
                      onPress={() => markAttendance(cls.className)}
                    >
                      <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" />
                      <Text style={styles.markButtonText}>Mark Attendance</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity style={styles.editAttendanceButton}>
                    <Ionicons name="create-outline" size={18} color="#7C3AED" />
                    <Text style={styles.editAttendanceText}>Edit</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {/* View History Button */}
            <TouchableOpacity style={styles.historyButton}>
              <Ionicons name="time-outline" size={20} color="#7C3AED" />
              <Text style={styles.historyButtonText}>View Attendance History</Text>
            </TouchableOpacity>
          </>
        )}

        {activeTab === 'timetable' && (
          <>
            <View style={styles.sectionHeader2}>
              <Text style={styles.sectionTitle2}>Today's Timetable</Text>
              <Text style={styles.sectionSubtitle}>05 February 2026 | Thursday</Text>
            </View>

            {adminData.timetable.map((slot, index) => (
              <View
                key={index}
                style={[
                  styles.timetableCard,
                  slot.subject === 'Break' && styles.breakCard
                ]}
              >
                <View style={styles.timeColumn}>
                  <Text style={styles.timeText}>{slot.time}</Text>
                </View>
                <View style={styles.timetableContent}>
                  {slot.subject === 'Break' ? (
                    <View style={styles.breakContent}>
                      <Ionicons name="cafe-outline" size={24} color="#6B7280" />
                      <Text style={styles.breakText}>Lunch Break</Text>
                    </View>
                  ) : (
                    <>
                      <Text style={styles.subjectName}>{slot.subject}</Text>
                      <View style={styles.timetableDetails}>
                        <View style={styles.timetableDetail}>
                          <Ionicons name="school-outline" size={14} color="#6B7280" />
                          <Text style={styles.timetableDetailText}>{slot.class}</Text>
                        </View>
                        <View style={styles.timetableDetail}>
                          <Ionicons name="location-outline" size={14} color="#6B7280" />
                          <Text style={styles.timetableDetailText}>{slot.room}</Text>
                        </View>
                      </View>
                      <View style={styles.trainerTag}>
                        <Ionicons name="person-outline" size={12} color="#7C3AED" />
                        <Text style={styles.trainerTagText}>{slot.trainer}</Text>
                      </View>
                    </>
                  )}
                </View>
              </View>
            ))}
          </>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* Edit Assignment Modal */}
      <Modal
        visible={editModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setEditModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Assignment</Text>
              <TouchableOpacity onPress={() => setEditModalVisible(false)}>
                <Ionicons name="close" size={24} color="#1F2937" />
              </TouchableOpacity>
            </View>

            {selectedAssignment && (
              <View style={styles.modalBody}>
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Title</Text>
                  <TextInput
                    style={styles.modalInput}
                    value={selectedAssignment.title}
                    placeholder="Assignment Title"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Subject</Text>
                  <TextInput
                    style={styles.modalInput}
                    value={selectedAssignment.subject}
                    placeholder="Subject"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Due Date</Text>
                  <TextInput
                    style={styles.modalInput}
                    value={selectedAssignment.dueDate}
                    placeholder="Due Date"
                  />
                </View>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={() => {
                    Alert.alert('Success', 'Assignment updated successfully');
                    setEditModalVisible(false);
                  }}
                >
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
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
  headerContent: {
    flex: 1,
    marginLeft: 16,
  },
  greeting: {
    fontSize: 14,
    color: '#6B7280',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    gap: 6,
  },
  activeTab: {
    backgroundColor: '#7C3AED',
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
  sectionHeader2: {
    marginBottom: 16,
  },
  sectionTitle2: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  trainerCard: {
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
  trainerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  trainerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  trainerInfo: {
    flex: 1,
  },
  trainerName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  trainerPost: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  trainerSpec: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  ratingSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingNumber: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  feedbackBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  feedbackText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statsRow: {
    marginBottom: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 13,
    color: '#6B7280',
  },
  tagsSection: {
    gap: 8,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagsLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginRight: 4,
  },
  tag: {
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 11,
    color: '#7C3AED',
    fontWeight: '500',
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDE9FE',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    gap: 12,
  },
  aiBannerContent: {
    flex: 1,
  },
  aiBannerTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7C3AED',
  },
  aiBannerText: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  assignmentCard: {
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
  assignmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  assignmentIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  assignmentInfo: {
    flex: 1,
  },
  assignmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  assignmentSubject: {
    fontSize: 13,
    color: '#6B7280',
  },
  assignmentBy: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  editButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EDE9FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  assignmentStats: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  assignmentStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  assignmentStatText: {
    fontSize: 12,
    color: '#6B7280',
  },
  plagiarismSection: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  plagiarismResults: {},
  plagiarismTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 8,
  },
  plagiarismStats: {
    flexDirection: 'row',
    gap: 8,
  },
  plagiarismStat: {
    flex: 1,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  plagiarismStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  plagiarismStatLabel: {
    fontSize: 10,
    color: '#6B7280',
    marginTop: 2,
  },
  checkPlagiarismButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C3AED',
    padding: 12,
    borderRadius: 10,
    gap: 8,
  },
  checkPlagiarismText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C3AED',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  attendanceCard: {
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
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  attendanceClassInfo: {},
  attendanceClassName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  attendanceCount: {
    fontSize: 13,
    color: '#6B7280',
  },
  attendanceStatus: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  attendanceStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  attendanceProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  attendanceProgressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  attendanceProgressFill: {
    height: '100%',
    backgroundColor: '#7C3AED',
    borderRadius: 4,
  },
  attendancePercent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7C3AED',
    width: 45,
    textAlign: 'right',
  },
  attendanceActions: {
    flexDirection: 'row',
    gap: 12,
  },
  markButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#7C3AED',
    padding: 12,
    borderRadius: 10,
    gap: 6,
  },
  markButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  editAttendanceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDE9FE',
    padding: 12,
    borderRadius: 10,
    paddingHorizontal: 20,
    gap: 6,
  },
  editAttendanceText: {
    color: '#7C3AED',
    fontSize: 14,
    fontWeight: '500',
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: '#7C3AED',
    marginTop: 8,
  },
  historyButtonText: {
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: '500',
  },
  timetableCard: {
    flexDirection: 'row',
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
  breakCard: {
    backgroundColor: '#F9FAFB',
  },
  timeColumn: {
    width: 70,
    paddingRight: 16,
    borderRightWidth: 2,
    borderRightColor: '#7C3AED',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7C3AED',
  },
  timetableContent: {
    flex: 1,
    paddingLeft: 16,
  },
  breakContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  breakText: {
    fontSize: 14,
    color: '#6B7280',
  },
  subjectName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  timetableDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  timetableDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  timetableDetailText: {
    fontSize: 12,
    color: '#6B7280',
  },
  trainerTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDE9FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    gap: 4,
  },
  trainerTagText: {
    fontSize: 11,
    color: '#7C3AED',
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  modalBody: {},
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1F2937',
  },
  saveButton: {
    backgroundColor: '#7C3AED',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
