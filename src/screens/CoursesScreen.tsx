import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { useLMS } from '../context/LMSContext';
import CourseCard from '../components/CourseCard';
import { Search, Filter, Grid, List } from 'lucide-react-native';

export default function CoursesScreen({ navigation }: any) {
  const { courses, enrolledCourses, enrollInCourse } = useLMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState<'all' | 'enrolled' | 'available'>('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filter === 'enrolled') {
      return enrolledCourses.some(ec => ec.id === course.id) && matchesSearch;
    } else if (filter === 'available') {
      return !enrolledCourses.some(ec => ec.id === course.id) && matchesSearch;
    }
    return matchesSearch;
  });

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900">Courses</Text>
        <Text className="text-gray-600 mt-1">Explore available courses</Text>
      </View>

      {/* Search and Filters */}
      <View className="px-6 mb-4">
        <View className="flex-row items-center bg-white rounded-xl px-4 py-3 shadow-sm">
          <Search size={20} className="text-gray-400 mr-3" />
          <TextInput
            placeholder="Search courses..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 text-gray-900"
          />
        </View>

        <View className="flex-row justify-between items-center mt-4">
          <View className="flex-row space-x-2">
            {['all', 'enrolled', 'available'].map((filterType) => (
              <TouchableOpacity
                key={filterType}
                onPress={() => setFilter(filterType as any)}
                className={`px-4 py-2 rounded-full ${
                  filter === filterType ? 'bg-primary-500' : 'bg-gray-200'
                }`}
              >
                <Text className={`font-medium ${
                  filter === filterType ? 'text-white' : 'text-gray-700'
                }`}>
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View className="flex-row bg-white rounded-lg p-1">
            <TouchableOpacity
              onPress={() => setViewMode('grid')}
              className={`p-2 rounded ${viewMode === 'grid' ? 'bg-primary-500' : ''}`}
            >
              <Grid size={18} className={viewMode === 'grid' ? 'text-white' : 'text-gray-600'} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setViewMode('list')}
              className={`p-2 rounded ${viewMode === 'list' ? 'bg-primary-500' : ''}`}
            >
              <List size={18} className={viewMode === 'list' ? 'text-white' : 'text-gray-600'} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Courses List */}
      <ScrollView className="flex-1 px-6">
        <View className={viewMode === 'grid' ? 'flex-row flex-wrap justify-between' : ''}>
          {filteredCourses.map(course => (
            <View key={course.id} className={viewMode === 'grid' ? 'w-[48%] mb-4' : 'mb-4'}>
              <CourseCard
                course={course}
                viewMode={viewMode}
                onPress={() => navigation.navigate('CourseDetail', { courseId: course.id })}
                onEnroll={() => enrollInCourse(course.id)}
                isEnrolled={enrolledCourses.some(ec => ec.id === course.id)}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}