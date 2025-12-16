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
          <Box mb="$2">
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
              mt="$4"
            >
              <MaterialIcons name="agriculture" size={48} color="#ccc" />
              <Text mt="$4" size="md" color="$text600" textAlign="center">
                Aucune ferme disponible
              </Text>
            </Box>
          ) : (
            fermes.map((ferme) => (
              <FermeCard
                key={ferme.id}
                ferme={ferme}
                onPress={onSelectFerme}
              />
            ))
          )}

          {/* Bouton Ajouter une ferme - En bas */}
          {onAddFerme && (
            <Box mt="$4" mb="$4">
              <Button size="md" bg="$primary600" onPress={onAddFerme} w="100%">
                <MaterialIcons name="add" size={20} color="#fff" />
                <ButtonText ml="$2">Ajouter une ferme</ButtonText>
              </Button>
            </Box>
          )}
        </VStack>
      </ScrollView>
    </Box>
  );
}
