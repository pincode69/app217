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
import AcademyContent from './Academy';

type TabType = 'inspiration' | 'academy';

function InspirationContent() {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>STORIES & QUOTES</Text>
            <Text style={styles.sectionSubtitle}>
              Real stories from astronauts, motivational quotes, and inspiring moments from space exploration
            </Text>
          </View>

          {/* Quotes Section */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>MOTIVATIONAL QUOTES</Text>
            
            <View style={styles.quoteItem}>
              <Text style={styles.quoteText}>
                "The view from space changes your perspective forever."
              </Text>
              <Text style={styles.quoteAuthor}>— Chris Hadfield</Text>
            </View>

            <View style={styles.quoteItem}>
              <Text style={styles.quoteText}>
                "That's one small step for man, one giant leap for mankind."
              </Text>
              <Text style={styles.quoteAuthor}>— Neil Armstrong</Text>
            </View>

            <View style={styles.quoteItem}>
              <Text style={styles.quoteText}>
                "Space exploration is a force of nature unto itself that no other force in society can rival."
              </Text>
              <Text style={styles.quoteAuthor}>— Neil deGrasse Tyson</Text>
            </View>

            <View style={styles.quoteItem}>
              <Text style={styles.quoteText}>
                "I think the future is going to be about humans and robots working together."
              </Text>
              <Text style={styles.quoteAuthor}>— Mae Jemison</Text>
            </View>

            <View style={[styles.quoteItem, styles.quoteItemLast]}>
              <Text style={styles.quoteText}>
                "The Earth is the only world known so far to harbor life. There is nowhere else, at least in the near future, to which our species could migrate."
              </Text>
              <Text style={styles.quoteAuthor}>— Carl Sagan</Text>
            </View>
          </View>

          {/* Stories Section */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>ASTRONAUT STORIES</Text>
            
            <View style={styles.storyItem}>
              <Text style={styles.storyTitle}>Chris Hadfield's Perspective Shift</Text>
              <Text style={styles.storyText}>
                Canadian astronaut Chris Hadfield spent 166 days in space across three missions. 
                His most profound realization came when looking down at Earth from the International 
                Space Station. He described how seeing the planet without borders, seeing the thin 
                atmosphere that protects all life, fundamentally changed his understanding of our 
                shared humanity and the fragility of our home.
              </Text>
            </View>

            <View style={styles.storyItem}>
              <Text style={styles.storyTitle}>Sally Ride's Historic Journey</Text>
              <Text style={styles.storyText}>
                In 1983, Sally Ride became the first American woman in space aboard the Space Shuttle 
                Challenger. Her journey broke barriers and inspired generations of women to pursue 
                careers in STEM. She later dedicated her life to encouraging young people, especially 
                girls, to study science and mathematics, leaving a legacy that extends far beyond 
                her space missions.
              </Text>
            </View>

            <View style={styles.storyItem}>
              <Text style={styles.storyTitle}>Scott Kelly's Year in Space</Text>
              <Text style={styles.storyText}>
                NASA astronaut Scott Kelly spent 340 consecutive days aboard the International Space 
                Station, setting an American record. His mission provided crucial data on how the 
                human body adapts to long-duration spaceflight, essential for future missions to 
                Mars. His daily photos of Earth from space captivated millions and reminded us all 
                of the beauty of our planet.
              </Text>
            </View>

            <View style={[styles.storyItem, styles.storyItemLast]}>
              <Text style={styles.storyTitle}>Mae Jemison's Trailblazing Path</Text>
              <Text style={styles.storyText}>
                Dr. Mae Jemison became the first African American woman to travel in space in 1992. 
                A physician, engineer, and astronaut, she demonstrated that determination and 
                excellence know no boundaries. Her story continues to inspire underrepresented 
                communities to reach for the stars, both literally and figuratively.
              </Text>
            </View>
          </View>

          {/* Interviews & Podcasts Section */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>INTERVIEWS & PODCASTS</Text>
            
            <View style={styles.mediaItem}>
              <Text style={styles.mediaTitle}>✦ Chris Hadfield on "An Astronaut's Guide to Life on Earth"</Text>
              <Text style={styles.mediaDescription}>
                In his book and interviews, Hadfield shares lessons learned from space that apply 
                to life on Earth, emphasizing preparation, perspective, and the power of thinking 
                like an astronaut.
              </Text>
            </View>

            <View style={styles.mediaItem}>
              <Text style={styles.mediaTitle}>✦ "The Overview Effect" Documentary</Text>
              <Text style={styles.mediaDescription}>
                A collection of interviews with astronauts describing the profound cognitive shift 
                in awareness that occurs when viewing Earth from space—a perspective that changes 
                how they see our planet and humanity.
              </Text>
            </View>

            <View style={styles.mediaItem}>
              <Text style={styles.mediaTitle}>✦ "Houston, We Have a Podcast" - NASA Official Podcast</Text>
              <Text style={styles.mediaDescription}>
                NASA's official podcast features conversations with astronauts, engineers, and 
                scientists, sharing behind-the-scenes stories from space missions and the future 
                of space exploration.
              </Text>
            </View>

            <View style={[styles.mediaItem, styles.mediaItemLast]}>
              <Text style={styles.mediaTitle}>✦ "StarTalk Radio" with Neil deGrasse Tyson</Text>
              <Text style={styles.mediaDescription}>
                Regular interviews with astronauts and space experts, exploring the science, 
                philosophy, and wonder of space exploration in accessible, engaging conversations.
              </Text>
            </View>
          </View>

    </ScrollView>
  );
}

export default function InspirationScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('inspiration');

  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <HeaderComponent
          title={activeTab === 'inspiration' ? 'Inspiration' : 'Academy'}
          showAddBtn={false}
          onAddPress={() => {}}
        />

        {/* Tab Switcher */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'inspiration' && styles.tabActive]}
            onPress={() => setActiveTab('inspiration')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, activeTab === 'inspiration' && styles.tabTextActive]}>
              INSPIRATION
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'academy' && styles.tabActive]}
            onPress={() => setActiveTab('academy')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, activeTab === 'academy' && styles.tabTextActive]}>
              ACADEMY
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'inspiration' ? <InspirationContent /> : <AcademyContent />}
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
  tabContainer: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: '#111111',
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: '#333333',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: '#a40f2a',
  },
  tabText: {
    fontSize: 14,
    fontFamily: 'Orbitron-Bold',
    color: '#666666',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tabTextActive: {
    color: '#ffffff',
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
    marginBottom: 24,
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 20,
  },
  quoteItem: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  quoteItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  storyItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  mediaItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  quoteText: {
    fontSize: 16,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 24,
    letterSpacing: 0.3,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  quoteAuthor: {
    fontSize: 14,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
    textAlign: 'right',
  },
  storyItem: {
    marginBottom: 28,
    paddingBottom: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  storyTitle: {
    fontSize: 17,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  storyText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  mediaItem: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  mediaTitle: {
    fontSize: 16,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
    marginBottom: 10,
    lineHeight: 22,
  },
  mediaDescription: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});
