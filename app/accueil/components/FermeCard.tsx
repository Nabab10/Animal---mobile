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
        borderRadius="$md"
        p="$4"
        mb="$3"
        borderWidth={1}
        borderColor="$coolGray200"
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
          >
            {ferme.image ? (
              <Image
                source={ferme.image}
                style={{ width: 80, height: 80 }}
                resizeMode="cover"
              />
            ) : (
              ""
            )}
          </Box>

          {/* Informations */}
          <VStack flex={1} space="xs">
            <Text size="lg" fontWeight="$bold" color="$text900">
              {ferme.nom}
            </Text>
            {ferme.nomUtilisateur && (
              <HStack space="sm" alignItems="center">
                <MaterialIcons name="person" size={14} color="#666" />
                <Text size="sm" color="$text500">
                  {ferme.nomUtilisateur}
                </Text>
              </HStack>
            )}
            <HStack space="sm" alignItems="center" mt="$1">
              <MaterialIcons name="location-on" size={16} color="#666" />
              <Text size="sm" color="$text600" flex={1}>
                {ferme.localisation}
              </Text>
            </HStack>
            <HStack space="sm" alignItems="center" mt="$1">
              <MaterialIcons name="pets" size={16} color="#003380" />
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

