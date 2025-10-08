export interface Course {
    id: string;
    title: string;
    description: string;
    instructor: string;
    thumbnail: string;
    duration: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    rating: number;
    students: number;
    lessons: Lesson[];
    quizzes: Quiz[];
  }
  
  export interface Lesson {
    id: string;
    title: string;
    type: 'video' | 'text' | 'quiz';
    duration: string;
    videoUrl?: string;
    notes?: string;
    content?: string;
    completed: boolean;
  }
  
  export interface Quiz {
    id: string;
    title: string;
    questions: number;
    duration: number;
    questionsList?: QuizQuestion[];
  }
  
  export interface QuizQuestion {
    id: string;
    question: string;
    type: 'multiple-choice' | 'true-false' | 'text';
    options?: string[];
    correctAnswer: string;
    explanation?: string;
  }
  
  export interface ForumPost {
    id: string;
    title: string;
    content: string;
    author: string;
    timestamp: string;
    replies: number;
    upvotes: number;
    category: 'math' | 'science' | 'programming' | 'general' | 'other';
  }
  
  export interface UserProgress {
    [courseId: string]: {
      [lessonId: string]: {
        completed: boolean;
        timestamp: string;
        score?: number;
      };
    };
  }