
import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

import { BarChart } from 'react-native-chart-kit';

import { calculateMonthlyProgress } from '../utils/progress';

const screenWidth = Dimensions.get('window').width;

export default function MonthlyReportScreen({
  activities = [],
  completedActivities = [],
}) {

  // Selected month
  const [selectedDate, setSelectedDate] = useState(new Date());

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth() + 1;

  // Calculate monthly report
  const report = calculateMonthlyProgress(
    activities,
    completedActivities,
    year,
    month
  );

  // Month name
  const monthName = selectedDate.toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  // Previous month
  const goToPreviousMonth = () => {
    setSelectedDate(
      new Date(year, selectedDate.getMonth() - 1, 1)
    );
  };

  // Next month
  const goToNextMonth = () => {
    setSelectedDate(
      new Date(year, selectedDate.getMonth() + 1, 1)
    );
  };

  // Prepare chart labels and data
  const chartLabels = report.dailyData.map((item, index) => {
    const isLastDay = index === report.dailyData.length - 1;

    return (item.day === 1 || item.day % 5 === 0 || isLastDay)
      ? String(item.day)
      : '';
  });

  const chartData = {
    labels: chartLabels,
    legend: ['Completed', 'Pending'],
    datasets: [
      {
        data: report.dailyData.map(item => item.completed),
      },
      {
        data: report.dailyData.map(item => item.pending),
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <Text style={styles.heading}>
        Monthly Report
      </Text>

      <Text style={styles.subtitle}>
        Track your monthly performance
      </Text>

      {/* Month Navigation */}
      <View style={styles.monthNavigation}>

        <TouchableOpacity
          style={styles.monthButton}
          onPress={goToPreviousMonth}
        >
          <Text style={styles.arrowText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.monthName}>
          {monthName}
        </Text>

        <TouchableOpacity
          style={styles.monthButton}
          onPress={goToNextMonth}
        >
          <Text style={styles.arrowText}>›</Text>
        </TouchableOpacity>

      </View>

      {/* Monthly Progress Card */}
      <View style={styles.progressCard}>

        <Text style={styles.cardTitle}>
          Monthly Progress
        </Text>

        <Text style={styles.progressText}>
          {report.percentage}%
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${report.percentage}%` },
            ]}
          />
        </View>

        <Text style={styles.progressInfo}>
          {report.completedCount} of {report.plannedCount} planned activities completed
        </Text>

      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryNumber}>
            {report.plannedCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Planned
          </Text>
        </View>

        <View style={styles.summaryBox}>
          <Text style={[styles.summaryNumber, { color: '#16A34A' }]}>
            {report.completedCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Completed
          </Text>
        </View>

        <View style={styles.summaryBox}>
          <Text style={[styles.summaryNumber, { color: '#EA580C' }]}>
            {report.pendingCount}
          </Text>

          <Text style={styles.summaryLabel}>
            Pending
          </Text>
        </View>

      </View>

      {/* Chart */}
      <View style={styles.chartCard}>

        <Text style={styles.sectionTitle}>
          Daily Activity Report
        </Text>

        <Text style={styles.chartSubtitle}>
          Completed and pending activities per day
        </Text>

        {report.plannedCount === 0 ? (

          <Text style={styles.emptyText}>
            No planned Daily activities for this month.
          </Text>

        ) : (

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <BarChart
              data={chartData}
              width={Math.max(screenWidth - 40, report.dailyData.length * 38)}
              height={260}
              fromZero
              yAxisLabel=""
              yAxisSuffix=""
              showValuesOnTopOfBars={false}
              withInnerLines
              chartConfig={{
                backgroundColor: '#FFFFFF',
                backgroundGradientFrom: '#FFFFFF',
                backgroundGradientTo: '#FFFFFF',
                decimalPlaces: 0,
                color: (opacity = 1) =>
                  `rgba(37, 99, 235, ${opacity})`,
                labelColor: (opacity = 1) =>
                  `rgba(71, 85, 105, ${opacity})`,
                barPercentage: 0.6,
                propsForBackgroundLines: {
                  stroke: '#E2E8F0',
                },
              }}
              style={styles.chart}
            />
          </ScrollView>

        )}

      </View>

      {/* Monthly Summary */}
      <View style={styles.summaryCard}>

        <Text style={styles.sectionTitle}>
          Monthly Summary
        </Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryRowLabel}>
            Total planned occurrences
          </Text>

          <Text style={styles.summaryRowValue}>
            {report.plannedCount}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryRowLabel}>
            Total completed
          </Text>

          <Text style={[styles.summaryRowValue, { color: '#16A34A' }]}>
            {report.completedCount}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryRowLabel}>
            Total pending
          </Text>

          <Text style={[styles.summaryRowValue, { color: '#EA580C' }]}>
            {report.pendingCount}
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryRowLabel}>
            Completion percentage
          </Text>

          <Text style={styles.summaryRowValue}>
            {report.percentage}%
          </Text>
        </View>

      </View>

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
    marginBottom: 20,
  },

  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },

  monthButton: {
    width: 40,
    height: 40,
    backgroundColor: '#EFF6FF',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    fontSize: 28,
    color: '#2563EB',
    marginTop: -4,
  },

  monthName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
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
    marginBottom: 20,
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
    fontSize: 23,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },

  chartCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  chartSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 15,
  },

  chart: {
    borderRadius: 12,
  },

  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    paddingVertical: 30,
  },

  summaryCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 30,
    elevation: 2,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  summaryRowLabel: {
    fontSize: 13,
    color: '#64748B',
    flex: 1,
  },

  summaryRowValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },

});
