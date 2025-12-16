import { MaterialIcons } from '@expo/vector-icons';
import { Box, HStack, Text, VStack } from '@gluestack-ui/themed';
import { Image } from 'react-native';

export default function Home() {
  return (
    <Box flex={1} bg="#ffffff" p="$2" flexDirection="column">
      
      {/* ===== Image en haut ===== */}
      <Box mt="$17" mb="$4" alignItems="center">
  <Image
    source={require('../../assets/images/agriculture-elevage-lait-vache-ferme-bovins-veaux-cartoon-douce-l-art-hhmg93_1.jpg')}
    style={{
      width: '100%',
      height: 400,
      borderRadius: 12,
    }}
    resizeMode="cover"
  />
  <Box
    position="absolute"
    bottom={-40}
    
    width="100%"
    alignItems="center"
  >
    <Text
      fontSize={28}
      fontWeight="$bold"
      color="#151515ff"
      textAlign="center"
      style={{
        textShadowColor: 'rgba(0,0,0,0.6)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
      }}
    >
      GESTION DES BOVINS
    </Text>
  </Box>

</Box>
      
      <Box flex={1} justifyContent="flex-end">
        
        <HStack gap="$2" p="$2" justifyContent="center">
          <Box
            w={80}
            h={80}
            bg="#f0f0f0ff"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <Text fontSize={20} fontWeight={'$bold'}>60</Text>
              <Text fontWeight={600} fontStyle='italic' fontSize={13} textAlign="center">
                Nombre{'\n'}d'animal
              </Text>
            </VStack>
          </Box>

          <Box
            w={80}
            h={80}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <Text fontSize={20} fontWeight={'$bold'}>300</Text>
              <Text fontWeight="$bold" fontWeight={600} fontStyle='italic' fontSize={13} textAlign="center">
                Animaux{'\n'}malades
              </Text>
            </VStack>
          </Box>

          <Box
            w={80}
            h={80}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <Text fontSize={20} fontWeight={'$bold'}>40</Text>
              <Text fontWeight="$bold" fontWeight={600} fontStyle='italic' fontSize={13} textAlign="center">
                Animaux en{'\n'}gestation
              </Text>
            </VStack>
          </Box>

          <Box
            w={80}
            h={80}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <Text fontSize={20} fontWeight={'$bold'} color='black'>10</Text>
              <Text fontWeight="$bold" fontWeight={600} fontStyle='italic' fontSize={13} textAlign="center">
                Troupeaux{'\n'}supervisés
              </Text>
            </VStack>
          </Box>
        </HStack>
        {/* ===== Section icônes ===== */}
        <HStack justifyContent="space-around" mb="$3">
          <VStack alignItems="center" space="$1">
            <Box
              w={56}
              h={56}
              bg="#003380"
              borderRadius={9999}
              alignItems="center"
              justifyContent="center"
            >
              <MaterialIcons name="pets" size={23} color="#fff" />
            </Box>
            <Text fontSize={14} fontWeight="$medium">Animaux</Text>
          </VStack>

          <VStack alignItems="center" space="$1">
            <Box
              w={56}
              h={56}
              bg="#e94b35"
              borderRadius={9999}
              alignItems="center"
              justifyContent="center"
            >
              <MaterialIcons name="health-and-safety" size={26} color="#fff" />
            </Box>
            <Text fontSize={14} fontWeight="$medium">Santés</Text>
          </VStack>

          <VStack alignItems="center" space="$1">
            <Box
              w={56}
              h={56}
              bg="#f2b600"
              borderRadius={9999}
              alignItems="center"
              justifyContent="center"
            >
              <MaterialIcons name="email" size={23} color="#fff" />
            </Box>
            <Text fontSize={14} fontWeight="$medium">Delcom</Text>
          </VStack>

          <VStack alignItems="center" space="$1">
            <Box
              w={56}
              h={56}
              bg="#3b9448"
              borderRadius={9999}
              alignItems="center"
              justifyContent="center"
            >
              <MaterialIcons name="notifications" size={23} color="#fff" />
            </Box>
            <Text fontSize={14} fontWeight="$medium">Alertes</Text>
          </VStack>
        </HStack>

        {/* ===== Cartes ===== */}
        <HStack gap="$3" justifyContent="center">
          <Box
            w={119}
            h={100}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <MaterialIcons name="pets" size={40} color="#003380" />
              <Text fontWeight="$bold" fontSize={13} textAlign="center">
                Ajouter un{'\n'}animal
              </Text>
            </VStack>
          </Box>

          <Box
            w={119}
            h={100}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <MaterialIcons name="event-note" size={40} color="#003380" />
              <Text fontWeight="$bold" fontSize={13} textAlign="center">
                Enregistrer{'\n'}un événement
              </Text>
            </VStack>
          </Box>

          <Box
            w={119}
            h={100}
            bg="#f0f0f0"
            borderRadius="$lg"
            borderWidth={1}
            borderColor="#ccc"
            alignItems="center"
            justifyContent="center"
          >
            <VStack space="$1" alignItems="center">
              <MaterialIcons name="insert-chart" size={40} color="#003380" />
              <Text fontWeight="$bold" fontSize={13} textAlign="center">
                Performance{'\n'}zootechniques
              </Text>
            </VStack>
          </Box>
        </HStack>

      </Box>
    </Box>
  );
}
