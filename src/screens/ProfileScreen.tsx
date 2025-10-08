import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { RootStackParamList, TabParamList } from '../navigation/AppNavigator';

// Props for Stack
type StackProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;

// Props for Tab
type TabProps = BottomTabScreenProps<TabParamList, 'Profile'>;

// Stack Profile Screen
export function ProfileScreenStack({ navigation, route }: StackProps) {
  const { userId } = route.params ?? { userId: 'Guest' };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold mb-4">Profile Screen (Stack)</Text>
      <Text className="text-lg mb-4">User ID: {userId}</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
      <Button title="Go to Home" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}

// Tab Profile Screen
export function ProfileScreenTab({ navigation }: TabProps) {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-2xl font-bold mb-4">Profile Screen (Tab)</Text>
      <Text className="text-lg mb-4">User ID: Guest</Text>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
      <Button title="Go to Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
}
