import React from 'react';
import {
  StyleSheet,
  Text,
  ScrollView,
  View,
} from 'react-native';

export default function AcademyContent() {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SPACE KNOWLEDGE</Text>
        <Text style={styles.sectionSubtitle}>
          Short guides and lessons on space science, orbital mechanics, and life in space
        </Text>
      </View>

      {/* Orbital Mechanics */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ORBITAL MECHANICS 101</Text>
        <Text style={styles.lessonText}>
          Understanding how objects move in space is fundamental to space travel. Orbits are 
          elliptical paths around celestial bodies, governed by gravity and velocity. The key 
          principles include:
        </Text>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Kepler's Laws:</Text> Planets and satellites follow 
              elliptical orbits with the central body at one focus.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Orbital Velocity:</Text> The speed needed to maintain 
              orbit depends on altitude—faster at lower altitudes.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Hohmann Transfer:</Text> The most efficient method to 
              change orbits using two engine burns.
            </Text>
          </View>
        </View>
      </View>

      {/* Life Support Systems */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>LIFE SUPPORT SYSTEMS</Text>
        <Text style={styles.lessonText}>
          Spacecraft must provide everything humans need to survive in the vacuum of space. 
          Essential systems include:
        </Text>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Atmosphere Control:</Text> Maintaining proper oxygen 
              levels and removing carbon dioxide through chemical scrubbers.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Water Recycling:</Text> Advanced systems recycle 
              wastewater, urine, and humidity into potable water.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Temperature Control:</Text> Radiators and insulation 
              maintain habitable temperatures despite extreme space conditions.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Waste Management:</Text> Compact systems handle solid 
              waste and ensure hygiene in microgravity.
            </Text>
          </View>
        </View>
      </View>

      {/* How to Sleep in Space */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>HOW TO SLEEP IN SPACE</Text>
        <Text style={styles.lessonText}>
          Sleeping in microgravity presents unique challenges. Astronauts use specialized equipment 
          and techniques:
        </Text>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Sleeping Bags:</Text> Attached to walls to prevent 
              floating around the spacecraft during sleep.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Light Cycles:</Text> Space stations follow 24-hour 
              cycles with artificial lighting to maintain circadian rhythms.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Noise Management:</Text> Constant equipment sounds 
              require earplugs or noise-canceling devices.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Sleep Schedule:</Text> Astronauts typically sleep 8 
              hours but may adjust for mission requirements.
            </Text>
          </View>
        </View>
      </View>

      {/* Emergency Protocols */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>EMERGENCY PROTOCOLS</Text>
        <Text style={styles.lessonText}>
          Space missions require rigorous emergency preparedness. Key protocols include:
        </Text>
        <View style={styles.bulletList}>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Fire Response:</Text> Use CO₂ extinguishers and 
              immediately don oxygen masks. Isolate affected modules.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Depressurization:</Text> Don pressure suits within 
              60 seconds. Seal affected areas and prepare for emergency evacuation.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Medical Emergencies:</Text> Crew medical officers 
              provide first aid. Telemedicine support available from ground control.
            </Text>
          </View>
          <View style={styles.bulletItem}>
            <Text style={styles.bulletIcon}>✦</Text>
            <Text style={styles.bulletText}>
              <Text style={styles.boldText}>Abort Procedures:</Text> Pre-planned escape routes 
              and return-to-Earth protocols for critical situations.
            </Text>
          </View>
        </View>
      </View>

      {/* Additional Resources */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ADDITIONAL RESOURCES</Text>
        
        <View style={styles.resourceItem}>
          <Text style={styles.resourceTitle}>✦ Space Station Operations</Text>
          <Text style={styles.resourceDescription}>
            Learn about daily operations aboard the International Space Station, including 
            maintenance, experiments, and crew coordination.
          </Text>
        </View>

        <View style={styles.resourceItem}>
          <Text style={styles.resourceTitle}>✦ Spacewalk Procedures</Text>
          <Text style={styles.resourceDescription}>
            Detailed protocols for Extravehicular Activities (EVAs), including suit preparation, 
              safety tethers, and tool usage in the vacuum of space.
          </Text>
        </View>

        <View style={[styles.resourceItem, styles.resourceItemLast]}>
          <Text style={styles.resourceTitle}>✦ Mission Planning</Text>
          <Text style={styles.resourceDescription}>
            Understanding mission timelines, resource management, and contingency planning for 
            long-duration space missions.
          </Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
    marginBottom: 16,
  },
  lessonText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    lineHeight: 22,
    letterSpacing: 0.3,
    marginBottom: 18,
  },
  bulletList: {
    gap: 16,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  bulletIcon: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
    color: '#6efaff',
    marginTop: 2,
  },
  bulletText: {
    fontSize: 15,
    fontFamily: 'Rajdhani-Regular',
    color: '#e0e0e0',
    flex: 1,
    letterSpacing: 0.3,
    lineHeight: 22,
  },
  boldText: {
    fontFamily: 'Rajdhani-SemiBold',
    color: '#ffffff',
  },
  resourceItem: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  resourceItemLast: {
    marginBottom: 0,
    paddingBottom: 0,
    borderBottomWidth: 0,
  },
  resourceTitle: {
    fontSize: 16,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#6efaff',
    letterSpacing: 0.5,
    marginBottom: 10,
    lineHeight: 22,
  },
  resourceDescription: {
    fontSize: 14,
    fontFamily: 'Rajdhani-Regular',
    color: '#b3b3b3',
    lineHeight: 20,
    letterSpacing: 0.3,
  },
});

