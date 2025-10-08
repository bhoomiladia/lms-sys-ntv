import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useLMS } from '../context/LMSContext';
import { Clock, CheckCircle, XCircle } from 'lucide-react-native';

export default function QuizScreen({ route, navigation }: any) {
  const { courseId, quizId, quiz } = route.params;
  const { submitQuiz } = useLMS();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [timeLeft, setTimeLeft] = useState(quiz.duration * 60); // Convert to seconds

  const questions = quiz.questionsList || [];

  const handleAnswerSelect = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    submitQuiz(courseId, quizId, answers);
    Alert.alert(
      'Quiz Submitted!',
      'Your answers have been submitted successfully.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const currentQ = questions[currentQuestion];

  if (!currentQ) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>No questions available</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white p-6 shadow-sm">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-xl font-bold text-gray-900">{quiz.title}</Text>
          <View className="flex-row items-center bg-red-100 rounded-full px-3 py-1">
            <Clock size={16} className="text-red-600 mr-1" />
            <Text className="text-red-600 font-medium">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</Text>
          </View>
        </View>
        
        <View className="flex-row justify-between items-center">
          <Text className="text-gray-600">
            Question {currentQuestion + 1} of {questions.length}
          </Text>
          <View className="flex-row space-x-1">
            {questions.map((q: { id: string }, index: number) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentQuestion ? 'bg-primary-500' :
                  answers[questions[index].id] ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </View>
        </View>
      </View>

      {/* Question */}
      <ScrollView className="flex-1 p-6">
        <View className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <Text className="text-lg font-medium text-gray-900 mb-4">
            {currentQ.question}
          </Text>

          {/* Multiple Choice Options */}
          {currentQ.options?.map((option: string, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => handleAnswerSelect(currentQ.id, option)}
              className={`flex-row items-center p-4 rounded-lg mb-3 border-2 ${
                answers[currentQ.id] === option 
                  ? 'border-primary-500 bg-primary-50' 
                  : 'border-gray-200 bg-white'
              }`}
            >
              <View className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${
                answers[currentQ.id] === option 
                  ? 'border-primary-500 bg-primary-500' 
                  : 'border-gray-300'
              }`}>
                {answers[currentQ.id] === option && (
                  <CheckCircle size={14} className="text-white" />
                )}
              </View>
              <Text className="text-gray-900 flex-1">{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Explanation (if available) */}
        {currentQ.explanation && (
          <View className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <Text className="text-blue-800 text-sm">{currentQ.explanation}</Text>
          </View>
        )}
      </ScrollView>

      {/* Navigation Buttons */}
      <View className="flex-row justify-between p-6 bg-white border-t border-gray-200">
        <TouchableOpacity
          onPress={handlePrevious}
          disabled={currentQuestion === 0}
          className={`px-6 py-3 rounded-lg ${
            currentQuestion === 0 ? 'bg-gray-100' : 'bg-primary-500'
          }`}
        >
          <Text className={currentQuestion === 0 ? 'text-gray-400' : 'text-white'}>
            Previous
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleNext}
          className="bg-primary-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-medium">
            {currentQuestion === questions.length - 1 ? 'Submit' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}