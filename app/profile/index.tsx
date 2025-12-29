import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Avatar,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
  Box,
  Button,
  ButtonText,
  Center,
  Divider,
  Heading,
  HStack,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { user, logout, networkStatus } = useAuth();
  const toast = useToast();
  const router = useRouter();

  const getDisplayName = () => {
    if (user?.prenom || user?.nom) {
      return `${user?.prenom ?? ''} ${user?.nom ?? ''}`.trim();
    }
    if (user?.name) {
      return user.name;
    }
    if (user?.nom) {
      return user.nom;
    }
    return 'Utilisateur';
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.show({
        title: 'Déconnexion réussie',
        description: 'À bientôt !',
        status: 'success',
      });
      router.replace('/(auth)/login');
    } catch {
      toast.show({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de la déconnexion',
        status: 'error',
      });
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const menuItems = [
    {
      icon: 'help',
      label: 'Aide & Support',
      onPress: () => {},
    },
    {
      icon: 'info',
      label: 'À propos',
      onPress: () => {},
    },
  ];

  return (
    <ScrollView 
      bg="$background0" 
      flex={1}
      contentContainerStyle={{ paddingBottom: 80 }}
    >
      <VStack space="lg" pb="$8">
        {/* Header with Avatar */}
        <Box bg="$primary500" pt="$12" pb="$8" px="$6">
          <VStack space="lg" alignItems="center">
            <Box position="relative">
              <Avatar size="2xl" bg="$primary600">
                {user?.avatar ? (
                  <AvatarImage source={{ uri: user.avatar }} alt={getDisplayName()} />
                ) : (
                  <AvatarFallbackText>{getInitials(getDisplayName())}</AvatarFallbackText>
                )}
                <AvatarBadge
                  bg="$success500"
                  borderColor="$white"
                  borderWidth={3}
                  w={24}
                  h={24}
                  borderRadius="$full"
                />
              </Avatar>
              <Pressable
                position="absolute"
                bottom={0}
                right={0}
                bg="$white"
                borderRadius="$full"
                p="$2"
                borderWidth={2}
                borderColor="$primary500"
              >
                <MaterialIcons name="camera-alt" size={20} color="#3b82f6" />
              </Pressable>
            </Box>

            <VStack space="xs" alignItems="center">
              <Heading size="xl" color="$white">
                {getDisplayName()}
              </Heading>
              {user?.email && (
                <Text size="md" color="$primary100">
                  {user.email}
                </Text>
              )}
              {user?.roles && user.roles.length > 0 && (
                <Text size="sm" color="$primary200" fontWeight="$medium">
                  {Array.isArray(user.roles) ? user.roles.join(', ') : user.roles}
                </Text>
              )}
              {user?.phone && (
                <Text size="sm" color="$primary200">
                  {user.phone}
                </Text>
              )}
            </VStack>

            {/* Network Status Badge */}
            <Box
              bg={networkStatus === 'offline' ? '$warning500' : '$success500'}
              borderRadius="$full"
              px="$4"
              py="$2"
              flexDirection="row"
              alignItems="center"
            >
              <MaterialIcons 
                name={networkStatus === 'offline' ? 'wifi-off' : 'wifi'} 
                size={16} 
                color="#fff" 
              />
              <Text size="xs" color="$white" fontWeight="$medium" ml="$2">
                {networkStatus === 'offline' ? 'Mode hors ligne' : 'En ligne'}
              </Text>
            </Box>
          </VStack>
        </Box>

        {/* Menu Items */}
        <VStack space="md" px="$6" mt="$4">
          {menuItems.map((item, index) => (
            <Pressable
              key={index}
              onPress={item.onPress}
              bg="$background50"
              borderRadius="$lg"
              p="$4"
            >
              <HStack space="md" alignItems="center">
                <Box
                  w={40}
                  h={40}
                  bg="$primary100"
                  borderRadius="$full"
                  alignItems="center"
                  justifyContent="center"
                >
                  <MaterialIcons name={item.icon as any} size={20} color="#3b82f6" />
                </Box>
                <Text flex={1} size="md" color="$text900" fontWeight="$medium">
                  {item.label}
                </Text>
                <MaterialIcons name="chevron-right" size={24} color="#9ca3af" />
              </HStack>
            </Pressable>
          ))}
        </VStack>

        {/* Logout Button */}
        <VStack space="md" px="$6" mt="$4">
          <Divider />
          <Button
            size="lg"
            variant="outline"
            action="negative"
            borderRadius="$lg"
            borderColor="$error500"
            onPress={handleLogout}
          >
            <HStack space="sm" alignItems="center">
              <MaterialIcons name="logout" size={20} color="#ef4444" />
              <ButtonText color="$error500" fontWeight="$semibold">
                Se déconnecter
              </ButtonText>
            </HStack>
          </Button>
        </VStack>

        {/* App Version */}
        <Center mt="$4">
          <Text size="xs" color="$text500">
            Bovin Mobile v1.0.0
          </Text>
        </Center>
      </VStack>
    </ScrollView>
  );
}


