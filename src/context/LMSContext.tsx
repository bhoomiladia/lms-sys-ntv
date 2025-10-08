import React, { createContext, useContext, useState, useEffect } from 'react';
import { Course,UserProgress,ForumPost,Quiz } from '@/types';
interface LMSContextType {
  user: any;
  courses: Course[];
  enrolledCourses: Course[];
  progress: UserProgress;
  forumPosts: ForumPost[];
  loading: boolean;
  enrollInCourse: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  submitQuiz: (courseId: string, quizId: string, answers: any) => void;
  downloadNotes: (courseId: string, lessonId: string) => Promise<void>;
  shareContent: (content: string, type: 'video' | 'notes') => void;
}

const LMSContext = createContext<LMSContextType | undefined>(undefined);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [progress, setProgress] = useState<UserProgress>({});
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data initialization
  useEffect(() => {
    initializeData();
  }, []);

  const initializeData = async () => {
    // Simulate API call
    setTimeout(() => {
      setCourses(mockCourses);
      setEnrolledCourses(mockCourses.slice(0, 2));
      setProgress(mockProgress);
      setForumPosts(mockForumPosts);
      setLoading(false);
    }, 1000);
  };

  const enrollInCourse = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (course && !enrolledCourses.find(ec => ec.id === courseId)) {
      setEnrolledCourses(prev => [...prev, course]);
    }
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      [courseId]: {
        ...prev[courseId],
        [lessonId]: { completed: true, timestamp: new Date().toISOString() }
      }
    }));
  };

  const submitQuiz = (courseId: string, quizId: string, answers: any) => {
    // Handle quiz submission
    console.log('Quiz submitted:', { courseId, quizId, answers });
  };

  const downloadNotes = async (courseId: string, lessonId: string) => {
    // Implement download functionality
    console.log('Downloading notes...');
  };

  const shareContent = (content: string, type: 'video' | 'notes') => {
    // Implement sharing functionality
    console.log('Sharing content:', { content, type });
  };

  return (
    <LMSContext.Provider value={{
      user,
      courses,
      enrolledCourses,
      progress,
      forumPosts,
      loading,
      enrollInCourse,
      completeLesson,
      submitQuiz,
      downloadNotes,
      shareContent,
    }}>
      {children}
    </LMSContext.Provider>
  );
};

export const useLMS = () => {
  const context = useContext(LMSContext);
  if (context === undefined) {
    throw new Error('useLMS must be used within an LMSProvider');
  }
  return context;
};

// Mock data
const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Advanced Mathematics',
    description: 'Learn advanced mathematical concepts and applications',
    instructor: 'Dr. Sarah Johnson',
    thumbnail: 'https://picsum.photos/300/200?math',
    duration: '12 hours',
    level: 'Advanced',
    rating: 4.8,
    students: 1250,
    lessons: [
      {
        id: '1-1',
        title: 'Calculus Fundamentals',
        type: 'video',
        duration: '45 min',
        videoUrl: 'https://example.com/video1.mp4',
        notes: 'Basic concepts of differential calculus...',
        completed: false
      }
    ],
    quizzes: [
      {
        id: 'quiz-1',
        title: 'Chapter 1 Assessment',
        questions: 10,
        duration: 30
      }
    ]
  }
];

const mockProgress = {
  '1': {
    '1-1': { completed: false, timestamp: '' }
  }
};
  const mockForumPosts: ForumPost[] = [
    {
      id: '1',
      title: 'Best calculus resources?',
      content: 'What are the best resources to learn calculus?',
      author: 'Alice',
      timestamp: '2025-10-03',
      upvotes: 10,
      replies: 2,
      category: 'math'
    },
    {
      id: '2',
      title: 'Science fair ideas',
      content: 'Need help with innovative science fair ideas!',
      author: 'Bob',
      timestamp: '2025-10-02',
      upvotes: 7,
      replies: 3,
      category: 'science'
    }
  ];
  