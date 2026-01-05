import { Ferme } from '@/types';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  HStack,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { Image } from 'react-native';

interface FermeCardProps {
  ferme: Ferme & { image?: any };
  onPress: (ferme: Ferme & { image?: any }) => void;
  onModify?: (ferme: Ferme & { image?: any }) => void;
}

export default function FermeCard({ ferme, onPress, onModify }: FermeCardProps) {
  const handleModify = (e: any) => {
    e.stopPropagation();
    if (onModify) {
      onModify(ferme);
    }
  };

  return (
    <Pressable onPress={() => onPress(ferme)}>
      <Box
        bg="$white"
        borderRadius="$lg"
        p="$4"
        mb="$3"
        borderWidth={1}
        borderColor="$coolGray200"
        borderLeftWidth={4}
        borderLeftColor="#10b981"
      >
        <HStack space="md" alignItems="center">
          <Box
            w={80}
            h={80}
            bg="$coolGray100"
            borderRadius="$lg"
            alignItems="center"
            justifyContent="center"
            overflow="hidden"
            borderWidth={2}
            borderColor="#10b98120"
          >
            {ferme.image ? (
              <Image
                source={ferme.image}
                style={{ width: 80, height: 80 }}
                resizeMode="cover"
              />
            ) : (
              <Box bg="#10b98115" w="100%" h="100%" alignItems="center" justifyContent="center">
                <MaterialIcons name="home" size={40} color="#10b981" />
              </Box>
            )}
          </Box>

          {/* Informations */}
          <VStack flex={1} space="xs">
            <Text size="lg" fontWeight="$bold" color="$text900">
              {ferme.nom}
            </Text>
            {ferme.nomUtilisateur && (
              <HStack space="sm" alignItems="center">
                <Box bg="#3b82f615" borderRadius="$sm" p="$1">
                  <MaterialIcons name="person" size={12} color="#3b82f6" />
                </Box>
                <Text size="sm" color="$text500" fontWeight="$medium">
                  {ferme.nomUtilisateur}
                </Text>
              </HStack>
            )}
            <HStack space="sm" alignItems="center" mt="$1">
              <Box bg="#ef444415" borderRadius="$sm" p="$1">
                <MaterialIcons name="location-on" size={14} color="#ef4444" />
              </Box>
              <Text size="sm" color="$text600" flex={1} fontWeight="$medium">
                {ferme.localisation}
              </Text>
            </HStack>
            <HStack space="sm" alignItems="center" mt="$1">
              <Box bg="#3b82f615" borderRadius="$sm" p="$1">
                <MaterialIcons name="pets" size={14} color="#3b82f6" />
              </Box>
              <Text size="sm" fontWeight="$semibold" color="$primary600">
                {ferme.nombreBovins} bovin{ferme.nombreBovins > 1 ? 's' : ''}
              </Text>
            </HStack>
          </VStack>

          {/* Bouton Modifier et Icône flèche */}
          <VStack alignItems="flex-end" space="sm">
            {onModify && (
              <Pressable
                onPress={handleModify}
                bg="$primary100"
                borderRadius="$md"
                p="$2"
              >
                <MaterialIcons name="edit" size={20} color="#003380" />
              </Pressable>
            )}
            <MaterialIcons name="chevron-right" size={24} color="#666" />
          </VStack>
        </HStack>
      </Box>
    </Pressable>
  );
}

