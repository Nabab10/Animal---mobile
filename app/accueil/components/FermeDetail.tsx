import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  Center,
  HStack,
  Input,
  InputField,
  Pressable,
  ScrollView,
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet } from 'react-native';

import { useToast } from '@/hooks/useToast';
import { bovinService } from '@/services/bovinService';
import { Ferme } from '@/types';
import PieChart from './PieChart';

const styles = StyleSheet.create({
  gradientHeader: {
    width: '100%',
  },
});

export interface Bovin {
  id: string;
  nom: string;
  numeroIdentification: string;
  age: number; // Age en jours
  age_years?: number; // Années complètes
  age_months?: number; // Mois restants après les années
  age_days?: number; // Jours restants après les années et mois
  age_formatted?: string; // Format lisible (ex: "1 an 3 mois 5 jours", "7 mois 12 jours")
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
  parentId?: string | number | null;
  parent?: {
    id: string | number;
    nom?: string;
    numero_identification?: string;
  } | null;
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
  const { show: showToast } = useToast();
  const [bovins, setBovins] = useState<Bovin[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [from, setFrom] = useState<number>(0);
  const [to, setTo] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Fonction pour charger les bovins
  const loadBovins = async (page: number = 1) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await bovinService.listByFerme(ferme.id, page, 10);
    
      const mappedBovins: Bovin[] = (response.data || []).map((b: any) => {
        // Utiliser age_formatted du backend (qui inclut maintenant les mois)
        return {
        id: String(b.id),
        nom: b.nom || '',
        numeroIdentification: b.numero_identification || '',
        age: b.age || 0, // Age en jours
        age_years: b.age_years,
        age_months: b.age_months,
        age_days: b.age_days,
        age_formatted: b.age_formatted,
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
        parentId: b.parent_id,
        parent: b.parent ? {
          id: b.parent.id,
          nom: b.parent.nom,
          numero_identification: b.parent.numero_identification,
        } : null,
      };
      });
      setBovins(mappedBovins);
      setCurrentPage(response.current_page || 1);
      setLastPage(response.last_page || 1);
      setTotal(response.total || 0);
      setFrom(response.from || 0);
      setTo(response.to || 0);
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
    loadBovins(1);
    setCurrentPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ferme.id]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadBovins(page);
  };

  // Filtrer les bovins selon le terme de recherche
  const filteredBovins = useMemo(() => {
    if (!searchTerm.trim()) {
      return bovins;
    }
    const search = searchTerm.toLowerCase().trim();
    return bovins.filter((bovin) => {
      const nom = bovin.nom?.toLowerCase() || '';
      const race = bovin.race?.toLowerCase() || '';
      const age = bovin.age_formatted?.toLowerCase() || '';
      return nom.includes(search) || race.includes(search) || age.includes(search);
    });
  }, [bovins, searchTerm]);

  // Calculer les statistiques pour le graphique
  const chartData = useMemo(
    () => [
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

  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <LinearGradient
        colors={['#3b82f6', '#2563eb', '#1d4ed8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientHeader}
      >
        <Box pt="$4" pb="$4" px="$4">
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
      </LinearGradient>

      {/* Liste des bovins */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="md">
          <HStack justifyContent="space-between" alignItems="center" mb="$2">
            <HStack space="sm" alignItems="center">
              <Box bg="#3b82f620" borderRadius="$md" p="$2">
                <MaterialIcons name="pets" size={20} color="#3b82f6" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Listes des bovins
              </Text>
            </HStack>
            <Button
              size="sm"
              bg="$primary600"
              onPress={() => onAddBovin(ferme)}
            >
              <MaterialIcons name="add" size={20} color="#fff" />
              <ButtonText ml="$2">Ajouter</ButtonText>
            </Button>
          </HStack>

          {/* Champ de recherche */}
          <Box mb="$3" position="relative">
            <Input
              variant="outline"
              size="md"
              borderColor="$coolGray300"
              borderRadius="$lg"
            >
              <InputField
                placeholder="Rechercher par nom, race ou âge..."
                value={searchTerm}
                onChangeText={setSearchTerm}
                pl="$10"
                pr={searchTerm.length > 0 ? "$10" : "$4"}
              />
            </Input>
            <Box position="absolute" left="$3" top="50%" style={{ transform: [{ translateY: -10 }] }}>
              <MaterialIcons name="search" size={20} color="#9ca3af" />
            </Box>
            {searchTerm.length > 0 && (
              <Pressable
                position="absolute"
                right="$3"
                top="50%"
                style={{ transform: [{ translateY: -10 }] }}
                onPress={() => setSearchTerm('')}
              >
                <MaterialIcons name="close" size={20} color="#9ca3af" />
              </Pressable>
            )}
          </Box>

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
                onPress={() => loadBovins(currentPage)}
                mt="$2"
              >
                <ButtonText>Réessayer</ButtonText>
              </Button>
            </Box>
          ) : filteredBovins.length === 0 && searchTerm.trim() ? (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$8"
              alignItems="center"
              borderWidth={1}
              borderColor="$coolGray200"
              mt="$4"
            >
              <Box bg="#ef444420" borderRadius="$full" p="$4" mb="$4">
                <MaterialIcons name="search-off" size={48} color="#ef4444" />
              </Box>
              <Text size="md" color="$text600" textAlign="center">
                Aucun bovin trouvé pour &quot;{searchTerm}&quot;
              </Text>
            </Box>
          ) : filteredBovins.length === 0 ? (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$8"
              alignItems="center"
              borderWidth={1}
              borderColor="$coolGray200"
              mt="$4"
            >
              <Box bg="#10b98120" borderRadius="$full" p="$4" mb="$4">
                <MaterialIcons name="pets" size={48} color="#10b981" />
              </Box>
              <Text size="md" color="$text600" textAlign="center" mb="$4">
                Aucun bovin enregistré
              </Text>
              <Button
                size="md"
                bg="$primary600"
                onPress={() => onAddBovin(ferme)}
                borderRadius="$lg"
                w="100%"
              >
                <Box bg="rgba(255,255,255,0.2)" borderRadius="$full" p="$1">
                  <MaterialIcons name="add" size={20} color="#fff" />
                </Box>
                <ButtonText ml="$2" fontWeight="$semibold">Ajouter le premier bovin</ButtonText>
              </Button>
            </Box>
          ) : (
            filteredBovins.map((bovin) => (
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
                  borderLeftWidth={4}
                  borderLeftColor="#3b82f6"
                >
                <HStack space="lg" alignItems="center">
                  {/* Image bovin */}
                  <Box
                    w={50}
                    h={50}
                    borderRadius="$full"
                    overflow="hidden"
                    alignItems="center"
                    justifyContent="center"
                    borderWidth={2}
                    borderColor="#3b82f620"
                  >
                    <Image
                      source={require('../../../assets/images/bovins.png')}
                      style={{ width: 50, height: 50 }}
                      resizeMode="cover"
                    />
                  </Box>

                  {/* Informations */}
                  <VStack flex={1} space="xs">
                    <Text size="md" fontWeight="$bold" color="$text900">
                      {bovin.nom}
                    </Text>
                    <HStack space="md" flexWrap="wrap">
                      <HStack space="xs" alignItems="center">
                        <Box
                          bg="#3b82f615"
                          borderRadius="$sm"
                          p="$1"
                        >
                          <MaterialIcons name="tag" size={14} color="#3b82f6" />
                        </Box>
                        <Text size="sm" color="$text600" fontWeight="$medium">
                          {bovin.numeroIdentification}
                        </Text>
                      </HStack>
                      <HStack space="xs" alignItems="center">
                        <Box
                          bg="#f59e0b15"
                          borderRadius="$sm"
                          p="$1"
                        >
                          <MaterialIcons name="cake" size={14} color="#f59e0b" />
                        </Box>
                        <Text size="sm" color="$text600" fontWeight="$medium">
                          {bovin.age_formatted || 'Non renseigné'}
                        </Text>
                      </HStack>
                    </HStack>
                    <HStack space="xs" alignItems="center">
                      <Box
                        bg="#10b98115"
                        borderRadius="$sm"
                        p="$1"
                      >
                        <MaterialIcons name="category" size={12} color="#10b981" />
                      </Box>
                      <Text size="sm" color="$text500">
                        Race: {bovin.race}
                      </Text>
                    </HStack>
                    {bovin.parent && (
                      <HStack space="xs" alignItems="center" mt="$1">
                        <Box
                          bg="#f9731615"
                          borderRadius="$sm"
                          p="$1"
                        >
                          <MaterialIcons name="family-restroom" size={12} color="#f97316" />
                        </Box>
                        <Text size="sm" color="$text500">
                          Parent: {bovin.parent.nom || bovin.parent.numero_identification}
                        </Text>
                      </HStack>
                    )}
                  </VStack>
                </HStack>
              </Box>
              </Pressable>
            ))
          )}

          {/* Pagination */}
          {total > 0 && !searchTerm.trim() && (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$4"
              mt="$4"
              borderWidth={1}
              borderColor="$coolGray200"
            >
              <VStack space="md" alignItems="center">
                <Text size="sm" color="$text500" textAlign="center">
                  Affichage de {from} à {to} sur {total} bovin{total > 1 ? 's' : ''}
                </Text>
                <HStack space="md" alignItems="center" justifyContent="center">
                  <Pressable
                    onPress={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1 || isLoading}
                    style={{
                      opacity: currentPage === 1 || isLoading ? 0.5 : 1,
                    }}
                  >
                    <Box
                      bg={currentPage === 1 ? "$coolGray100" : "$primary50"}
                      borderRadius="$full"
                      p="$2"
                      borderWidth={1}
                      borderColor={currentPage === 1 ? "$coolGray300" : "$primary300"}
                    >
                      <MaterialIcons 
                        name="chevron-left" 
                        size={24} 
                        color={currentPage === 1 ? "#999" : "#003380"} 
                      />
                    </Box>
                  </Pressable>
                  
                  <Box
                    bg="$primary50"
                    borderRadius="$md"
                    px="$4"
                    py="$2"
                    minWidth={100}
                    alignItems="center"
                  >
                    <Text size="sm" fontWeight="$semibold" color="$primary600">
                      {currentPage} / {lastPage}
                    </Text>
                  </Box>
                  
                  <Pressable
                    onPress={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === lastPage || isLoading}
                    style={{
                      opacity: currentPage === lastPage || isLoading ? 0.5 : 1,
                    }}
                  >
                    <Box
                      bg={currentPage === lastPage ? "$coolGray100" : "$primary50"}
                      borderRadius="$full"
                      p="$2"
                      borderWidth={1}
                      borderColor={currentPage === lastPage ? "$coolGray300" : "$primary300"}
                    >
                      <MaterialIcons 
                        name="chevron-right" 
                        size={24} 
                        color={currentPage === lastPage ? "#999" : "#003380"} 
                      />
                    </Box>
                  </Pressable>
                </HStack>
              </VStack>
            </Box>
          )}

          {/* Graphique circulaire des statistiques */}
          {bovins.length > 0 && (
            <Box
              bg="$white"
              borderRadius="$lg"
              p="$4"
              mt="$4"
              borderWidth={1}
              borderColor="$coolGray200"
              borderLeftWidth={4}
              borderLeftColor="#10b981"
            >
              <HStack space="sm" alignItems="center" justifyContent="center" mb="$4">
                <Box bg="#10b98120" borderRadius="$md" p="$2">
                  <MaterialIcons name="bar-chart" size={20} color="#10b981" />
                </Box>
                <Text size="lg" fontWeight="$bold" color="$text900">
                  Statistiques du troupeau
                </Text>
              </HStack>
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

