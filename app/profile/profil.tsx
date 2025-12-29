import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { MaterialIcons } from '@expo/vector-icons';
import { Avatar, Box, Center, Divider, HStack, Pressable, ScrollView, Spinner, Text, VStack } from '@gluestack-ui/themed';
import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export default function Profil() {
  const { user, refreshUser, logout } = useAuth();
  const toast = useToast();
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [showAbout, setShowAbout] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    // Vérifier l'état initial de la connexion
    NetInfo.fetch().then((state) => {
      setIsConnected(state.isConnected ?? false);
    });

    // S'abonner aux changements de connexion
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected ?? false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const syncUser = async () => {
      setIsRefreshing(true);
      try {
        await refreshUser();
      } finally {
        setIsRefreshing(false);
      }
    };
    syncUser();
  }, [refreshUser]);
  if (showAbout) {
    return (
      <Box flex={1} bg="$background0">
        {/* En-tête */}
      <Box bg="$primary600" pt="$12" pb="$4" px="$4">
        <HStack alignItems="center" space="md">
          <Pressable onPress={() => setShowAbout(false)}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <Text size="xl" fontWeight="$bold" color="$white">
            À propos
          </Text>
        </HStack>
      </Box>

      <ScrollView flex={1} px="$3" py="$4">
        <VStack space="md">
            <Box  borderRadius="$md" p="$4"  borderColor="$coolGray200">
              <Text size="xl" fontWeight="$bold" color="$primary700" mb="$2">
                Bovin Mobile
              </Text>
              <VStack space="sm">
                <HStack space="sm" alignItems="flex-start">
                  <Box w="$2" h="$2" mt="$1.5" borderRadius="$full" bg="$primary600" />
                  <Text size="md" color="$text700" flex={1}>
                    Gestion des fermes et des bovins (élevages, fiches détaillées, événements).
                  </Text>
                </HStack>
                <HStack space="sm" alignItems="flex-start">
                  <Box w="$2" h="$2" mt="$1.5" borderRadius="$full" bg="$primary600" />
                  <Text size="md" color="$text700" flex={1}>
                    Géolocalisation et outils pratiques pour éleveurs et techniciens.
                  </Text>
                </HStack>
              </VStack>
            </Box>

          <Box  borderRadius="$md" p="$4"  borderColor="$coolGray200">
            <Text size="xl" fontWeight="$bold" color="$primary700" mb="$2">
              Édité par Ecosyn
            </Text>
            <Text size="md" color="$text700">
              Ecosyn accompagne la digitalisation des exploitations agricoles en apportant
              des solutions mobiles centrées sur le terrain, la fiabilité des données et le
              suivi quotidien des troupeaux.
            </Text>
          </Box>

          <Box  borderRadius="$md" p="$4"  borderColor="$coolGray200">
            <Text size="xl" fontWeight="$bold" color="$primary700" mb="$2">
              Support
            </Text>
            <Text size="md" color="$text700">
              Pour toute question ou suggestion, contactez-nous : support@ecosyn.io
            </Text>
          </Box>
        </VStack>
      </ScrollView>
      </Box>
    );
  }


  const displayName = (() => {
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
  })();
  const displayEmail = user?.email || 'Email non renseigné';
  const displayPhone = user?.telephone || user?.phone || 'Téléphone non renseigné';
  const displayRoles = user?.roles?.length ? user.roles.join(', ') : 'Rôle non renseigné';

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
      toast.show({
        title: 'Déconnexion',
        description: 'Vous avez été déconnecté.',
        status: 'success',
      });
    } catch {
      toast.show({
        title: 'Erreur',
        description: 'La déconnexion a échoué, veuillez réessayer.',
        status: 'error',
      });
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <Box flex={1} bg="#ffffff2d">
      {/* En-tête fixe */}
      <Box position="absolute" top={0} left={0} right={0} zIndex={1} borderRadius="$md"   p="$9">
        <HStack justifyContent="space-between" alignItems="center">
          <Text size="xl" fontWeight="$bold" color="$primary700">Profil</Text>
        
        </HStack>
      </Box>

      {/* Contenu défilable */}
      <ScrollView contentContainerStyle={{ paddingTop: 80 }}>
        <VStack space="md" p="$4">
          {/* Avatar */}
          <Center>
            <Avatar bg="$blueGray500" size="2xl" borderRadius="$full" my="$4">
              <MaterialIcons name="person" color="#fff" size={72} />
            </Avatar>
            <Text mt="$2" size="md" color="$text700">{displayName}</Text>
            {isRefreshing && (
              <Text size="xs" color="$text500">Mise à jour...</Text>
            )}
          </Center>

          {/* État de connexion */}
          <Box
            bg={isConnected ? '$success50' : '$warning50'}
            borderRadius="$md"
            p="$4"
            borderWidth={1}
            borderColor={isConnected ? '$success300' : '$warning300'}
          >
            <HStack space="md" alignItems="center">
              <MaterialIcons
                name={isConnected ? 'wifi' : 'wifi-off'}
                size={24}
                color={isConnected ? '#10b981' : '#f59e0b'}
              />
              <VStack flex={1}>
                <Text fontWeight="$bold" color={isConnected ? '$success700' : '$warning700'}>
                  {isConnected ? 'En ligne' : 'Hors ligne'}
                </Text>
                <Text size="sm" color={isConnected ? '$success600' : '$warning600'}>
                  {isConnected
                    ? 'Vous êtes connecté à Internet'
                    : 'Aucune connexion Internet détectée'}
                </Text>
              </VStack>
            </HStack>
          </Box>

          {/* Informations utilisateur */}
          <Box  borderRadius="$md" p="$4"  borderColor="$coolGray200">
            <VStack space="md">
              <Text fontWeight="$bold" color="$primary700" size="lg">Nom</Text>
              <HStack space="sm" alignItems="center">
                <MaterialIcons name="person" size={20} color="#000" />
                <Text color="$text600">{displayName}</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold" color="$primary700" size="lg">Email</Text>
              <HStack space="sm" alignItems="center">
                <MaterialIcons name="email" size={20} color="#000" />
                <Text color="$text600">{displayEmail}</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold" color="$primary700" size="lg">Téléphone</Text>
              <HStack space="sm" alignItems="center">
                <MaterialIcons name="phone" size={20} color="#000" />
                <Text color="$text600">{displayPhone}</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold" color="$primary700" size="lg">Rôle</Text>
              <HStack space="sm" alignItems="center">
                <MaterialIcons name="work" size={20} color="#000" />
                <Text color="$text600">{displayRoles}</Text>
              </HStack>
            </VStack>
          </Box>

          {/* Options */}
          <Box  borderRadius="$md" p="$4"  borderColor="$coolGray200">
            <VStack space="md">
              <Pressable onPress={() => setShowAbout(true)}>
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack space="md" alignItems="center">
                    <MaterialIcons name="info" size={20} color="#000" />
                    <Text>À Propos</Text>
                  </HStack>
                  <MaterialIcons name="chevron-right" size={20} color="#000" />
                </HStack>
              </Pressable>
              <Divider />
              <Pressable onPress={handleLogout}>
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack space="md" alignItems="center">
                    {isLoggingOut ? (
                      <Spinner size="small" color="$red500" />
                    ) : (
                      <MaterialIcons name="logout" size={20} color="#ef4444" />
                    )}
                    <Text color="$red500">{isLoggingOut ? 'Déconnexion...' : 'Déconnexion'}</Text>
                  </HStack>
                </HStack>
              </Pressable>
            </VStack>
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
