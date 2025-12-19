import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  Center,
  HStack,
  Pressable,
  ScrollView,
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useEffect, useMemo, useState } from 'react';

import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { bovinService } from '@/services/bovinService';
import { Ferme } from '@/types';
import PieChart from './PieChart';

export interface Bovin {
  id: string;
  nom: string;
  numeroIdentification: string;
  age: number;
  race: string;
  statut: 'sain' | 'malade' | 'gestation';
  dateNaissance?: string;
  sexe?: string;
  poids?: number;
  maladie?: string;
  dateDerniereVaccination?: string;
  dateProchaineVaccination?: string;
  medicaments?: string;
  dateDerniereInsemination?: string;
  dateAccouchementPrevu?: string;
  nombreVeaux?: number;
  regimeAlimentaire?: string;
  supplements?: string;
  productionLaitiere?: number;
  dureeLactation?: number;
  dateAcquisition?: string;
  origine?: string;
  notes?: string;
}

interface FermeDetailProps {
  ferme: Ferme;
  onBack: () => void;
  onAddBovin: (ferme: Ferme) => void;
  onSelectBovin?: (bovin: Bovin) => void;
}

export default function FermeDetail({
  ferme,
  onBack,
  onAddBovin,
  onSelectBovin,
}: FermeDetailProps) {
  const { networkStatus } = useAuth();
  const { show: showToast } = useToast();
  const [bovins, setBovins] = useState<Bovin[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fonction pour charger les bovins
  const loadBovins = async () => {
    if (networkStatus === 'offline') {
      setError('Mode hors ligne - impossible de charger les bovins');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await bovinService.listByFerme(ferme.id);
    
      const mappedBovins: Bovin[] = data.map((b: any) => ({
        id: String(b.id),
        nom: b.nom || '',
        numeroIdentification: b.numero_identification || '',
        age: b.age || 0,
        race: b.race || '',
        statut: b.statut || 'sain',
        dateNaissance: b.date_naissance,
        sexe: b.sexe,
        poids: b.poids,
        maladie: b.maladie,
        dateDerniereVaccination: b.date_derniere_vaccination,
        dateProchaineVaccination: b.date_prochaine_vaccination,
        medicaments: b.medicaments,
        dateDerniereInsemination: b.date_derniere_insemination,
        dateAccouchementPrevu: b.date_accouchement_prevu,
        nombreVeaux: b.nombre_veaux,
        regimeAlimentaire: b.regime_alimentaire,
        supplements: b.supplements,
        productionLaitiere: b.production_laitiere,
        dureeLactation: b.duree_lactation,
        dateAcquisition: b.date_acquisition,
        origine: b.origine,
        notes: b.notes,
      }));
      setBovins(mappedBovins);
    } catch (err: any) {
      const message = err?.message || 'Erreur lors du chargement des bovins';
      setError(message);
      showToast({
        title: 'Erreur',
        description: message,
        status: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBovins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ferme.id]);

  // Calculer les statistiques pour le graphique
  const chartData = useMemo(
    () => [
      {
        label: 'Sains',
        value: bovins.filter((b) => b.statut === 'sain').length,
        color: '#10b981', // green-600
      },
      {
        label: 'En gestation',
        value: bovins.filter((b) => b.statut === 'gestation').length,
        color: '#f59e0b', // yellow-600
      },
      {
        label: 'Malades',
        value: bovins.filter((b) => b.statut === 'malade').length,
        color: '#ef4444', // red-600
      },
    ],
    [bovins]
  );

  const getStatutColor = (statut: Bovin['statut']) => {
    switch (statut) {
      case 'sain':
        return '$green600';
      case 'malade':
        return '$red600';
      case 'gestation':
        return '$yellow600';
      default:
        return '$coolGray600';
    }
  };

  const getStatutIcon = (statut: Bovin['statut']) => {
    switch (statut) {
      case 'sain':
        return 'check-circle';
      case 'malade':
        return 'health-and-safety';
      case 'gestation':
        return 'pregnant-woman';
      default:
        return 'help';
    }
  };

  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <Box bg="$primary600" pt="$12" pb="$4" px="$4">
        <HStack alignItems="center" space="md" mb="$4">
          <Pressable onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <VStack flex={1}>
            <Text size="xl" fontWeight="$bold" color="$white">
              {ferme.nom}
            </Text>
            <HStack space="sm" alignItems="center" mt="$1">
              <MaterialIcons name="location-on" size={16} color="#fff" />
              <Text size="sm" color="$white" opacity={0.9}>
                {ferme.localisation}
              </Text>
            </HStack>
          </VStack>
        </HStack>

      </Box>

      {/* Liste des bovins */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="md">
          <HStack justifyContent="space-between" alignItems="center" mb="$2">
            <Text size="lg" fontWeight="$bold" color="$text900">
              Liste des bovins
            </Text>
            <Button
              size="sm"
              bg="$primary600"
              onPress={() => onAddBovin(ferme)}
            >
              <MaterialIcons name="add" size={20} color="#fff" />
              <ButtonText ml="$2">Ajouter</ButtonText>
            </Button>
          </HStack>

          {isLoading ? (
            <Center py="$10">
              <Spinner size="large" color="$primary600" />
              <Text mt="$3" color="$text600">
                Chargement des bovins...
              </Text>
            </Center>
          ) : error ? (
            <Box
              bg="$red50"
              borderWidth={1}
              borderColor="$red200"
              borderRadius="$md"
              p="$3"
            >
              <Text color="$red700" textAlign="center">
                {error}
              </Text>
              <Button
                size="sm"
                bg="$primary600"
                onPress={loadBovins}
                mt="$2"
              >
                <ButtonText>Réessayer</ButtonText>
              </Button>
            </Box>
          ) : bovins.length === 0 ? (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$8"
              alignItems="center"
              borderWidth={1}
              borderColor="$coolGray200"
            >
              <MaterialIcons name="pets" size={48} color="#ccc" />
              <Text mt="$4" size="md" color="$text600" textAlign="center">
                Aucun bovin enregistré
              </Text>
              <Button
                mt="$4"
                size="sm"
                bg="$primary600"
                onPress={() => onAddBovin(ferme)}
              >
                <ButtonText>Ajouter le premier bovin</ButtonText>
              </Button>
            </Box>
          ) : (
            bovins.map((bovin) => (
              <Pressable
                key={bovin.id}
                onPress={() => onSelectBovin?.(bovin)}
              >
                <Box
                  bg="$white"
                  borderRadius="$lg"
                  p="$4"
                  mb="$3"
                  borderWidth={1}
                  borderColor="$coolGray200"
                >
                <HStack space="lg" alignItems="center">
                  {/* Icône statut */}
                  <Box
                    w={50}
                    h={50}
                    bg={`${getStatutColor(bovin.statut)}20`}
                    borderRadius="$full"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <MaterialIcons
                      name={getStatutIcon(bovin.statut)}
                      size={24}
                      color={getStatutColor(bovin.statut).replace('$', '#')}
                    />
                  </Box>

                  {/* Informations */}
                  <VStack flex={1} space="xs">
                    <Text size="md" fontWeight="$bold" color="$text900">
                      {bovin.nom}
                    </Text>
                    <HStack space="md" flexWrap="wrap">
                      <HStack space="xs" alignItems="center">
                        <MaterialIcons name="tag" size={14} color="#666" />
                        <Text size="sm" color="$text600">
                          {bovin.numeroIdentification}
                        </Text>
                      </HStack>
                      <HStack space="xs" alignItems="center">
                        <MaterialIcons name="cake" size={14} color="#666" />
                        <Text size="sm" color="$text600">
                          {bovin.age} ans
                        </Text>
                      </HStack>
                    </HStack>
                    <Text size="sm" color="$text500">
                      Race: {bovin.race}
                    </Text>
                  </VStack>

                  {/* Badge statut */}
                  <Box
                    bg={getStatutColor(bovin.statut)}
                    px="$2"
                    py="$1"
                    borderRadius="$full"
                  >
                    <Text size="xs" color="$white" fontWeight="$semibold">
                      {bovin.statut.charAt(0).toUpperCase() +
                        bovin.statut.slice(1)}
                    </Text>
                  </Box>
                </HStack>
              </Box>
              </Pressable>
            ))
          )}

          {/* Graphique circulaire des statistiques - En bas comme demandé */}
          {bovins.length > 0 && (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$4"
              mt="$4"
              borderWidth={1}
              borderColor="$coolGray200"
            >
              <Text size="lg" fontWeight="$bold" color="$text900" mb="$4" textAlign="center">
                Statistiques du troupeau
              </Text>
              <PieChart
                data={chartData}
                size={220}
              />
            </Box>
          )}
        </VStack>
      </ScrollView>
    </Box>
  );
}

