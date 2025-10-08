import React from 'react';
import { View, Text } from 'react-native';
import { TrendingUp, Target, Calendar } from 'lucide-react-native';

export default function ProgressCard() {
  const weeklyProgress = [
    { day: 'Mon', progress: 80 },
    { day: 'Tue', progress: 60 },
    { day: 'Wed', progress: 90 },
    { day: 'Thu', progress: 70 },
    { day: 'Fri', progress: 85 },
    { day: 'Sat', progress: 50 },
    { day: 'Sun', progress: 30 },
  ];

  return (
    <View className="bg-white rounded-xl p-6 shadow-sm">
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-xl font-bold text-gray-900">Weekly Progress</Text>
        <View className="flex-row items-center bg-primary-100 rounded-full px-3 py-1">
          <TrendingUp size={16} className="text-primary-600 mr-1" />
          <Text className="text-primary-600 font-medium">+12%</Text>
        </View>
      </View>

      {/* Progress Bars */}
      <View className="flex-row justify-between items-end mb-6">
        {weeklyProgress.map((day, index) => (
          <View key={index} className="items-center">
            <View className="w-6 h-20 bg-gray-100 rounded-full justify-end">
              <View 
                className="bg-primary-500 rounded-full"
                style={{ height: `${day.progress}%` }}
              />
            </View>
            <Text className="text-gray-500 text-xs mt-2">{day.day}</Text>
          </View>
        ))}
      </View>

      {/* Stats */}
      <View className="flex-row justify-between">
        <View className="items-center">
          <Target size={20} className="text-green-500 mb-1" />
          <Text className="font-bold text-gray-900">15</Text>
          <Text className="text-gray-500 text-xs">Goals Set</Text>
        </View>
        <View className="items-center">
          <Calendar size={20} className="text-blue-500 mb-1" />
          <Text className="font-bold text-gray-900">7</Text>
          <Text className="text-gray-500 text-xs">Active Days</Text>
        </View>
        <View className="items-center">
          <TrendingUp size={20} className="text-purple-500 mb-1" />
          <Text className="font-bold text-gray-900">75%</Text>
          <Text className="text-gray-500 text-xs">Completion</Text>
        </View>
      </View>
    </View>
  );
}