import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HeaderComponent from '../components/HeaderComponent';

type Event = {
  id: string;
  title: string;
  date: string;
  type: 'meteor' | 'eclipse' | 'planetary' | 'launch' | 'comet';
  description: string;
  reminder?: boolean;
};

export default function SkyEventsScreen() {
  const [reminders, setReminders] = useState<Set<string>>(new Set());

  const events: Event[] = [
    {
      id: '1',
      title: 'Halley’s Comet Returns',
      date: 'July 28, 2026',
      type: 'comet',
      description: 'Halley’s Comet will make its much-anticipated return, visible from the Southern Hemisphere with binoculars before dawn.',
    },
    {
      id: '2',
      title: 'Total Lunar Eclipse',
      date: 'March 3, 2026',
      type: 'eclipse',
      description: 'A total lunar eclipse visible from most of Europe, Africa, and Asia. The Moon will take on a deep red hue during totality.',
    },
    {
      id: '3',
      title: 'Annular Solar Eclipse',
      date: 'February 17, 2026',
      type: 'eclipse',
      description: 'An annular solar eclipse will create a “ring of fire” visible across parts of the Pacific Ocean and South America.',
    },
    {
      id: '4',
      title: 'Leonid Meteor Shower Peak',
      date: 'November 17, 2026',
      type: 'meteor',
      description: 'The Leonids may produce an above-average display this year, with bright meteors streaking through the constellation Leo.',
    },
    {
      id: '5',
      title: 'Jupiter Opposition',
      date: 'October 13, 2026',
      type: 'planetary',
      description: 'Jupiter will be at opposition, shining brilliantly all night. Telescopes will reveal its bands and Galilean moons in stunning detail.',
    },
    {
      id: '6',
      title: 'Total Solar Eclipse',
      date: 'August 12, 2027',
      type: 'eclipse',
      description: 'A breathtaking total solar eclipse visible across North Africa, southern Europe, and the Middle East — one of the longest of the century.',
    },
    {
      id: '7',
      title: 'Venus at Greatest Brightness',
      date: 'February 14, 2027',
      type: 'planetary',
      description: 'Venus will reach its greatest brightness, shining like a diamond in the evening sky shortly after sunset.',
    },
    {
      id: '8',
      title: 'Eta Aquarid Meteor Shower',
      date: 'May 6, 2027',
      type: 'meteor',
      description: 'This meteor shower, caused by debris from Halley’s Comet, will peak with up to 50 meteors per hour under dark skies.',
    },
    {
      id: '9',
      title: 'Lunar Occultation of Jupiter',
      date: 'September 4, 2027',
      type: 'planetary',
      description: 'The Moon will pass directly in front of Jupiter for observers in parts of South America and Africa — a rare celestial alignment.',
    },
    {
      id: '10',
      title: 'Perseid Meteor Shower Peak',
      date: 'August 12-13, 2028',
      type: 'meteor',
      description: 'One of the most reliable meteor showers of the year, producing bright meteors visible even under moderate light pollution.',
    },
  ];


  const toggleReminder = (eventId: string) => {
    const newReminders = new Set(reminders);
    if (newReminders.has(eventId)) {
      newReminders.delete(eventId);
    } else {
      newReminders.add(eventId);
    }
    setReminders(newReminders);
  };

  const getEventTypeLabel = (type: Event['type']) => {
    switch (type) {
      case 'meteor':
        return 'METEOR SHOWER';
      case 'eclipse':
        return 'ECLIPSE';
      case 'planetary':
        return 'PLANETARY EVENT';
      case 'launch':
        return 'MISSION LAUNCH';
      default:
        return 'EVENT';
    }
  };

  const getEventTypeColor = (type: Event['type']) => {
    switch (type) {
      case 'meteor':
        return '#6efaff';
      case 'eclipse':
        return '#ffd700';
      case 'planetary':
        return '#a40f2a';
      case 'launch':
        return '#00ff88';
      default:
        return '#ffffff';
    }
  };

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <HeaderComponent
          title="Sky Events"
          showAddBtn={false}
          onAddPress={() => {}}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>UPCOMING COSMIC EVENTS</Text>
            <Text style={styles.sectionSubtitle}>
              Calendar of upcoming events in the sky: meteor showers, eclipses, planetary alignments, 
              and NASA / SpaceX mission launches
            </Text>
          </View>

          {events.map((event, index) => (
            <View key={event.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.eventTypeContainer}>
                  <View 
                    style={[
                      styles.eventTypeBadge, 
                      { borderColor: getEventTypeColor(event.type) }
                    ]}
                  >
                    <Text 
                      style={[
                        styles.eventTypeText, 
                        { color: getEventTypeColor(event.type) }
                      ]}
                    >
                      {getEventTypeLabel(event.type)}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.reminderButton}
                  onPress={() => toggleReminder(event.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.reminderIcon}>
                    {reminders.has(event.id) ? '✓' : '+'}
                  </Text>
                  <Text style={styles.reminderText}>
                    {reminders.has(event.id) ? 'Reminder Set' : 'Set Reminder'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventDate}>{event.date}</Text>
              <Text style={styles.eventDescription}>{event.description}</Text>
            </View>
          ))}

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>CALENDAR INTEGRATION</Text>
            <Text style={styles.infoText}>
              Set reminders for events you don't want to miss. Reminders can be integrated with 
              your device calendar for notifications.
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
  section: {
    marginBottom: 32,
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: 'Orbitron-Bold',
    fontSize: 24,
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginBottom: 12,
  },
  sectionSubtitle: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    textAlign: 'center',
    letterSpacing: 0.5,
    lineHeight: 22,
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 26,
    marginBottom: 20,
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  eventTypeContainer: {
    flex: 1,
  },
  eventTypeBadge: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  eventTypeText: {
    fontSize: 11,
    fontFamily: 'Orbitron-Bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  reminderIcon: {
    fontSize: 16,
    color: '#6efaff',
    marginRight: 6,
    fontFamily: 'Rajdhani-Bold',
  },
  reminderText: {
    fontSize: 12,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
  },
  eventTitle: {
    fontSize: 20,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  eventDate: {
    fontSize: 15,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  eventDescription: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  infoCard: {
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 26,
    marginTop: 8,
    borderWidth: 1.5,
    borderColor: '#333333',
  },
  infoTitle: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});

