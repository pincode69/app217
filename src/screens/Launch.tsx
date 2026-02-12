import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  onFinish: () => void;
};

const USER_NAME_KEY = '@user_name';

export default function LaunchScreen({ onFinish }: Props) {
  const [userName, setUserName] = useState('');

  const handleGetStarted = async () => {
    if (userName.trim()) {
      await AsyncStorage.setItem(USER_NAME_KEY, userName.trim());
    }
    await AsyncStorage.setItem('wasOnLaunch', 'true');
    onFinish();
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.appTitle}>ASTRONAUT COMPANION</Text>
              <Text style={styles.appSubtitle}>
                Train. Explore. Prepare for your next mission.
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome, Explorer!</Text>
              <Text style={styles.cardDescription}>
                Begin your journey toward space readiness. Strengthen your body,
                expand your knowledge, and stay updated with cosmic events.
              </Text>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>ENTER YOUR NAME</Text>
                <TextInput
                  style={styles.nameInput}
                  placeholder="Astronaut Name"
                  placeholderTextColor="#666666"
                  value={userName}
                  onChangeText={setUserName}
                  autoCapitalize="words"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.featuresList}>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>✦</Text>
                  <Text style={styles.featureText}>
                    Astronaut Training — build strength, endurance, and balance
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>✦</Text>
                  <Text style={styles.featureText}>
                    Sky Events — track meteor showers and planetary alignments
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>✦</Text>
                  <Text style={styles.featureText}>
                    Mind & Nutrition — prepare your body and mind for space
                  </Text>
                </View>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>✦</Text>
                  <Text style={styles.featureText}>
                    Mission Progress — analyze your readiness for launch
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.getStartedButton,
                !userName.trim() && styles.getStartedButtonDisabled,
              ]}
              onPress={handleGetStarted}
              activeOpacity={0.8}
              disabled={!userName.trim()}
            >
              <Text style={styles.getStartedText}>Initiate Mission</Text>
            </TouchableOpacity>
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
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  appTitle: {
    fontFamily: 'Orbitron-Bold',
    fontSize: 30,
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    textAlign: 'center',
  },
  appSubtitle: {
    fontSize: 15,
    color: '#b3b3b3',
    opacity: 0.9,
    marginTop: 8,
    fontFamily: 'Rajdhani-Regular',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 26,
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  cardDescription: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 22,
    marginBottom: 24,
    letterSpacing: 0.3,
  },
  inputContainer: {
    marginBottom: 24,
    width: '100%',
  },
  inputLabel: {
    fontSize: 12,
    fontFamily: 'Orbitron-Bold',
    color: '#6efaff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  nameInput: {
    backgroundColor: '#1a1a1a',
    borderWidth: 1.5,
    borderColor: '#333333',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  featuresList: {
    gap: 18,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureIcon: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
    color: '#6efaff',
  },
  featureText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#fff',
    flex: 1,
    letterSpacing: 0.4,
  },
  getStartedButton: {
    backgroundColor: '#a40f2a',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ffffff',
    marginTop: 24,
    shadowColor: '#a40f2a',
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 6,
  },
  getStartedButtonDisabled: {
    opacity: 0.5,
  },
  getStartedText: {
    fontSize: 16,
    fontFamily: 'Orbitron-Bold',
    color: '#ffffff',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
});
