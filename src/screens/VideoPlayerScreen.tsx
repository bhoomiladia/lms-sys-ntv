import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { useLMS } from '../context/LMSContext';
import { Play, Pause, SkipBack, SkipForward, Download, Share2, CheckCircle } from 'lucide-react-native';
import * as Sharing from 'expo-sharing';

export default function VideoPlayerScreen({ route, navigation }: any) {
  const { courseId, lessonId, videoUrl, title } = route.params;
  const { completeLesson, downloadNotes, shareContent } = useLMS();
  const videoRef = useRef<Video>(null);
  const [status, setStatus] = useState<any>({});
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPause = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleComplete = async () => {
    completeLesson(courseId, lessonId);
    Alert.alert('Lesson Completed!', 'You have successfully completed this lesson.');
  };

  const handleShare = async () => {
    shareContent(videoUrl, 'video');
  };

  const handleDownloadNotes = async () => {
    await downloadNotes(courseId, lessonId);
    Alert.alert('Notes Downloaded', 'The lesson notes have been downloaded successfully.');
  };

  return (
    <View className="flex-1 bg-black">
      {/* Video Player */}
      <View className="flex-1 justify-center">
        <Video
          ref={videoRef}
          source={{ uri: videoUrl }}
          resizeMode={ResizeMode.CONTAIN}
          useNativeControls
          onPlaybackStatusUpdate={setStatus}
          className="w-full h-64"
        />
      </View>

      {/* Video Controls */}
      <View className="bg-gray-900 p-6">
        <Text className="text-white text-xl font-bold mb-2">{title}</Text>
        
        <View className="flex-row justify-center items-center space-x-8 mb-4">
          <TouchableOpacity className="p-3">
            <SkipBack size={24} className="text-white" />
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handlePlayPause}
            className="bg-primary-500 rounded-full p-4"
          >
            {isPlaying ? (
              <Pause size={24} className="text-white" />
            ) : (
              <Play size={24} className="text-white" />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity className="p-3">
            <SkipForward size={24} className="text-white" />
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View className="flex-row justify-between">
          <TouchableOpacity 
            onPress={handleDownloadNotes}
            className="flex-row items-center bg-gray-800 rounded-lg px-4 py-2"
          >
            <Download size={20} className="text-white mr-2" />
            <Text className="text-white font-medium">Notes</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleShare}
            className="flex-row items-center bg-gray-800 rounded-lg px-4 py-2"
          >
            <Share2 size={20} className="text-white mr-2" />
            <Text className="text-white font-medium">Share</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleComplete}
            className="flex-row items-center bg-green-600 rounded-lg px-4 py-2"
          >
            <CheckCircle size={20} className="text-white mr-2" />
            <Text className="text-white font-medium">Complete</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Lesson Notes */}
      <ScrollView className="flex-1 bg-white p-6">
        <Text className="text-lg font-bold text-gray-900 mb-4">Lesson Notes</Text>
        <Text className="text-gray-700 leading-6">
          This is where the lesson notes and mathematical content would be displayed.
          The system supports LaTeX rendering for mathematical formulas and symbols.
        </Text>
        
        {/* Example Math Content */}
        <View className="bg-gray-50 rounded-lg p-4 mt-4">
          <Text className="text-gray-700 font-mono">
            Example formula: ∫₀¹ x² dx = ⅓
          </Text>
          <Text className="text-gray-700 font-mono mt-2">
            Quadratic formula: x = [-b ± √(b² - 4ac)] / 2a
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}