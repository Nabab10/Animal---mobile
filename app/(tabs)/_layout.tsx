import MenuBurger from '@/components/MenuBurger';
import { MaterialIcons } from '@expo/vector-icons';
import { Box, Pressable } from '@gluestack-ui/themed';
import { Tabs, useRouter } from 'expo-router';

export default function TabsLayout() {
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarShowLabel: true,
        tabBarStyle: {
          display: 'none',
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
          headerTitle: 'Bovin',
          headerTitleStyle: {
            fontSize: 24,
            fontWeight: '700',
            color: '#3b82f6',
          },
          headerRight: () => (
            <Box pr="$4">
              <MenuBurger size={28} />
            </Box>
          ),
        }}
      />
      <Tabs.Screen
        name="historique"
        options={{
          title: 'Historique',
          tabBarIcon: ({ color }) => <MaterialIcons name="history" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" size={size} color={color} />
          ),
          headerShown: true,
          headerTitle: 'Profil',
          headerTitleStyle: {
            fontSize: 24,
            fontWeight: '700',
            color: '#3b82f6',
          },
          headerLeft: () => (
            <Box pl="$4">
              <Pressable onPress={() => router.back()}>
                <MaterialIcons name="arrow-back" size={24} color="#3b82f6" />
              </Pressable>
            </Box>
          ),
        }}
      />
    </Tabs>
  );
}


