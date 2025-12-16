import { MaterialIcons } from '@expo/vector-icons';
import { Avatar, Box, Center, Divider, HStack, Icon, Pressable, ScrollView, Text, VStack } from '@gluestack-ui/themed';
import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

export default function Profil() {
  const [isConnected, setIsConnected] = useState<boolean>(true);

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
  return (
    <Box flex={1} bg="#ffffff2d">
      {/* En-tête fixe */}
      <Box position="absolute" top={0} left={0} right={0} zIndex={1} borderRadius="$md"  bg="$white" p="$9">
        <HStack justifyContent="space-between" alignItems="center">
          <Text size="xl" fontWeight="$bold">Profil</Text>
          <Pressable>
            <Icon as={MaterialIcons} name="edit-square" size="xl" />
          </Pressable>
        </HStack>
      </Box>

      {/* Contenu défilable */}
      <ScrollView contentContainerStyle={{ paddingTop: 80 }}>
        <VStack space="md" p="$4">
          {/* Avatar */}
          <Center>
            <Avatar bg="$blueGray500" size="2xl" borderRadius="$full" my="$4">
              <Icon as={MaterialIcons} name="person" color="$white" size={90} />
            </Avatar>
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
          <Box bg="$white" borderRadius="$md" p="$4" borderWidth="$1" borderColor="$coolGray200">
            <VStack space="md">
              <Text fontWeight="$bold">Nom</Text>
              <HStack space="sm" alignItems="center">
                <Icon as={MaterialIcons} name="person" size="md" />
                <Text color="$text600">Gilles Zinsou</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold">Email</Text>
              <HStack space="sm" alignItems="center">
                <Icon as={MaterialIcons} name="email" size="md" />
                <Text color="$text600">gilleszinsou529@gmail.com</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold">Téléphone</Text>
              <HStack space="sm" alignItems="center">
                <Icon as={MaterialIcons} name="phone" size="md" />
                <Text color="$text600">+229 0157918646</Text>
              </HStack>
              <Divider />

              <Text fontWeight="$bold">Rôle</Text>
              <HStack space="sm" alignItems="center">
                <Icon as={MaterialIcons} name="work" size="md" />
                <Text color="$text600">Eleveur ou Technicien</Text>
              </HStack>
            </VStack>
          </Box>

          {/* Options */}
          <Box bg="$white" borderRadius="$md" p="$4" borderWidth="$1" borderColor="$coolGray200">
            <VStack space="md">
              <Pressable>
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack space="md" alignItems="center">
                    <Icon as={MaterialIcons} name="security" size="md" />
                    <Text>Paramètres & Confidentialité</Text>
                  </HStack>
                  <Icon as={MaterialIcons} name="chevron-right" size="md" />
                </HStack>
              </Pressable>
              <Divider />
              <Pressable>
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack space="md" alignItems="center">
                    <Icon as={MaterialIcons} name="info" size="md" />
                    <Text>À Propos</Text>
                  </HStack>
                  <Icon as={MaterialIcons} name="chevron-right" size="md" />
                </HStack>
              </Pressable>
              <Divider />
              <Pressable>
                <HStack justifyContent="space-between" alignItems="center">
                  <HStack space="md" alignItems="center">
                    <Icon as={MaterialIcons} name="logout" size="md" color="$red500" />
                    <Text color="$red500">Déconnexion</Text>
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
