import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';
import {
  TrainingManager,
  Category,
  TrainingProgress,
  WeeklyStats,
} from '../store/TrainingManager';
import { ClockIcon } from '../components/icons/ClockIcon';
import { ChangeIcon } from '../components/icons/ChangeIcon';
import { FireIcon } from '../components/icons/FireIcon';
import { GraphicIcon } from '../components/icons/GraphicIcon';
import { TrainingIcon } from '../components/icons/TrainingIcon';
import { LessonsIcon } from '../components/icons/LessonsIcon';
import { GoalIcon } from '../components/icons/GoalIcon';

type Workout = {
  id: string;
  name: string;
  description: string;
  duration: string;
  setsReps: string;
  intensity: 'Low' | 'Medium' | 'High';
  category: Category;
};

export default function TrainingScreen() {
  const [activeCategory, setActiveCategory] = useState<Category>('zeroG');
  const [trainingData, setTrainingData] = useState<TrainingProgress | null>(null);
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrainingData();
  }, []);

  const loadTrainingData = async () => {
    try {
      const data = await TrainingManager.getOrInitializeTrainingData();
      const stats = await TrainingManager.getWeeklyStats();
      setTrainingData(data);
      setWeeklyStats(stats);
    } catch (error) {
      console.error('Error loading training data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStartTraining = async (workout: Workout) => {
    try {
      const durationMatch = workout.duration.match(/(\d+)/);
      const duration = durationMatch ? parseInt(durationMatch[1], 10) : 20;

      await TrainingManager.addTrainingSession({
        workoutId: workout.id,
        workoutName: workout.name,
        category: workout.category,
        duration,
        completed: true,
        intensity: workout.intensity,
      });

      await loadTrainingData();
    } catch (error) {
      console.error('Error starting training:', error);
    }
  };

  const missionActive = trainingData?.missionActive ?? true;
  const missionProgress = trainingData?.missionProgress ?? 0;

  const workouts: Workout[] = [
    {
      id: '1',
      name: 'Resistance Band Squats',
      description: 'Simulates lower-body strength in low gravity.',
      duration: '20 min',
      setsReps: '3x15',
      intensity: 'Medium',
      category: 'zeroG',
    },
    {
      id: '2',
      name: 'Wall Push-ups',
      description: 'Builds upper body strength for space operations.',
      duration: '15 min',
      setsReps: '3x12',
      intensity: 'Medium',
      category: 'zeroG',
    },
    {
      id: '3',
      name: 'Plank Variations',
      description: 'Core stability essential for microgravity adaptation.',
      duration: '25 min',
      setsReps: '3x45s',
      intensity: 'High',
      category: 'zeroG',
    },
    {
      id: '4',
      name: 'Treadmill Running',
      description: 'Cardiovascular endurance for space missions.',
      duration: '30 min',
      setsReps: 'Continuous',
      intensity: 'Medium',
      category: 'cardio',
    },
    {
      id: '5',
      name: 'Rowing Machine',
      description: 'Full-body cardio simulating space station exercise.',
      duration: '25 min',
      setsReps: '3x8min',
      intensity: 'High',
      category: 'cardio',
    },
    {
      id: '6',
      name: 'Jump Rope',
      description: 'Improves coordination and cardiovascular health.',
      duration: '20 min',
      setsReps: '5x3min',
      intensity: 'Medium',
      category: 'cardio',
    },
    {
      id: '7',
      name: 'Yoga Flow',
      description: 'Enhances flexibility and balance for space adaptation.',
      duration: '30 min',
      setsReps: 'Flow',
      intensity: 'Low',
      category: 'mobility',
    },
    {
      id: '8',
      name: 'Balance Board Training',
      description: 'Develops proprioception needed in microgravity.',
      duration: '15 min',
      setsReps: '3x5min',
      intensity: 'Medium',
      category: 'mobility',
    },
    {
      id: '9',
      name: 'Dynamic Stretching',
      description: 'Prepares muscles for space mission demands.',
      duration: '20 min',
      setsReps: 'Full routine',
      intensity: 'Low',
      category: 'mobility',
    },
  ];

  const filteredWorkouts = workouts.filter((w) => w.category === activeCategory);

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'High':
        return '#a40f2a';
      case 'Medium':
        return '#ffd700';
      case 'Low':
        return '#6efaff';
      default:
        return '#666666';
    }
  };

  const categoryLabels: Record<Category, string> = {
    zeroG: 'Zero-G Strength',
    cardio: 'Cardio for Microgravity',
    mobility: 'Mobility & Balance',
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <HeaderComponent
          title="Training"
          showAddBtn={false}
          onAddPress={() => {}}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Section */}
          <View style={styles.headerSection}>
            <Text style={styles.mainTitle}>ASTRONAUT TRAINING</Text>
            <Text style={styles.subtitle}>
              Train like an astronaut. Prepare your body for microgravity.
            </Text>

            <View style={styles.statusRow}>
              <View style={styles.statusBadge}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: missionActive ? '#00ff88' : '#666666' },
                  ]}
                />
                <Text style={styles.statusText}>
                  {missionActive ? 'Mission Active' : 'Rest Day'}
                </Text>
              </View>
            </View>

            {/* Mission Progress */}
            <View style={styles.progressCard}>
              <Text style={styles.progressTitle}>MISSION PROGRESS</Text>
              <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBackground}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${missionProgress}%` },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>{missionProgress}%</Text>
              </View>
              <Text style={styles.progressSubtext}>
                {weeklyStats
                  ? `${weeklyStats.completedSessions} of ${weeklyStats.targetSessions} sessions completed`
                  : 'This week\'s training completed'}
              </Text>
            </View>
          </View>

          {/* Category Selector */}
          <View style={styles.categoryContainer}>
            {(Object.keys(categoryLabels) as Category[]).map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryTab,
                  activeCategory === category && styles.categoryTabActive,
                ]}
                onPress={() => setActiveCategory(category)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === category && styles.categoryTextActive,
                  ]}
                >
                  {categoryLabels[category]}
                </Text>
                {activeCategory === category && (
                  <View style={styles.categoryIndicator} />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Workout List */}
          <View style={styles.workoutSection}>
            {filteredWorkouts.map((workout) => (
              <View key={workout.id} style={styles.workoutCard}>
                <View style={styles.workoutHeader}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <View
                    style={[
                      styles.intensityBadge,
                      { borderColor: getIntensityColor(workout.intensity) },
                    ]}
                  >
                    <Text
                      style={[
                        styles.intensityText,
                        { color: getIntensityColor(workout.intensity) },
                      ]}
                    >
                      {workout.intensity}
                    </Text>
                  </View>
                </View>
                <Text style={styles.workoutDescription}>
                  {workout.description}
                </Text>
                <View style={styles.workoutParams}>
                  <View style={styles.paramItem}>
                    <Text style={styles.paramIcon}><ClockIcon /></Text>
                    <Text style={styles.paramText}>{workout.duration}</Text>
                  </View>
                  <View style={styles.paramItem}>
                    <Text style={styles.paramIcon}><ChangeIcon /></Text>
                    <Text style={styles.paramText}>{workout.setsReps}</Text>
                  </View>
                  <View style={styles.paramItem}>
                    <Text style={styles.paramIcon}><FireIcon /></Text>
                    <Text style={styles.paramText}>{workout.intensity}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.startButton}
                  activeOpacity={0.8}
                  onPress={() => handleStartTraining(workout)}
                >
                  <Text style={styles.startButtonText}>START TRAINING</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>

          {/* Mission Stats */}
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>MISSION STATS</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}><GraphicIcon /></Text>
                <Text style={styles.statValue}>
                  {weeklyStats
                    ? TrainingManager.formatTime(weeklyStats.totalTime)
                    : '0m'}
                </Text>
                <Text style={styles.statLabel}>This Week's Time</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}><TrainingIcon /></Text>
                <Text style={styles.statValue}>
                  {weeklyStats
                    ? `${weeklyStats.completedSessions} / ${weeklyStats.targetSessions}`
                    : '0 / 7'}
                </Text>
                <Text style={styles.statLabel}>Completed Sessions</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}><LessonsIcon /></Text>
                <Text style={styles.statValue}>
                  {weeklyStats?.focusLevel || 'Good'}
                </Text>
                <Text style={styles.statLabel}>Focus Level</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}><GoalIcon /></Text>
                <Text style={styles.statValue} numberOfLines={2}>
                  {weeklyStats?.nextTarget || 'Start training'}
                </Text>
                <Text style={styles.statLabel}>Next Target</Text>
              </View>
            </View>
          </View>

          {/* <View style={styles.ctaSection}>
            <Text style={styles.sectionTitle}>QUICK SESSION</Text>
            <TouchableOpacity style={styles.ctaButtonPrimary} activeOpacity={0.8}>
              <Text style={styles.ctaButtonText}>START TIMER</Text>
            </TouchableOpacity>
            <View style={styles.ctaRow}>
              <TouchableOpacity
                style={styles.ctaButtonSecondary}
                activeOpacity={0.8}
              >
                <Text style={styles.ctaIconSmall}>🧍‍♂️</Text>
                <Text style={styles.ctaButtonTextSmall}>CUSTOM EXERCISE</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.ctaButtonSecondary}
                activeOpacity={0.8}
              >
                <Text style={styles.ctaIconSmall}>📊</Text>
                <Text style={styles.ctaButtonTextSmall}>VIEW FULL STATS</Text>
              </TouchableOpacity>
            </View>
          </View> */}

          <View style={styles.tipCard}>
            <Text style={styles.tipIcon}>💡</Text>
            <Text style={styles.tipText}>
              "In space, strength isn't about gravity — it's about control."
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  safeContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerSection: {
    marginBottom: 24,
    alignItems: 'center',
  },
  mainTitle: {
    fontFamily: 'Orbitron-Bold',
    fontSize: 24,
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 22,
    marginBottom: 16,
  },
  statusRow: {
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111111',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#333333',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 13,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  progressCard: {
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 20,
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  progressTitle: {
    fontSize: 14,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBarBackground: {
    flex: 1,
    height: 12,
    backgroundColor: '#333333',
    borderRadius: 6,
    marginRight: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#a40f2a',
    borderRadius: 6,
  },
  progressText: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#6efaff',
    minWidth: 45,
  },
  progressSubtext: {
    fontSize: 12,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    letterSpacing: 0.3,
  },
  categoryContainer: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#333333',
  },
  categoryTab: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  categoryTabActive: {
    backgroundColor: '#1a1a1a',
  },
  categoryText: {
    fontSize: 11,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#666666',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  categoryTextActive: {
    color: '#ffffff',
    fontFamily: 'Orbitron-Bold',
  },
  categoryIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#a40f2a',
  },
  workoutSection: {
    marginBottom: 24,
  },
  workoutCard: {
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  workoutName: {
    fontSize: 18,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    flex: 1,
    marginRight: 12,
  },
  intensityBadge: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  intensityText: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  workoutDescription: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    lineHeight: 20,
    letterSpacing: 0.3,
    marginBottom: 16,
  },
  workoutParams: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 16,
  },
  paramItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  paramIcon: {
    fontSize: 16,
  },
  paramText: {
    fontSize: 13,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#e0e0e0',
    letterSpacing: 0.3,
  },
  startButton: {
    backgroundColor: '#a40f2a',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ffffff',
  },
  startButtonText: {
    fontSize: 13,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  statsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 16,
    width: '48%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333333',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#6efaff',
    marginBottom: 4,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  ctaSection: {
    marginBottom: 24,
  },
  ctaButtonPrimary: {
    backgroundColor: '#a40f2a',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ffffff',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  ctaButtonText: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 12,
  },
  ctaButtonSecondary: {
    flex: 1,
    backgroundColor: '#111111',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#333333',
  },
  ctaIconSmall: {
    fontSize: 20,
    marginBottom: 6,
  },
  ctaButtonTextSmall: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#333333',
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    fontStyle: 'italic',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});
