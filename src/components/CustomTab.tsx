import React from 'react';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MenuHomeIcon } from './icons/MenuHomeIcon';
import { MenuPrepIcon } from './icons/MenuPrepIcon';
import { MenuEventIcon } from './icons/MenuEventIcon';
import { MenuAcademyIcon } from './icons/MenuAcademyIcon';


type MenuItem = 'home' | 'training' | 'skyEvents' | 'academy';

const icons: Record<MenuItem, React.ComponentType<{ color?: string }>> = {
  home: MenuHomeIcon,
  training: MenuPrepIcon,
  skyEvents: MenuEventIcon,
  academy: MenuAcademyIcon,
};

export default function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const [showModal, setShowModal] = React.useState(false);

  const renderMenuItem = (name: MenuItem, index: number, label: string) => {
    const isFocused = state.index === index;
    const IconComponent = icons[name];

    const onPress = () => navigation.navigate(name);

    return (
      <TouchableOpacity
        key={name}
        style={[styles.tabButton, isFocused && styles.tabButtonActive]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <IconComponent color={isFocused ? '#6efaff' : '#666666'} />
        <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <View style={styles.tabContainer}>
        <View style={styles.sideGroup}>
          {renderMenuItem('home', 0, 'Home')}
          {renderMenuItem('training', 1, 'Training')}
        </View>

        {/* <View style={styles.centerButtonWrapper}>
          
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => setShowModal(true)}
              style={styles.centerButton}
            >
              <Text style={styles.plusText}>+</Text>
            </TouchableOpacity>
        </View> */}

        <View style={styles.sideGroup}>
          {renderMenuItem('skyEvents', 2, 'Events')}
          {renderMenuItem('academy', 3, 'Academy')}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0a0a0a',
    height: 90,
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopWidth: 1.5,
    borderTopColor: '#333333',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: -2 },
    shadowRadius: 8,
    elevation: 8,
  },

  sideGroup: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },

  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    minWidth: 80,
  },

  tabButtonActive: {
    backgroundColor: '#111111',
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },

  tabLabel: {
    fontSize: 11,
    fontFamily: 'Rajdhani-SemiBold',
    color: '#666666',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: 4,
  },

  tabLabelActive: {
    color: '#ffffff',
    fontFamily: 'Orbitron-Bold',
    fontSize: 11,
  },

  centerButtonWrapper: {
    width: 50,
    height: 50,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#a40f2a',
    backgroundColor: '#111111',
    shadowColor: '#a40f2a',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },

  centerButton: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },

  plusText: {
    color: '#6efaff',
    fontSize: 36,
    lineHeight: 40,
    fontFamily: 'Rajdhani-Light',
  },
});
