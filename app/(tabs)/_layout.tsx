import { UserAvatar } from '@/components/UserAvatar';
import { MaterialIcons } from '@expo/vector-icons';
import { HStack } from '@gluestack-ui/themed';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          paddingTop: 8,
          paddingBottom: 8,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#fff',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: '#e5e7eb',
        },
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
          headerTitle: 'Bovin Mobile',
          headerRight: () => (
            <HStack space="md" alignItems="center" pr="$4">
              <UserAvatar size="sm" />
            </HStack>
          ),
        }}
      />
      <Tabs.Screen
        name="ferme"
        options={{
          title: 'Fermes',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="agriculture" size={size} color={color} />
          ),
          headerRight: () => (
            <HStack space="md" alignItems="center" pr="$4">
              <UserAvatar size="sm" />
            </HStack>
          ),
        }}
      />
      <Tabs.Screen
        name="event"
        options={{
          title: 'Événements',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="event" size={size} color={color} />
          ),
          headerRight: () => (
            <HStack space="md" alignItems="center" pr="$4">
              <UserAvatar size="sm" />
            </HStack>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" size={size} color={color} />
          ),
          headerShown: false,
        }}
      />
    </Tabs>
  );
}


