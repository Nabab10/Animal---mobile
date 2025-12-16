import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import FermeCard, { Ferme } from './components/FermeCard';
import ImageCarousel from './components/ImageCarousel';

interface HomeProps {
  onSelectFerme: (ferme: Ferme) => void;
  onAddFerme?: () => void;
}

export default function Home({ onSelectFerme, onAddFerme }: HomeProps) {
  // Images pour le carrousel - vous pouvez ajouter plus d'images
  const carouselImages = [
    require('../../assets/images/AdobeStock_116017899_CS.jpg'),
    require('../../assets/images/fiches_broutard-1000x562.jpeg'),
    // Ajoutez d'autres images ici quand vous en aurez
    require('../../assets/images/images.jpeg'),
  ];

  // Données de démonstration des fermes - sera remplacé par des appels API
  const [fermes] = useState<Ferme[]>([
    {
      id: '1',
      nom: 'Ferme du Soleil',
      localisation: 'Abomey-Calavi, Bénin',
      nombreBovins: 45,
      nomUtilisateur: 'Jean Kouassi',
      image: require('../../assets/images/collection-dessins-animaux-ferme_29190-5072.jpg'),
    },
    {
      id: '2',
      nom: 'Ferme de la Paix',
      localisation: 'Cotonou, Bénin',
      nombreBovins: 32,
      nomUtilisateur: 'Marie Adjovi',
      image: require('../../assets/images/collection-dessins-animaux-ferme_29190-5072.jpg'),

    },
    {
      id: '3',
      nom: 'Ferme Les Prairies',
      localisation: 'Porto-Novo, Bénin',
      nombreBovins: 28,
      nomUtilisateur: 'Paul Toko',
      image: require('../../assets/images/collection-dessins-animaux-ferme_29190-5072.jpg'),

    },
    {
      id: '4',
      nom: 'Ferme Agricole SA',
      localisation: 'Parakou, Bénin',
      nombreBovins: 67,
      nomUtilisateur: 'Sophie Gnonlonfoun',
      image: require('../../assets/images/collection-dessins-animaux-ferme_29190-5072.jpg'),

    },
    {
      id: '5',
      nom: 'Ferme Élevage Moderne',
      localisation: 'Natitingou, Bénin',
      nombreBovins: 19,
      nomUtilisateur: 'Pierre Zinsou',
      image: require('../../assets/images/collection-dessins-animaux-ferme_29190-5072.jpg'),

    },
  ]);

  return (
    <Box flex={1} bg="$background0">
      {/* Carrousel d'images */}
      <ImageCarousel images={carouselImages} autoPlayInterval={4000} />

      {/* Liste des fermes */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="sm">
          {/* En-tête de section */}
          <Box mb="sm">
            <Text size="xl" fontWeight="$bold" color="$text900" mb="$1">
              Fermes disponibles
            </Text>
            <Text size="sm" color="$text600">
              Sélectionnez une ferme pour voir les détails des bovins
            </Text>
          </Box>

          {/* Liste des cartes de fermes */}
          {fermes.length === 0 ? (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$8"
              alignItems="center"
              borderWidth={1}
              borderColor="$coolGray200"
              mt="md"
            >
              <MaterialIcons name="agriculture" size={48} color="#ccc" />
              <Text mt="$4" size="md" color="$text600" textAlign="center" mb="$4">
                Aucune ferme disponible
              </Text>
              {onAddFerme && (
                <Button size="md" bg="$primary600" onPress={onAddFerme}>
                  <MaterialIcons name="add" size={20} color="#fff" />
                  <ButtonText ml="$2">Ajouter une ferme</ButtonText>
                </Button>
              )}
            </Box>
          ) : (
            <>
              {fermes.map((ferme) => (
                <FermeCard
                  key={ferme.id}
                  ferme={ferme}
                  onPress={onSelectFerme}
                />
              ))}
              {/* Bouton ajouter à la fin de la liste */}
              {onAddFerme && (
                <Box
                  bg="$white"
                  borderRadius="$lg"
                  p="$4"
                  mt="$2"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  borderStyle="dashed"
                >
                  <Button
                    size="md"
                    variant="outline"
                    borderColor="$primary600"
                    bg="transparent"
                    onPress={onAddFerme}
                    w="100%"
                  >
                    <MaterialIcons name="add-circle-outline" size={24} color="#003380" />
                    <ButtonText ml="$2" color="$primary600" fontWeight="$semibold">
                      Ajouter une nouvelle ferme
                    </ButtonText>
                  </Button>
                </Box>
              )}
            </>
          )}
        </VStack>
      </ScrollView>
    </Box>
  );
}