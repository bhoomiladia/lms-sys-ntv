import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useLMS } from '../context/LMSContext';
import { TrendingUp, Award, Clock, Target } from 'lucide-react-native';

export default function ProgressScreen() {
  const { enrolledCourses, progress } = useLMS();

  const calculateOverallProgress = () => {
    let totalLessons = 0;
    let completedLessons = 0;

    enrolledCourses.forEach(course => {
      course.lessons.forEach(lesson => {
        totalLessons++;
        if (progress[course.id]?.[lesson.id]?.completed) {
          completedLessons++;
        }
      });
    });

    return totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  };

  const overallProgress = calculateOverallProgress();

  const stats = [
    {
      icon: TrendingUp,
      label: 'Overall Progress',
      value: `${overallProgress}%`,
      color: 'blue',
      description: 'Course completion rate'
    },
    {
      icon: Award,
      label: 'Courses Enrolled',
      value: enrolledCourses.length.toString(),
      color: 'green',
      description: 'Active courses'
    },
    {
      icon: Clock,
      label: 'Study Time',
      value: '24h 30m',
      color: 'purple',
      description: 'Total learning time'
    },
    {
      icon: Target,
      label: 'Current Streak',
      value: '7 days',
      color: 'orange',
      description: 'Consecutive learning days'
    }
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        {/* Progress Overview */}
        <Text className="text-2xl font-bold text-gray-900 mb-6">Learning Progress</Text>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap justify-between mb-8">
          {stats.map((stat, index) => (
            <View key={index} className="w-[48%] bg-white rounded-xl p-4 mb-4 shadow-sm">
              <View className={`w-12 h-12 rounded-lg bg-${stat.color}-100 items-center justify-center mb-3`}>
                <stat.icon size={24} className={`text-${stat.color}-600`} />
              </View>
              <Text className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</Text>
              <Text className="text-gray-900 font-medium mb-1">{stat.label}</Text>
              <Text className="text-gray-500 text-sm">{stat.description}</Text>
            </View>
          ))}
        </View>

        {/* Course Progress */}
        <View className="bg-white rounded-xl p-6 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-4">Course Progress</Text>
          
          {enrolledCourses.map(course => {
            const courseProgress = progress[course.id] || {};
            const completedLessons = course.lessons.filter(lesson => 
              courseProgress[lesson.id]?.completed
            ).length;
            const progressPercentage = Math.round((completedLessons / course.lessons.length) * 100);

            return (
              <View key={course.id} className="mb-6 last:mb-0">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="font-medium text-gray-900">{course.title}</Text>
                  <Text className="text-primary-600 font-semibold">{progressPercentage}%</Text>
                </View>
                
                <View className="w-full bg-gray-200 rounded-full h-2">
                  <View 
                    className="bg-primary-500 h-2 rounded-full" 
                    style={{ width: `${progressPercentage}%` }}
                  />
                </View>
                
                <Text className="text-gray-500 text-sm mt-1">
                  {completedLessons} of {course.lessons.length} lessons completed
                </Text>
              </View>
            );
          })}

          {enrolledCourses.length === 0 && (
            <View className="items-center py-8">
              <Text className="text-gray-500 text-center">
                No courses enrolled yet.{'\n'}
                Start by enrolling in a course from the Courses tab.
              </Text>
            </View>
          )}
        </View>

        {/* Recent Activity */}
        <View className="bg-white rounded-xl p-6 mt-6 shadow-sm">
          <Text className="text-xl font-bold text-gray-900 mb-4">Recent Activity</Text>
          
          <View className="space-y-4">
            {enrolledCourses.slice(0, 3).map(course => (
              <View key={course.id} className="flex-row items-center">
                <View className="w-10 h-10 bg-primary-100 rounded-lg items-center justify-center mr-3">
                  <TrendingUp size={20} className="text-primary-600" />
                </View>
                <View className="flex-1">
                  <Text className="font-medium text-gray-900">{course.title}</Text>
                  <Text className="text-gray-500 text-sm">Last studied 2 hours ago</Text>
                </View>
                <View className="bg-green-100 rounded-full px-2 py-1">
                  <Text className="text-green-800 text-xs font-medium">Active</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}