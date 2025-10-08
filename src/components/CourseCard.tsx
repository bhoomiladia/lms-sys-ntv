import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Star, Clock, Users, Play } from 'lucide-react-native';

interface CourseCardProps {
  course: any;
  viewMode?: 'grid' | 'list';
  onPress: () => void;
  onEnroll?: () => void;
  isEnrolled?: boolean;
  showProgress?: boolean;
}

export default function CourseCard({ 
  course, 
  viewMode = 'grid', 
  onPress, 
  onEnroll, 
  isEnrolled = false,
  showProgress = false 
}: CourseCardProps) {
  if (viewMode === 'list') {
    return (
      <TouchableOpacity onPress={onPress} className="bg-white rounded-xl p-4 shadow-sm mb-3">
        <View className="flex-row">
          <Image 
            source={{ uri: course.thumbnail }} 
            className="w-20 h-20 rounded-lg mr-4"
          />
          <View className="flex-1">
            <Text className="font-semibold text-gray-900 text-lg mb-1">{course.title}</Text>
            <Text className="text-gray-600 text-sm mb-2" numberOfLines={2}>
              {course.description}
            </Text>
            
            <View className="flex-row items-center space-x-4 mb-2">
              <View className="flex-row items-center">
                <Clock size={14} className="text-gray-400 mr-1" />
                <Text className="text-gray-500 text-xs">{course.duration}</Text>
              </View>
              <View className="flex-row items-center">
                <Users size={14} className="text-gray-400 mr-1" />
                <Text className="text-gray-500 text-xs">{course.students}</Text>
              </View>
              <View className="flex-row items-center">
                <Star size={14} className="text-yellow-400 mr-1" />
                <Text className="text-gray-500 text-xs">{course.rating}</Text>
              </View>
            </View>
            
            {!isEnrolled && onEnroll && (
              <TouchableOpacity 
                onPress={onEnroll}
                className="bg-primary-500 rounded-lg px-4 py-2 self-start"
              >
                <Text className="text-white font-medium text-sm">Enroll</Text>
              </TouchableOpacity>
            )}
            
            {isEnrolled && (
              <TouchableOpacity 
                onPress={onPress}
                className="bg-green-500 rounded-lg px-4 py-2 self-start flex-row items-center"
              >
                <Play size={14} className="text-white mr-1" />
                <Text className="text-white font-medium text-sm">Continue</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} className="bg-white rounded-xl shadow-sm">
      <Image 
        source={{ uri: course.thumbnail }} 
        className="w-full h-32 rounded-t-xl"
      />
      <View className="p-3">
        <Text className="font-semibold text-gray-900 mb-1" numberOfLines={2}>
          {course.title}
        </Text>
        <Text className="text-gray-600 text-xs mb-2" numberOfLines={2}>
          {course.description}
        </Text>
        
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            <Star size={12} className="text-yellow-400 mr-1" />
            <Text className="text-gray-500 text-xs">{course.rating}</Text>
          </View>
          <Text className={`text-xs font-medium px-2 py-1 rounded-full ${
            course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
            course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {course.level}
          </Text>
        </View>
        
        {!isEnrolled && onEnroll && (
          <TouchableOpacity 
            onPress={onEnroll}
            className="bg-primary-500 rounded-lg py-2 mt-2"
          >
            <Text className="text-white font-medium text-sm text-center">Enroll</Text>
          </TouchableOpacity>
        )}
        
        {isEnrolled && (
          <TouchableOpacity 
            onPress={onPress}
            className="bg-green-500 rounded-lg py-2 mt-2 flex-row items-center justify-center"
          >
            <Play size={14} className="text-white mr-1" />
            <Text className="text-white font-medium text-sm">Continue</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
}