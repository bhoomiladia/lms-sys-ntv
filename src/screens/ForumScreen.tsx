import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useLMS } from '../context/LMSContext';
import { Search, MessageSquare, ThumbsUp, Clock, User } from 'lucide-react-native';

export default function ForumScreen() {
  const { forumPosts } = useLMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'math', name: 'Mathematics' },
    { id: 'science', name: 'Science' },
    { id: 'programming', name: 'Programming' },
    { id: 'general', name: 'General' },
  ];

  const filteredPosts = forumPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const ForumPostCard = ({ post }: { post: any }) => (
    <TouchableOpacity className="bg-white rounded-xl p-4 mb-3 shadow-sm">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="font-semibold text-gray-900 flex-1 mr-2">{post.title}</Text>
        <View className="bg-primary-100 rounded-full px-2 py-1">
          <Text className="text-primary-700 text-xs font-medium">{post.category}</Text>
        </View>
      </View>
      
      <Text className="text-gray-600 text-sm mb-3" numberOfLines={2}>
        {post.content}
      </Text>
      
      <View className="flex-row justify-between items-center">
        <View className="flex-row items-center">
          <User size={14} className="text-gray-400 mr-1" />
          <Text className="text-gray-500 text-xs mr-4">{post.author}</Text>
          <Clock size={14} className="text-gray-400 mr-1" />
          <Text className="text-gray-500 text-xs">{post.timestamp}</Text>
        </View>
        
        <View className="flex-row items-center space-x-4">
          <View className="flex-row items-center">
            <ThumbsUp size={14} className="text-gray-400 mr-1" />
            <Text className="text-gray-500 text-xs">{post.upvotes}</Text>
          </View>
          <View className="flex-row items-center">
            <MessageSquare size={14} className="text-gray-400 mr-1" />
            <Text className="text-gray-500 text-xs">{post.replies}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-900">Discussion Forum</Text>
        <Text className="text-gray-600 mt-1">Connect with other learners</Text>
      </View>

      {/* Search */}
      <View className="px-6 mb-4">
        <View className="flex-row items-center bg-white rounded-xl px-4 py-3 shadow-sm">
          <Search size={20} className="text-gray-400 mr-3" />
          <TextInput
            placeholder="Search discussions..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 text-gray-900"
          />
        </View>
      </View>

      {/* Categories */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        className="px-6 mb-4"
      >
        <View className="flex-row space-x-2">
          {categories.map(category => (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full ${
                selectedCategory === category.id ? 'bg-primary-500' : 'bg-white'
              } shadow-sm`}
            >
              <Text className={
                selectedCategory === category.id ? 'text-white font-medium' : 'text-gray-700'
              }>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* New Post Button */}
      <TouchableOpacity className="mx-6 mb-4 bg-primary-500 rounded-xl py-4 shadow-sm">
        <Text className="text-white font-semibold text-center">Start New Discussion</Text>
      </TouchableOpacity>

      {/* Posts List */}
      <FlatList
        data={filteredPosts}
        renderItem={({ item }) => <ForumPostCard post={item} />}
        keyExtractor={item => item.id}
        className="px-6"
        ListEmptyComponent={
          <View className="items-center py-12">
            <MessageSquare size={48} className="text-gray-300 mb-3" />
            <Text className="text-gray-500 text-center">
              No discussions found.{'\n'}
              Start the first discussion in this category!
            </Text>
          </View>
        }
      />
    </View>
  );
}