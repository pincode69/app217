import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_NAME_KEY = '@user_name';

export const UserManager = {
  async getUserName(): Promise<string | null> {
    try {
      const name = await AsyncStorage.getItem(USER_NAME_KEY);
      return name;
    } catch (error) {
      console.error('Error getting user name:', error);
      return null;
    }
  },

  async setUserName(name: string): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_NAME_KEY, name.trim());
    } catch (error) {
      console.error('Error saving user name:', error);
    }
  },

  async clearUserName(): Promise<void> {
    try {
      await AsyncStorage.removeItem(USER_NAME_KEY);
    } catch (error) {
      console.error('Error clearing user name:', error);
    }
  },
};

