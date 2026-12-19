
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './src/screens/HomeScreen';

import AddActivityScreen from './src/screens/AddActivityScreen';

import MonthlyReportScreen from './src/screens/MonthlyReportScreen';

const Tab = createBottomTabNavigator();

// AsyncStorage Keys
const STORAGE_KEY = '@daily_activities';
const COMPLETED_KEY = '@completed_activities';

// Main App
export default function App() {

  const [activities, setActivities] = useState([]);

  const [completedActivities, setCompletedActivities] = useState([]);

  const [loading, setLoading] = useState(true);


  // Load data when app starts
  useEffect(() => {

    const loadData = async () => {

      try {

        const savedActivities =
          await AsyncStorage.getItem(STORAGE_KEY);

        const savedCompleted =
          await AsyncStorage.getItem(COMPLETED_KEY);

        if (savedActivities !== null) {

          const parsedActivities = JSON.parse(savedActivities);

          if (Array.isArray(parsedActivities)) {
            setActivities(parsedActivities);
          }

        }

        if (savedCompleted !== null) {

          const parsedCompleted = JSON.parse(savedCompleted);

          if (Array.isArray(parsedCompleted)) {
            setCompletedActivities(parsedCompleted);
          }

        }

      } catch (error) {

        console.log('Error loading data:', error);

      } finally {

        setLoading(false);

      }

    };

    loadData();

  }, []);


  // Save activities in AsyncStorage
  const saveActivities = async (updatedActivities) => {

    try {

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedActivities)
      );

      setActivities(updatedActivities);

      return true;

    } catch (error) {

      console.log('Error saving activities:', error);

      return false;

    }

  };


  // Add new activity
  const addActivity = async (newActivity) => {

    const updatedActivities = [
      ...activities,
      newActivity
    ];

    await saveActivities(updatedActivities);

  };


  // Update existing activity
  const updateActivity = async (updatedActivity) => {

    const updatedActivities = activities.map(item =>
      item.id === updatedActivity.id
        ? updatedActivity
        : item
    );

    await saveActivities(updatedActivities);

  };


  // Delete activity and its completion history
  const deleteActivity = async (id) => {

    const updatedActivities = activities.filter(
      item => item.id !== id
    );

    const updatedCompleted = completedActivities.filter(
      item => !item.startsWith(`${id}_`)
    );

    try {

      // Save updated activities
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedActivities)
      );

      // Save updated completion history
      await AsyncStorage.setItem(
        COMPLETED_KEY,
        JSON.stringify(updatedCompleted)
      );

      setActivities(updatedActivities);

      setCompletedActivities(updatedCompleted);

      return true;

    } catch (error) {

      console.log('Error deleting activity:', error);

      return false;

    }

  };


  // Toggle checkbox completion
  const toggleActivity = async (id) => {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, '0');

    const day = String(today.getDate()).padStart(2, '0');

    const date = `${year}-${month}-${day}`;

    const completionKey = `${id}_${date}`;

    const updatedCompleted = completedActivities.includes(completionKey)

      ? completedActivities.filter(item => item !== completionKey)

      : [...completedActivities, completionKey];

    try {

      await AsyncStorage.setItem(
        COMPLETED_KEY,
        JSON.stringify(updatedCompleted)
      );

      setCompletedActivities(updatedCompleted);

    } catch (error) {

      console.log('Error saving completion:', error);

    }

  };


  // Loading Screen
  if (loading) {

    return (

      <View style={styles.loadingContainer}>

        <ActivityIndicator
          size="large"
          color="#16A34A"
        />

        <Text style={styles.loadingText}>
          Loading activities...
        </Text>

      </View>

    );

  }


  return (

    <NavigationContainer>

      <Tab.Navigator

        screenOptions={{

          headerShown: false,

          tabBarActiveTintColor: '#16A34A',

          tabBarInactiveTintColor: 'gray',

          tabBarStyle: {
            height: 65,
            paddingBottom: 10,
            paddingTop: 8,
            backgroundColor: 'white',
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
          },

          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },

        }}

      >

        {/* Home Screen */}

        <Tab.Screen name="Home">

          {(props) => (

            <HomeScreen

              {...props}

              activities={activities}

              completedActivities={completedActivities}

              onToggleActivity={toggleActivity}

              onDeleteActivity={deleteActivity}

            />

          )}

        </Tab.Screen>


        {/* Add Activity Screen */}

        <Tab.Screen name="Add Activity">

          {(props) => (

            <AddActivityScreen

              {...props}

              onAddActivity={addActivity}

              onUpdateActivity={updateActivity}

            />

          )}

        </Tab.Screen>


        {/* Monthly Reports Screen */}

        <Tab.Screen name="Reports">

          {(props) => (

            <MonthlyReportScreen

              {...props}

              activities={activities}

              completedActivities={completedActivities}

            />

          )}

        </Tab.Screen>

      </Tab.Navigator>

    </NavigationContainer>

  );

}


// Styles
const styles = StyleSheet.create({

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#555',
  },

});
