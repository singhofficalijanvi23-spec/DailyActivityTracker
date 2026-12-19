
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

export default function AddActivityScreen({
  navigation,
  onAddActivity
}) {

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState('Daily');

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  // Format date
  const formatDate = (date) => {
    return date.toLocaleDateString('en-IN');
  };

  // Save Activity
  const saveActivity = () => {

    // Name validation
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter activity name');
      return;
    }

    // Date validation
    if (endDate < startDate) {
      Alert.alert(
        'Error',
        'End date cannot be before start date'
      );
      return;
    }

    // Create new activity object
    const newActivity = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      frequency: frequency,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
    };

    // Send activity to App.js
    onAddActivity(newActivity);

    // Success message
    Alert.alert(
      'Success',
      'Activity added to Home Dashboard!'
    );

    // Reset form
    setName('');
    setDescription('');
    setFrequency('Daily');
    setStartDate(new Date());
    setEndDate(new Date());

    // Navigate to Home Screen
    navigation.navigate('Home');
  };

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >

      <Text style={styles.title}>
        Add New Activity
      </Text>

      <Text style={styles.subtitle}>
        Create your personal daily activity
      </Text>

      {/* Activity Name */}

      <Text style={styles.label}>
        Activity Name *
      </Text>

      <TextInput
        style={styles.input}
        placeholder="e.g. Python Practice"
        placeholderTextColor="#9CA3AF"
        value={name}
        onChangeText={setName}
      />

      {/* Description */}

      <Text style={styles.label}>
        Description
      </Text>

      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Enter activity details"
        placeholderTextColor="#9CA3AF"
        multiline
        value={description}
        onChangeText={setDescription}
      />

      {/* Frequency */}

      <Text style={styles.label}>
        Frequency
      </Text>

      <View style={styles.frequencyContainer}>

        {['Daily', 'Weekly'].map(item => (

          <TouchableOpacity
            key={item}
            style={[
              styles.frequencyButton,
              frequency === item && styles.selected
            ]}
            onPress={() => setFrequency(item)}
          >

            <Text
              style={[
                styles.frequencyText,
                frequency === item && styles.selectedText
              ]}
            >
              {item}
            </Text>

          </TouchableOpacity>

        ))}

      </View>

      {/* Start Date */}

      <Text style={styles.label}>
        Start Date
      </Text>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowStart(true)}
      >

        <Text style={styles.dateText}>
          {formatDate(startDate)}
        </Text>

      </TouchableOpacity>

      {showStart && (

        <DateTimePicker
          value={startDate}
          mode="date"
          onChange={(event, date) => {
            setShowStart(false);

            if (date) {
              setStartDate(date);

              if (date > endDate) {
                setEndDate(date);
              }
            }
          }}
        />

      )}

      {/* End Date */}

      <Text style={styles.label}>
        End Date
      </Text>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowEnd(true)}
      >

        <Text style={styles.dateText}>
          {formatDate(endDate)}
        </Text>

      </TouchableOpacity>

      {showEnd && (

        <DateTimePicker
          value={endDate}
          mode="date"
          minimumDate={startDate}
          onChange={(event, date) => {
            setShowEnd(false);

            if (date) {
              setEndDate(date);
            }
          }}
        />

      )}

      {/* Add Activity Button */}

      <TouchableOpacity
        style={styles.addButton}
        onPress={saveActivity}
      >

        <Text style={styles.addButtonText}>
          + Add Activity
        </Text>

      </TouchableOpacity>

    </ScrollView>
  );
}

// Styles

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#172554',
  },

  subtitle: {
    color: 'gray',
    marginTop: 8,
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#172554',
    marginBottom: 10,
    marginTop: 15,
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 15,
    color: '#333',
  },

  description: {
    height: 90,
    textAlignVertical: 'top',
  },

  frequencyContainer: {
    flexDirection: 'row',
    gap: 12,
  },

  frequencyButton: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    flex: 1,
    alignItems: 'center',
  },

  selected: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },

  frequencyText: {
    color: '#333',
    fontWeight: '600',
  },

  selectedText: {
    color: 'white',
  },

  dateButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  dateText: {
    color: '#333',
    fontSize: 15,
  },

  addButton: {
    backgroundColor: '#16A34A',
    padding: 17,
    borderRadius: 12,
    marginTop: 30,
    alignItems: 'center',
  },

  addButtonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },

});
