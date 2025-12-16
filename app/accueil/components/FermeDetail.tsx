import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useMemo, useState } from 'react';

import PieChart from './PieChart';
import { Ferme } from './FermeCard';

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
  // Données de démonstration - sera remplacé par des appels API
  const [bovins] = useState<Bovin[]>([
    {
      id: '1',
      nom: 'Bella',
      numeroIdentification: 'BV-001',
      age: 3,
      race: 'Holstein',
      statut: 'sain',
      dateNaissance: '2021-01-15',
      sexe: 'Femelle',
      poids: 580,
      dateDerniereVaccination: '2024-01-10',
      dateProchaineVaccination: '2024-07-10',
      productionLaitiere: 28,
      dureeLactation: 305,
      regimeAlimentaire: 'Fourrage + Concentrés',
      dateAcquisition: '2021-01-20',
      origine: 'Ferme Les Prairies',
      notes: 'Bovin en excellente santé, production laitière stable.',
    },
    {
      id: '2',
      nom: 'Luna',
      numeroIdentification: 'BV-002',
      age: 5,
      race: 'Charolaise',
      statut: 'gestation',
      dateNaissance: '2019-03-20',
      sexe: 'Femelle',
      poids: 650,
      dateDerniereInsemination: '2023-12-15',
      dateAccouchementPrevu: '2024-09-20',
      nombreVeaux: 3,
      dateDerniereVaccination: '2023-11-05',
      regimeAlimentaire: 'Pâturage + Compléments',
      dateAcquisition: '2019-04-01',
      origine: 'Élevage Moderne',
      notes: 'Très bonne reproductrice, trois veaux en bonne santé.',
    },
    {
      id: '3',
      nom: 'Max',
      numeroIdentification: 'BV-003',
      age: 2,
      race: 'Limousine',
      statut: 'malade',
      dateNaissance: '2022-06-10',
      sexe: 'Mâle',
      poids: 420,
      maladie: 'Fièvre aphteuse',
      medicaments: 'Antibiotiques (amoxicilline)',
      dateDerniereVaccination: '2023-08-15',
      regimeAlimentaire: 'Fourrage + Vitamines',
      dateAcquisition: '2022-07-01',
      origine: 'Ferme du Soleil',
      notes: 'Traitement en cours, surveillance quotidienne recommandée.',
    },
  ]);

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
        <HStack alignItems="center" space="$3" mb="$4">
          <Pressable onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <VStack flex={1}>
            <Text size="xl" fontWeight="$bold" color="$white">
              {ferme.nom}
            </Text>
            <HStack space="$2" alignItems="center" mt="$1">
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
        <VStack space="$3">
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

          {bovins.length === 0 ? (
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
                <HStack space="$4" alignItems="center">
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
                  <VStack flex={1} space="$1">
                    <Text size="md" fontWeight="$bold" color="$text900">
                      {bovin.nom}
                    </Text>
                    <HStack space="$3" flexWrap="wrap">
                      <HStack space="$1" alignItems="center">
                        <MaterialIcons name="tag" size={14} color="#666" />
                        <Text size="sm" color="$text600">
                          {bovin.numeroIdentification}
                        </Text>
                      </HStack>
                      <HStack space="$1" alignItems="center">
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
              mt="md"
              borderWidth={1}
              borderColor="$coolGray200"
            >
              <Text size="lg" fontWeight="$bold" color="$text900" mb="md" textAlign="center">
                Statistiques du troupeau
              </Text>
              <PieChart
                data={useMemo(
                  () => [
                    {
                      label: 'Sains',
                      value: bovins.filter((b) => b.statut === 'sain').length,
                      color: '#10b981', // green-600
                    },
                    {
                      label: 'En gestation',
                      value: bovins.filter((b) => b.statut === 'gestation')
                        .length,
                      color: '#f59e0b', // yellow-600
                    },
                    {
                      label: 'Malades',
                      value: bovins.filter((b) => b.statut === 'malade').length,
                      color: '#ef4444', // red-600
                    },
                  ],
                  [bovins]
                )}
                size={220}
              />
            </Box>
          )}
        </VStack>
      </ScrollView>
    </Box>
  );
}

