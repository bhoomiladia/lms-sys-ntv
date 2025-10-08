import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useLMS } from '../context/LMSContext';
import { Play, Download, Share2, Clock, Users, Star, CheckCircle } from 'lucide-react-native';

export default function CourseDetailScreen({ route, navigation }: any) {
  const { courseId } = route.params;
  const { courses, enrolledCourses, progress, completeLesson } = useLMS();
  
  const course = courses.find(c => c.id === courseId);
  const isEnrolled = enrolledCourses.some(ec => ec.id === courseId);

  if (!course) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Course not found</Text>
      </View>
    );
  }

  const handleLessonPress = (lesson: any) => {
    if (lesson.type === 'video') {
      navigation.navigate('VideoPlayer', { 
        courseId: course.id, 
        lessonId: lesson.id,
        videoUrl: lesson.videoUrl,
        title: lesson.title
      });
    }
  };

  const handleQuizPress = (quiz: any) => {
    navigation.navigate('Quiz', { 
      courseId: course.id, 
      quizId: quiz.id,
      quiz: quiz
    });
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      {/* Course Header */}
      <View className="bg-white">
        <Image 
          source={{ uri: course.thumbnail }} 
          className="w-full h-48"
          resizeMode="cover"
        />
        <View className="p-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">{course.title}</Text>
          <Text className="text-gray-600 mb-4">{course.description}</Text>
          
          <View className="flex-row flex-wrap items-center gap-4 mb-4">
            <View className="flex-row items-center">
              <Clock size={16} className="text-gray-400 mr-1" />
              <Text className="text-gray-600 text-sm">{course.duration}</Text>
            </View>
            <View className="flex-row items-center">
              <Users size={16} className="text-gray-400 mr-1" />
              <Text className="text-gray-600 text-sm">{course.students} students</Text>
            </View>
            <View className="flex-row items-center">
              <Star size={16} className="text-yellow-400 mr-1" />
              <Text className="text-gray-600 text-sm">{course.rating}</Text>
            </View>
          </View>

          <Text className="text-gray-700 mb-2">Instructor: {course.instructor}</Text>
          <Text className={`text-sm font-medium px-3 py-1 rounded-full self-start ${
            course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
            course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {course.level}
          </Text>
        </View>
      </View>

      {/* Action Buttons */}
      {isEnrolled && (
        <View className="flex-row p-6 bg-white border-b border-gray-200">
          <TouchableOpacity className="flex-1 bg-primary-500 rounded-xl py-3 mx-1">
            <Text className="text-white font-semibold text-center">Continue Learning</Text>
          </TouchableOpacity>
          <TouchableOpacity className="w-12 h-12 border border-gray-300 rounded-xl items-center justify-center mx-1">
            <Download size={20} className="text-gray-600" />
          </TouchableOpacity>
          <TouchableOpacity className="w-12 h-12 border border-gray-300 rounded-xl items-center justify-center mx-1">
            <Share2 size={20} className="text-gray-600" />
          </TouchableOpacity>
        </View>
      )}

      {/* Curriculum */}
      <View className="p-6">
        <Text className="text-xl font-bold text-gray-900 mb-4">Curriculum</Text>
        
        {/* Lessons */}
        {course.lessons.map((lesson, index) => {
          const isCompleted = progress[course.id]?.[lesson.id]?.completed;
          
          return (
            <TouchableOpacity
              key={lesson.id}
              onPress={() => handleLessonPress(lesson)}
              className="flex-row items-center bg-white rounded-xl p-4 mb-3 shadow-sm"
            >
              <View className={`w-10 h-10 rounded-lg ${
                isCompleted ? 'bg-green-100' : 'bg-primary-100'
              } items-center justify-center mr-4`}>
                {isCompleted ? (
                  <CheckCircle size={20} className="text-green-600" />
                ) : (
                  <Play size={20} className="text-primary-600" />
                )}
              </View>
              
              <View className="flex-1">
                <Text className="font-medium text-gray-900">{lesson.title}</Text>
                <View className="flex-row items-center mt-1">
                  <Text className="text-gray-500 text-sm">{lesson.duration}</Text>
                  <Text className="text-gray-500 text-sm mx-2">•</Text>
                  <Text className="text-gray-500 text-sm capitalize">{lesson.type}</Text>
                </View>
              </View>
              
              {lesson.type === 'video' && (
                <TouchableOpacity 
                  onPress={() => navigation.navigate('VideoPlayer', { 
                    courseId: course.id, 
                    lessonId: lesson.id,
                    videoUrl: lesson.videoUrl,
                    title: lesson.title
                  })}
                  className="bg-primary-500 rounded-lg px-3 py-1"
                >
                  <Text className="text-white text-sm font-medium">Watch</Text>
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Quizzes */}
        {course.quizzes.map((quiz, index) => (
          <TouchableOpacity
            key={quiz.id}
            onPress={() => handleQuizPress(quiz)}
            className="flex-row items-center bg-white rounded-xl p-4 mb-3 shadow-sm border-l-4 border-yellow-400"
          >
            <View className="w-10 h-10 rounded-lg bg-yellow-100 items-center justify-center mr-4">
              <Text className="font-bold text-yellow-600">Q</Text>
            </View>
            
            <View className="flex-1">
              <Text className="font-medium text-gray-900">{quiz.title}</Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-gray-500 text-sm">{quiz.questions} questions</Text>
                <Text className="text-gray-500 text-sm mx-2">•</Text>
                <Text className="text-gray-500 text-sm">{quiz.duration} min</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              onPress={() => handleQuizPress(quiz)}
              className="bg-yellow-500 rounded-lg px-3 py-1"
            >
              <Text className="text-white text-sm font-medium">Start</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}