import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Home, BookOpen, BarChart3, Users, User } from 'lucide-react-native';

import HomeScreen from '../screens/HomeScreen';
import CoursesScreen from '../screens/CoursesScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ForumScreen from '../screens/ForumScreen';
import {ProfileScreenStack, ProfileScreenTab }from '../screens/ProfileScreen';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import VideoPlayerScreen from '../screens/VideoPlayerScreen';
import QuizScreen from '../screens/QuizScreen';


// --------------------
// Param Lists
// --------------------
export type RootStackParamList = {
  Main: undefined;
  Profile: { userId: string } | undefined;
  CourseDetail: undefined;
  VideoPlayer: undefined;
  Quiz: undefined;
};

export type TabParamList = {
  Home: undefined;
  Courses: undefined;
  Progress: undefined;
  Forum: undefined;
  Profile: undefined;
};

// --------------------
// Bottom Tabs
// --------------------
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Courses"
        component={CoursesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{
          tabBarIcon: ({ color, size }) => <BarChart3 color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Forum"
        component={ForumScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Users color={color} size={size} />,
        }}
      />
 <Tab.Screen
  name="Profile"
  component={ProfileScreenTab} // Tab version, no params
  options={{
    tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
  }}
/>
    </Tab.Navigator>
  );
}

// --------------------
// Root Stack
// --------------------
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
     <Stack.Screen
  name="Profile"
  component={ProfileScreenStack} // Stack version, can pass params
  options={{ title: 'Profile' }}
/>
      <Stack.Screen
        name="CourseDetail"
        component={CourseDetailScreen}
        options={{ title: 'Course Details' }}
      />
      <Stack.Screen
        name="VideoPlayer"
        component={VideoPlayerScreen}
        options={{ title: 'Video Lesson' }}
      />
      <Stack.Screen
        name="Quiz"
        component={QuizScreen}
        options={{ title: 'Quiz' }}
      />
    </Stack.Navigator>
  );
}
