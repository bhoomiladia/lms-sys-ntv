import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLMS } from '../context/LMSContext';
import CourseCard from '../components/CourseCard';
import ProgressCard from '../components/ProgressCard';
import { Play, BookOpen, Award, TrendingUp } from 'lucide-react-native';

export default function HomeScreen({ navigation }: any) {
  const { enrolledCourses, progress } = useLMS();

  const stats = [
    { icon: BookOpen, label: 'Courses', value: enrolledCourses.length.toString(), color: 'blue' },
    { icon: Play, label: 'Lessons', value: '12', color: 'green' },
    { icon: Award, label: 'Completed', value: '8', color: 'purple' },
    { icon: TrendingUp, label: 'Progress', value: '75%', color: 'orange' },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        {/* Welcome Section */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Welcome back!</Text>
          <Text className="text-gray-600 mt-1">Continue your learning journey</Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap justify-between mb-6">
          {stats.map((stat, index) => (
            <View key={index} className="w-[48%] bg-white rounded-xl p-4 mb-4 shadow-sm">
              <View className={`w-12 h-12 rounded-lg bg-${stat.color}-100 items-center justify-center mb-2`}>
                <stat.icon size={24} className={`text-${stat.color}-600`} />
              </View>
              <Text className="text-2xl font-bold text-gray-900">{stat.value}</Text>
              <Text className="text-gray-600 text-sm">{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Continue Learning */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold text-gray-900">Continue Learning</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Courses')}>
              <Text className="text-primary-600 font-semibold">See All</Text>
            </TouchableOpacity>
          </View>
          {enrolledCourses.slice(0, 2).map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onPress={() => navigation.navigate('CourseDetail', { courseId: course.id })}
              showProgress
            />
          ))}
        </View>

        {/* Recent Progress */}
        <ProgressCard />
      </View>
    </ScrollView>
  );
}