
import { MaterialIcons } from '@expo/vector-icons';
import {
    Box,
    Divider,
    HStack,
    Pressable,
    ScrollView,
    Text,
    VStack
} from '@gluestack-ui/themed';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';

// Données factices
const bovinFactice = {
  id: 1,
  nom: "Belle",
  maladies: [
    {
      nom: "Fièvre aphteuse",
      date: "10/05/2023",
      symptomes: "Fièvre élevée, aphtes dans la bouche"
    },
    {
      nom: "Brucellose",
      date: "15/06/2023",
      symptomes: "Avortement, faiblesse générale"
    }
  ],
  interventions: [
    {
      type: "vaccination",
      date: "05/05/2023",
      typeVaccination: "Fièvre aphteuse"
    },
    {
      type: "traitement",
      date: "20/06/2023",
      medicament: "Antibiotiques",
      traitement: "Traitement contre la brucellose"
    }
  ]
};

export default function HistoriquePage() {  
  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <LinearGradient
        colors={['#3b82f6', '#2563eb', '#1d4ed8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={{ width: '100%' }}
      >
        <Box pt="$4" pb="$4" px="$4">
          <HStack alignItems="center" space="md" mb="$4">
            <Pressable onPress={() => router.back()}>
              <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </Pressable>
            <VStack flex={1}>
              <Text size="xl" fontWeight="$bold" color="$white">
                Historique de {bovinFactice.nom}
              </Text>
            </VStack>
          </HStack>
        </Box>
      </LinearGradient>

      {/* Contenu */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="lg">
          {/* Section Maladies */}
          <Box
            bg="$white"
            borderRadius="$lg"
            p="$5"
            borderWidth={1}
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#ef4444"
          >
            <HStack space="sm" alignItems="center" mb="$4">
              <Box bg="#ef444420" borderRadius="$md" p="$2">
                <MaterialIcons name="local-hospital" size={20} color="#ef4444" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Maladies
              </Text>
            </HStack>
            <Divider mb="$3" />
            <VStack space="sm">
              {bovinFactice.maladies.map((maladie, index) => (
                <Box key={index}>
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    {maladie.nom}
                  </Text>
                  <Text size="xs" color="$text600">
                    {maladie.date}
                  </Text>
                  <Text size="xs" color="$text600">
                    {maladie.symptomes}
                  </Text>
                  {index < bovinFactice.maladies.length - 1 && <Divider my="$2" />}
                </Box>
              ))}
            </VStack>
          </Box>

          {/* Section Interventions */}
          <Box
            bg="$white"
            borderRadius="$lg"
            p="$5"
            borderWidth={1}
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#3b82f6"
          >
            <HStack space="sm" alignItems="center" mb="$4">
              <Box bg="#3b82f620" borderRadius="$md" p="$2">
                <MaterialIcons name="medical-services" size={20} color="#3b82f6" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Interventions
              </Text>
            </HStack>
            <Divider mb="$3" />
            <VStack space="sm">
              {bovinFactice.interventions.map((intervention, index) => (
                <Box key={index}>
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    {intervention.type}
                  </Text>
                  <Text size="xs" color="$text600">
                    {intervention.date}
                  </Text>
                  {intervention.type === 'vaccination' && (
                    <Text size="xs" color="$text600">
                      Type: {intervention.typeVaccination}
                    </Text>
                  )}
                  {intervention.type === 'traitement' && (
                    <>
                      <Text size="xs" color="$text600">
                        Médicament: {intervention.medicament}
                      </Text>
                      <Text size="xs" color="$text600">
                        Détails: {intervention.traitement}
                      </Text>
                    </>
                  )}
                  {index < bovinFactice.interventions.length - 1 && <Divider my="$2" />}
                </Box>
              ))}
            </VStack>
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}
