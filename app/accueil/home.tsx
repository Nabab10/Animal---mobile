import { useAuth } from '@/contexts/AuthContext';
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

  const { networkStatus } = useAuth();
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
    if (networkStatus === 'offline') {
      setError('Mode hors ligne - impossible de charger les fermes');
      setIsLoading(false);
      isFetchingRef.current = false;
      return;
    }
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
  }, [networkStatus]);

  // Charger une seule fois au montage
  useEffect(() => {
    if (!hasLoadedRef.current && networkStatus !== 'offline') {
      loadFermes();
    }
  }, [loadFermes, networkStatus]);

 
  const prevNetworkStatusRef = useRef(networkStatus);
  useEffect(() => {
    if (
      prevNetworkStatusRef.current === 'offline' &&
      networkStatus === 'online' &&
      !isFetchingRef.current
    ) {
      loadFermes();
    }
    prevNetworkStatusRef.current = networkStatus;
  }, [networkStatus, loadFermes]);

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
                  p="$8"
                  alignItems="center"
                  borderWidth={1}
                  borderColor="$coolGray200"
                  mt="$4"
                >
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
                    onModify={onModifyFerme}
                  />
                ))
              )}

              {onAddFerme && (
                <Box mt="$4" mb="$4">
                  <Button size="md" bg="$primary600" onPress={onAddFerme} w="100%">
                    <MaterialIcons name="add" size={20} color="#fff" />
                    <ButtonText ml="$2">Ajouter une ferme</ButtonText>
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
