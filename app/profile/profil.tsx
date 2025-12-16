import { MaterialIcons } from '@expo/vector-icons';
import { Avatar, Box, Center, Divider, HStack, Icon, Pressable, ScrollView, Text, VStack } from '@gluestack-ui/themed';

export default function Profil() {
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
