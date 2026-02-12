import AsyncStorage from '@react-native-async-storage/async-storage';

export type Category = 'zeroG' | 'cardio' | 'mobility';
export type Intensity = 'Low' | 'Medium' | 'High';
export type FocusLevel = 'Poor' | 'Fair' | 'Good' | 'Excellent';

export interface TrainingSession {
  id: string;
  workoutId: string;
  workoutName: string;
  category: Category;
  duration: number; // in minutes
  date: string; // ISO date string
  completed: boolean;
  intensity: Intensity;
}

export interface WeeklyStats {
  weekStart: string; // ISO date string
  totalTime: number; // in minutes
  completedSessions: number;
  targetSessions: number;
  focusLevel: FocusLevel;
  nextTarget: string;
}

export interface TrainingProgress {
  missionActive: boolean;
  missionProgress: number; // percentage 0-100
  currentWeek: WeeklyStats;
  pastWeeks: WeeklyStats[]; // History of previous weeks
  trainingHistory: TrainingSession[];
  lastRestDay?: string; // ISO date string
}

const STORAGE_KEY = '@training_data';

const getWeekStart = (date: Date = new Date()): string => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  const weekStart = new Date(d.setDate(diff));
  weekStart.setHours(0, 0, 0, 0);
  return weekStart.toISOString();
};

const getCurrentWeekStart = (): string => {
  return getWeekStart();
};

export const TrainingManager = {
  async getTrainingData(): Promise<TrainingProgress | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      if (data) {
        return JSON.parse(data) as TrainingProgress;
      }
      return null;
    } catch (error) {
      console.error('Error getting training data:', error);
      return null;
    }
  },

  async initializeTrainingData(): Promise<TrainingProgress> {
    const weekStart = getCurrentWeekStart();
    const defaultData: TrainingProgress = {
      missionActive: true,
      missionProgress: 0,
      currentWeek: {
        weekStart,
        totalTime: 0,
        completedSessions: 0,
        targetSessions: 7,
        focusLevel: 'Good',
        nextTarget: 'Complete your first training session',
      },
      pastWeeks: [],
      trainingHistory: [],
    };

    await this.saveTrainingData(defaultData);
    return defaultData;
  },

  async saveTrainingData(data: TrainingProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving training data:', error);
    }
  },

  async getOrInitializeTrainingData(): Promise<TrainingProgress> {
    const data = await this.getTrainingData();
    if (!data) {
      return await this.initializeTrainingData();
    }

    // Check if we need to reset weekly stats
    const currentWeekStart = getCurrentWeekStart();
    if (data.currentWeek.weekStart !== currentWeekStart) {
      // New week - save current week to pastWeeks and reset weekly stats
      const pastWeeks = data.pastWeeks || [];
      const updatedPastWeeks = [...pastWeeks, data.currentWeek];
      
      // Keep only last 12 weeks of history to avoid storage bloat
      const maxWeeks = 12;
      const trimmedPastWeeks = updatedPastWeeks.slice(-maxWeeks);
      
      const newData: TrainingProgress = {
        ...data,
        missionProgress: 0,
        currentWeek: {
          weekStart: currentWeekStart,
          totalTime: 0,
          completedSessions: 0,
          targetSessions: 7,
          focusLevel: 'Good',
          nextTarget: 'Complete your first training session',
        },
        pastWeeks: trimmedPastWeeks,
      };
      await this.saveTrainingData(newData);
      return newData;
    }
    
    // Ensure pastWeeks exists for backward compatibility
    if (!data.pastWeeks) {
      const updatedData: TrainingProgress = {
        ...data,
        pastWeeks: [],
      };
      await this.saveTrainingData(updatedData);
      return updatedData;
    }

    return data;
  },

  async addTrainingSession(session: Omit<TrainingSession, 'id' | 'date'>): Promise<TrainingProgress> {
    const data = await this.getOrInitializeTrainingData();
    
    const newSession: TrainingSession = {
      ...session,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };

    const updatedHistory = [...data.trainingHistory, newSession];
    
    // Update weekly stats
    const weekStart = getCurrentWeekStart();
    const weekSessions = updatedHistory.filter(
      (s) => s.completed && getWeekStart(new Date(s.date)) === weekStart
    );

    const weeklyTime = weekSessions.reduce((sum, s) => sum + s.duration, 0);
    const completedCount = weekSessions.length;
    
    // Calculate mission progress
    const missionProgress = Math.min(
      Math.round((completedCount / data.currentWeek.targetSessions) * 100),
      100
    );

    // Determine focus level based on consistency
    let focusLevel: FocusLevel = 'Good';
    if (completedCount >= data.currentWeek.targetSessions) {
      focusLevel = 'Excellent';
    } else if (completedCount >= data.currentWeek.targetSessions * 0.7) {
      focusLevel = 'Good';
    } else if (completedCount >= data.currentWeek.targetSessions * 0.5) {
      focusLevel = 'Fair';
    } else {
      focusLevel = 'Poor';
    }

    // Generate next target
    const remaining = data.currentWeek.targetSessions - completedCount;
    let nextTarget = 'Mission complete!';
    if (remaining > 0) {
      nextTarget = `Complete ${remaining} more session${remaining > 1 ? 's' : ''}`;
    }

    const updatedData: TrainingProgress = {
      ...data,
      missionProgress,
      currentWeek: {
        weekStart,
        totalTime: weeklyTime,
        completedSessions: completedCount,
        targetSessions: data.currentWeek.targetSessions,
        focusLevel,
        nextTarget,
      },
      trainingHistory: updatedHistory,
    };

    await this.saveTrainingData(updatedData);
    return updatedData;
  },

  async setMissionActive(active: boolean): Promise<TrainingProgress> {
    const data = await this.getOrInitializeTrainingData();
    const updatedData: TrainingProgress = {
      ...data,
      missionActive: active,
      lastRestDay: active ? undefined : new Date().toISOString(),
    };
    await this.saveTrainingData(updatedData);
    return updatedData;
  },

  async getWeeklyStats(): Promise<WeeklyStats> {
    const data = await this.getOrInitializeTrainingData();
    return data.currentWeek;
  },

  async getTrainingHistory(): Promise<TrainingSession[]> {
    const data = await this.getOrInitializeTrainingData();
    return data.trainingHistory;
  },

  async getTrainingHistoryByCategory(category: Category): Promise<TrainingSession[]> {
    const history = await this.getTrainingHistory();
    return history.filter((s) => s.category === category && s.completed);
  },

  formatTime(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  },
};

