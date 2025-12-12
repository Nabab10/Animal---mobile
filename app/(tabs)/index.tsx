import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  ScrollView,
  Center,
} from '@gluestack-ui/themed';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';

export default function HomeScreen() {
  const { user, networkStatus } = useAuth();

  return (
    <ScrollView bg="$background0" flex={1}>
      <VStack space="lg" p="$6">
        <Box bg="$primary50" borderRadius="$xl" p="$6" mb="$4">
          <VStack space="sm">
            <HStack space="sm" alignItems="center">
              <MaterialIcons name="waving-hand" size={24} color="#3b82f6" />
              <Heading size="lg" color="$text900">
                Bonjour, {user?.name || 'Utilisateur'} !
              </Heading>
            </HStack>
            <Text size="md" color="$text600">
              Bienvenue sur Bovin Mobile
            </Text>
          </VStack>
        </Box>

        {networkStatus === 'offline' && (
          <Box
            bg="$warning100"
            borderRadius="$lg"
            p="$4"
            borderWidth={1}
            borderColor="$warning300"
          >
            <HStack space="sm" alignItems="center">
              <MaterialIcons name="wifi-off" size={20} color="#f59e0b" />
              <Text size="sm" color="$warning700" flex={1}>
                Mode hors ligne - Vos données seront synchronisées lorsque vous serez en ligne
              </Text>
            </HStack>
          </Box>
        )}

        <VStack space="md">
          <Heading size="md" color="$text900">
            Actions rapides
          </Heading>
          
          <HStack space="md" flexWrap="wrap">
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$4"
              flex={1}
              minWidth="45%"
              borderWidth={1}
              borderColor="$border200"
            >
              <VStack space="sm" alignItems="center">
                <Box
                  w={50}
                  h={50}
                  bg="$primary100"
                  borderRadius="$full"
                  alignItems="center"
                  justifyContent="center"
                >
                  <MaterialIcons name="add-circle" size={28} color="#3b82f6" />
                </Box>
                <Text size="sm" color="$text900" fontWeight="$medium" textAlign="center">
                  Ajouter un bovin
                </Text>
              </VStack>
            </Box>

            <Box
              bg="$white"
              borderRadius="$lg"
              p="$4"
              flex={1}
              minWidth="45%"
              borderWidth={1}
              borderColor="$border200"
            >
              <VStack space="sm" alignItems="center">
                <Box
                  w={50}
                  h={50}
                  bg="$success100"
                  borderRadius="$full"
                  alignItems="center"
                  justifyContent="center"
                >
                  <MaterialIcons name="agriculture" size={28} color="#10b981" />
                </Box>
                <Text size="sm" color="$text900" fontWeight="$medium" textAlign="center">
                  Mes fermes
                </Text>
              </VStack>
            </Box>
          </HStack>
        </VStack>
      </VStack>
    </ScrollView>
  );
}


