import * as React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from './src/screens/Home';
import TrainingScreen from './src/screens/Training';
import CustomTabBar from './src/components/CustomTab';
import InspirationScreen from './src/screens/Inspiration';
import SkyEventsScreen from './src/screens/SkyEvents';

export type RootStackParamList = {
  home: undefined;
  training: undefined;
  skyEvents: undefined;
  academy: undefined;
};

const Tab = createBottomTabNavigator();

function RootNavigator() {

  function renderCustomTabBar(props: any) {
    return <CustomTabBar {...props} />;
  }
  
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true
        }}
        tabBar={renderCustomTabBar}
      >
        <Tab.Screen name="home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
        <Tab.Screen name="training" component={TrainingScreen} options={{ tabBarLabel: 'Physical Prep' }} />
        <Tab.Screen name="skyEvents" component={SkyEventsScreen} options={{ tabBarLabel: 'Upcoming Cosmic Events' }} />
        <Tab.Screen name="academy" component={InspirationScreen} options={{ tabBarLabel: 'Academy' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigator;
