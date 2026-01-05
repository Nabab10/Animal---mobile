import { useToast } from '@/hooks/useToast';
import { fermeService } from '@/services/fermeService';
import { Ferme } from '@/types';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  Center,
  HStack,
  ScrollView,
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useCallback, useEffect, useRef, useState } from 'react';

import FermeCard from './components/FermeCard';
import ImageCarousel from './components/ImageCarousel';

interface HomeProps {
  onSelectFerme: (ferme: Ferme) => void;
  onAddFerme?: () => void;
  onModifyFerme?: (ferme: Ferme) => void;
}

export default function Home({ onSelectFerme, onAddFerme, onModifyFerme }: HomeProps) {
  const carouselImages = [
    require('../../assets/images/AdobeStock_116017899_CS.jpg'),
    require('../../assets/images/fiches_broutard-1000x562.jpeg'),
    require('../../assets/images/images.jpeg'),
  ];

  const { show: showToast } = useToast();

  const [fermes, setFermes] = useState<Ferme[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isFetchingRef = useRef(false);
  const hasLoadedRef = useRef(false);
  const showToastRef = useRef(showToast);


  useEffect(() => {
    showToastRef.current = showToast;
  }, [showToast]);

  const loadFermes = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fermeService.list();
      setFermes(data);
      hasLoadedRef.current = true;
    } catch (err: any) {
      const message = err?.message || 'Erreur lors du chargement des fermes';
      setError(message);
      showToastRef.current({
        title: 'Erreur',
        description: message,
        status: 'error',
      });
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, []);

  // Charger une seule fois au montage
  useEffect(() => {
    if (!hasLoadedRef.current) {
      loadFermes();
    }
  }, [loadFermes]);

  return (
    <Box flex={1} bg="$background0">
      {/* Carrousel d'images */}
      <ImageCarousel images={carouselImages} autoPlayInterval={4000} />

      {/* Liste des fermes */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="sm">
          <Box mb="$4">
            <HStack space="sm" alignItems="center" mb="$2">
              <Box bg="#3b82f620" borderRadius="$md" p="$2">
                <MaterialIcons name="home" size={22} color="#3b82f6" />
              </Box>
              <Text size="xl" fontWeight="$bold" color="$text900">
                Fermes disponibles
              </Text>
            </HStack>
            <Text size="sm" color="$text600" ml="$10">
              Sélectionnez une ferme pour voir les détails des bovins
            </Text>
          </Box>
          {isLoading ? (
            <Center py="$10">
              <Spinner size="large" color="$primary600" />
              <Text mt="$3" color="$text600">
                Chargement des fermes...
              </Text>
            </Center>
          ) : (
            <>
              {error && (
                <Box
                  bg="$red50"
                  borderWidth={1}
                  borderColor="$red200"
                  borderRadius="$md"
                  p="$3"
                  mb="$2"
                >
                  <HStack space="sm" alignItems="center" justifyContent="space-between">
                    <Text flex={1} color="$red700">
                      {error}
                    </Text>
                    <Button size="sm" bg="$primary600" onPress={loadFermes}>
                      <ButtonText>Réessayer</ButtonText>
                    </Button>
                  </HStack>
                  </Box>
                )}

              {fermes.length === 0 ? (
                <Box
                  bg="$white"
                  p="$8"
                  alignItems="center"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  borderRadius="$lg"
                  mt="$4"
                >
                  <Box bg="#3b82f620" borderRadius="$full" p="$4" mb="$4">
                    <MaterialIcons name="home" size={48} color="#3b82f6" />
                  </Box>
                  <Text size="md" color="$text600" textAlign="center">
                    Aucune ferme disponible
                  </Text>
                </Box>
              ) : (
                fermes.map((ferme) => (
                  <FermeCard
                    key={ferme.id}
                    ferme={ferme}
                    onPress={onSelectFerme}
                    onModify={onModifyFerme}
                  />
                ))
              )}

              {onAddFerme && (
                <Box mt="$4" mb="$4">
                  <Button 
                    size="md" 
                    bg="$primary600" 
                    onPress={onAddFerme} 
                    w="100%"
                    borderRadius="$lg"
                  >
                    <Box bg="rgba(255,255,255,0.2)" borderRadius="$full" p="$1">
                      <MaterialIcons name="add" size={20} color="#fff" />
                    </Box>
                    <ButtonText ml="$2" fontWeight="$semibold">Ajouter une ferme</ButtonText>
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
