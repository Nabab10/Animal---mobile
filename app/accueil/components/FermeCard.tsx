import { MaterialIcons } from '@expo/vector-icons';
import {
    Box,
    HStack,
    Pressable,
    Text,
    VStack,
} from '@gluestack-ui/themed';
import { Image } from 'react-native';

export interface Ferme {
  id: string;
  nom: string;
  localisation: string;
  nombreBovins: number;
  image?: any;
  nomUtilisateur?: string;
}

interface FermeCardProps {
  ferme: Ferme;
  onPress: (ferme: Ferme) => void;
}

export default function FermeCard({ ferme, onPress }: FermeCardProps) {
  return (
    <Pressable onPress={() => onPress(ferme)}>
      <Box
        bg="$white"
        borderRadius="$lg"
        p="$4"
        mb="$3"
        borderWidth={1}
        borderColor="$coolGray200"
      >
        <HStack space="md" alignItems="center">
          {/* Image ou icône par défaut */}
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
              <MaterialIcons name="agriculture" size={40} color="#003380" />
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

          {/* Icône flèche */}
          <MaterialIcons name="chevron-right" size={24} color="#666" />
        </HStack>
      </Box>
    </Pressable>
  );
}

