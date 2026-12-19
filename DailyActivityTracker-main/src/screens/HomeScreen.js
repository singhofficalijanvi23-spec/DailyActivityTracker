
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import {
  getTodayDate,
  getCompletionKey,
  calculateDailyProgress,
} from '../utils/progress';

export default function HomeScreen({
  activities = [],
  completedActivities = [],
  onToggleActivity,
}) {

  const today = getTodayDate();

  // Calculate today's progress
  const {
    todayActivities,
    completedCount,
    pendingCount,
    totalCount,
    percentage,
  } = calculateDailyProgress(
    activities,
    completedActivities,
    today
  );

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.heading}>My Activities</Text>

      <Text style={styles.subtitle}>
        Track your daily progress
      </Text>

      <Text style={styles.dateText}>
        Date: {new Date().toLocaleDateString('en-IN')}
      </Text>

      {/* Progress Card */}
      <View style={styles.progressCard}>

        <Text style={styles.cardTitle}>
          Today's Progress
        </Text>

        <Text style={styles.progressText}>
          {percentage}%
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${percentage}%` },
            ]}
          />
        </View>

        <Text style={styles.progressInfo}>
          {completedCount} of {totalCount} activities completed
        </Text>

      </View>

      {/* Summary */}
      <View style={styles.summaryContainer}>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryNumber}>
            {totalCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Total
          </Text>
        </View>

        <View style={styles.summaryBox}>
          <Text style={[styles.summaryNumber, { color: '#16A34A' }]}>
            {completedCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Completed
          </Text>
        </View>

        <View style={styles.summaryBox}>
          <Text style={[styles.summaryNumber, { color: '#EA580C' }]}>
            {pendingCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Pending
          </Text>
        </View>

      </View>

      {/* Today's Activity List */}
      <Text style={styles.sectionTitle}>
        Today's Activities
      </Text>

      {todayActivities.length === 0 ? (

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            No daily activities planned for today.
          </Text>

          <Text style={styles.emptySubText}>
            Add a Daily activity or check its start and end dates.
          </Text>
        </View>

      ) : (

        todayActivities.map(item => {

          const completionKey = getCompletionKey(item.id, today);

          const isCompleted = completedActivities.includes(
            completionKey
          );

          return (

            <View key={item.id} style={styles.activityCard}>

              <View style={styles.activityDetails}>

                <Text
                  style={[
                    styles.activityName,
                    isCompleted && styles.completedText,
                  ]}
                >
                  {item.name}
                </Text>

                <Text style={styles.description}>
                  {item.description || 'No description'}
                </Text>

                <Text style={styles.frequency}>
                  Frequency: {item.frequency}
                </Text>

                <Text
                  style={[
                    styles.status,
                    isCompleted
                      ? styles.completedStatus
                      : styles.pendingStatus,
                  ]}
                >
                  {isCompleted ? 'Completed' : 'Pending'}
                </Text>

              </View>

              {/* Date-wise Checkbox */}
              <TouchableOpacity
                style={[
                  styles.checkbox,
                  isCompleted && styles.checkedBox,
                ]}
                onPress={() => onToggleActivity?.(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.checkmark}>
                  {isCompleted ? '✓' : ''}
                </Text>
              </TouchableOpacity>

            </View>

          );
        })

      )}

      {/* Weekly Activity Information */}
      {activities.some(item => item.frequency === 'Weekly') && (
        <View style={styles.weeklyInfo}>
          <Text style={styles.weeklyTitle}>
            Weekly Activities
          </Text>

          <Text style={styles.weeklyText}>
            Weekly activities are not included in today's progress
            yet. Weekday scheduling will be added in a future step.
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
  },

  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 5,
  },

  dateText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 20,
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#334155',
  },

  progressText: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#2563EB',
    marginVertical: 10,
  },

  progressBackground: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 10,
    overflow: 'hidden',
  },

  progressFill: {
    height: 10,
    backgroundColor: '#16A34A',
    borderRadius: 10,
  },

  progressInfo: {
    color: '#64748B',
    marginTop: 10,
    fontSize: 13,
  },

  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },

  summaryBox: {
    backgroundColor: '#FFFFFF',
    width: '31%',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },

  summaryNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 12,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  },

  emptySubText: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },

  activityCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2,
  },

  activityDetails: {
    flex: 1,
    paddingRight: 10,
  },

  activityName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 5,
  },

  description: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 8,
  },

  frequency: {
    fontSize: 13,
    color: '#475569',
  },

  status: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 8,
  },

  completedStatus: {
    color: '#16A34A',
  },

  pendingStatus: {
    color: '#EA580C',
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },

  checkbox: {
    width: 28,
    height: 28,
    borderWidth: 2,
    borderColor: '#2563EB',
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkedBox: {
    backgroundColor: '#2563EB',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  weeklyInfo: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 5,
    marginBottom: 25,
  },

  weeklyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 6,
  },

  weeklyText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },

});
