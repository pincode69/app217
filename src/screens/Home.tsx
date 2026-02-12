import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import HeaderComponent from '../components/HeaderComponent';
import { TrainingIcon } from '../components/icons/TrainingIcon';
import { GraphicIcon } from '../components/icons/GraphicIcon';
import { LessonsIcon } from '../components/icons/LessonsIcon';
import { PlanetIcon } from '../components/icons/PlanetIcon';
import { MeteorIcon } from '../components/icons/MeteorIcon';
import { UserManager } from '../store/UserManager';
import {
  TrainingManager,
  TrainingProgress,
  WeeklyStats,
  TrainingSession,
} from '../store/TrainingManager';
import { PhotoIcon } from '../components/icons/PhotoIcon';
import { allUpcomingEvents } from '../data/upcomingEvents';

export default function HomeScreen() {
  const [userName, setUserName] = useState<string>('Commander');
  const [trainingData, setTrainingData] = useState<TrainingProgress | null>(null);
  const [weeklyStats, setWeeklyStats] = useState<WeeklyStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<TrainingSession[]>([]);
  const [missionDay, setMissionDay] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomeData();
  }, []);

  // Refresh data when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadHomeData();
    }, [])
  );

  const loadHomeData = async () => {
    try {
      const name = await UserManager.getUserName();
      if (name) {
        setUserName(name);
      }

      const data = await TrainingManager.getOrInitializeTrainingData();
      const stats = await TrainingManager.getWeeklyStats();
      const history = await TrainingManager.getTrainingHistory();

      setTrainingData(data);
      setWeeklyStats(stats);

      const recent = history
        .filter((s) => s.completed)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);
      setRecentActivity(recent);

      if (history.length > 0) {
        const firstSession = history[history.length - 1];
        const firstDate = new Date(firstSession.date);
        const today = new Date();
        const diffTime = Math.abs(today.getTime() - firstDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setMissionDay(Math.max(1, diffDays));
      }
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getMissionStatus = () => {
    if (!trainingData) return { text: 'ACTIVE', color: '#00ff88', emoji: '🟢' };
    if (trainingData.missionActive) {
      return { text: 'ACTIVE', color: '#00ff88', emoji: '🟢' };
    }
    return { text: 'REST', color: '#666666', emoji: '🔴' };
  };

  const getNextObjective = () => {
    if (weeklyStats?.nextTarget && weeklyStats.nextTarget !== 'Mission complete!') {
      return weeklyStats.nextTarget;
    }
    return 'Start your first training session';
  };

  const calculateProgressChange = () => {
    if (!trainingData?.pastWeeks || trainingData.pastWeeks.length === 0) {
      return '+0%';
    }

    const lastWeek = trainingData.pastWeeks[trainingData.pastWeeks.length - 1];
    const thisWeek = trainingData.currentWeek;

    const prev = lastWeek.completedSessions;
    const curr = thisWeek.completedSessions;

    if (prev === 0) return '+100%';

    const change = ((curr - prev) / prev) * 100;
    const formatted = change >= 0 ? `+${change.toFixed(1)}%` : `${change.toFixed(1)}%`;

    return formatted;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextEvent = allUpcomingEvents
    .map((event) => {
      const eventDate = new Date(event.date);
      eventDate.setHours(0, 0, 0, 0);
      return {
        ...event,
        eventDate,
      };
    })
    .filter((event) => {
      return event.eventDate.getTime() >= today.getTime();
    })
    .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime())[0];

  const formatEventDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getDaysUntilEvent = (dateString: string) => {
    const eventDate = new Date(dateString);
    eventDate.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const dailyQuotes = [
    {
      text: "The sky is not the limit — it's just the beginning.",
      author: 'NASA',
    },
    {
      text: 'Astronauts train more for adaptation than for strength.',
      author: 'Space Training Manual',
    },
    {
      text: 'In space, strength isn\'t about gravity — it\'s about control.',
      author: 'Chris Hadfield',
    },
  ];

  const dailyFacts = [
    'Your spine elongates up to 3 cm in microgravity.',
    'Astronauts can grow up to 2 inches taller in space.',
    'The International Space Station travels at 17,500 mph.',
    'One day on Mars is 24 hours and 37 minutes.',
  ];

  const randomQuote = dailyQuotes[Math.floor(Math.random() * dailyQuotes.length)];
  const randomFact = dailyFacts[Math.floor(Math.random() * dailyFacts.length)];

  const missionStatus = getMissionStatus();

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <HeaderComponent
          title="Home"
          showAddBtn={false}
          onAddPress={() => {}}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.headerSection}>
            <View style={styles.greetingRow}>
              <View style={styles.astronautIconContainer}>
                <PhotoIcon color="#6efaff" />
              </View>
              <View style={styles.greetingText}>
                <Text style={styles.greeting}>
                  {getGreeting()}, Commander {userName}
                </Text>
                <View style={styles.missionDayBadge}>
                  <Text style={styles.missionDayText}>
                    Mission Day {missionDay}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusEmoji}>{missionStatus.emoji}</Text>
                <Text
                  style={[styles.statusText, { color: missionStatus.color }]}
                >
                  Mission Status: {missionStatus.text}
                </Text>
              </View>
            </View>

            <View style={styles.objectiveCard}>
              <Text style={styles.objectiveLabel}>NEXT OBJECTIVE</Text>
              <Text style={styles.objectiveText}>{getNextObjective()}</Text>
            </View>
          </View>

          <View style={styles.statsSection}>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <TrainingIcon color="#6efaff" />
                </View>
                <Text style={styles.statValue}>
                  {weeklyStats
                    ? `${weeklyStats.completedSessions} / ${weeklyStats.targetSessions}`
                    : '0 / 7'}
                </Text>
                <Text style={styles.statLabel}>Training Sessions</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <GraphicIcon color="#6efaff" />
                </View>
                <Text style={styles.statValue}>
                  {calculateProgressChange()}
                </Text>
                <Text style={styles.statLabel}>vs Last Week</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <LessonsIcon color="#6efaff" />
                </View>
                <Text style={styles.statValue}>
                  {recentActivity.filter((a) => a.category === 'zeroG').length}
                </Text>
                <Text style={styles.statLabel}>Academy Lessons</Text>
              </View>
              <View style={styles.statCard}>
                <View style={styles.statIconContainer}>
                  <PlanetIcon color="#6efaff" />
                </View>
                <Text style={styles.statValue}>
                  {nextEvent
                    ? getDaysUntilEvent(nextEvent.date) === 0
                      ? 'Today'
                      : getDaysUntilEvent(nextEvent.date) === 1
                      ? '1 day'
                      : `${getDaysUntilEvent(nextEvent.date)} days`
                    : 'N/A'}
                </Text>
                <Text style={styles.statLabel}>Sky Event</Text>
              </View>
            </View>
          </View>

          <View style={styles.logSection}>
            <Text style={styles.sectionTitle}>MISSION LOG</Text>
            <View style={styles.logCard}>
              {recentActivity.length > 0 ? (
                recentActivity.map((activity, index) => (
                  <View
                    key={activity.id}
                    style={[
                      styles.logItem,
                      index === recentActivity.length - 1 && styles.logItemLast,
                    ]}
                  >
                    <View style={styles.logIconContainer}>
                      {activity.category === 'zeroG' ? (
                        <TrainingIcon color="#6efaff" />
                      ) : activity.category === 'cardio' ? (
                        <TrainingIcon color="#6efaff" />
                      ) : (
                        <TrainingIcon color="#6efaff" />
                      )}
                    </View>
                    <View style={styles.logContent}>
                      <Text style={styles.logText}>
                        Completed "{activity.workoutName}"
                      </Text>
                      <Text style={styles.logTime}>
                        {TrainingManager.formatTime(activity.duration)} •{' '}
                        {new Date(activity.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </Text>
                    </View>
                  </View>
                ))
              ) : (
                <Text style={styles.logEmpty}>
                  No recent activity. Start your first training session!
                </Text>
              )}
            </View>
          </View>

          {nextEvent && (
            <View style={styles.eventSection}>
              <Text style={styles.sectionTitle}>COSMIC HIGHLIGHT</Text>
              <View style={styles.eventCard}>
                <View style={styles.eventIconContainer}>
                  <MeteorIcon color="#6efaff" />
                </View>
                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>{nextEvent.title}</Text>
                  <Text style={styles.eventDate}>
                    {formatEventDate(nextEvent.date)}
                  </Text>
                  <Text style={styles.eventDays}>
                    {getDaysUntilEvent(nextEvent.date) === 0
                      ? 'Today'
                      : getDaysUntilEvent(nextEvent.date) === 1
                      ? 'Tomorrow'
                      : `In ${getDaysUntilEvent(nextEvent.date)} days`}
                  </Text>
                  <Text style={styles.eventDescription}>
                    {nextEvent.description}
                  </Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.inspirationSection}>
            <Text style={styles.sectionTitle}>DAILY INSPIRATION</Text>
            <View style={styles.inspirationCard}>
              <Text style={styles.quoteText}>"{randomQuote.text}"</Text>
              <Text style={styles.quoteAuthor}>— {randomQuote.author}</Text>
            </View>
            <View style={styles.factCard}>
              <View style={styles.factIconContainer}>
                <LessonsIcon color="#6efaff" />
              </View>
              <View style={styles.factContent}>
                <Text style={styles.factLabel}>Did you know?</Text>
                <Text style={styles.factText}>{randomFact}</Text>
              </View>
            </View>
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
  },
  greetingRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  astronautIconContainer: {
    width: 80,
    height: 80,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    backgroundColor: '#111111',
    borderWidth: 2,
    borderColor: '#6efaff',
    overflow: 'hidden',
  },
  greetingText: {
    flex: 1,
  },
  greeting: {
    fontSize: 22,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  missionDayBadge: {
    backgroundColor: '#111111',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#333333',
    alignSelf: 'flex-start',
  },
  missionDayText: {
    fontSize: 12,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
  },
  statusRow: {
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111111',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  statusEmoji: {
    fontSize: 16,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontFamily: 'Orbitron-Bold',
    letterSpacing: 0.8,
  },
  objectiveCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#a40f2a',
  },
  objectiveLabel: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
    color: '#6efaff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  objectiveText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  statsSection: {
    marginBottom: 24,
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
  statIconContainer: {
    width: 40,
    height: 40,
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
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
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  logSection: {
    marginBottom: 24,
  },
  logCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333333',
  },
  logItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  logItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  logIconContainer: {
    width: 24,
    height: 24,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logContent: {
    flex: 1,
  },
  logText: {
    fontSize: 14,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#ffffff',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  logTime: {
    fontSize: 12,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    letterSpacing: 0.3,
  },
  logEmpty: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  eventSection: {
    marginBottom: 24,
  },
  eventCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1.5,
    borderColor: '#6efaff',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  eventIconContainer: {
    width: 64,
    height: 64,
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventContent: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 18,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  eventDate: {
    fontSize: 14,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  eventDays: {
    fontSize: 12,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  eventDescription: {
    fontSize: 13,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    lineHeight: 18,
    letterSpacing: 0.3,
  },
  inspirationSection: {
    marginBottom: 24,
  },
  inspirationCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  quoteText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    fontStyle: 'italic',
    lineHeight: 22,
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  quoteAuthor: {
    fontSize: 13,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    textAlign: 'right',
    letterSpacing: 0.5,
  },
  factCard: {
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333333',
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  factIconContainer: {
    width: 24,
    height: 24,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  factContent: {
    flex: 1,
  },
  factLabel: {
    fontSize: 12,
    fontFamily: 'Orbitron-Bold',
    color: '#6efaff',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  factText: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});
