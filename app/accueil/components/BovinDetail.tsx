import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Divider,
  HStack,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';

import { Bovin } from './FermeDetail';

interface BovinDetailProps {
  bovin: Bovin;
  onBack: () => void;
}

export default function BovinDetail({ bovin, onBack }: BovinDetailProps) {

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

  const getStatutIcon = (statut: Bovin['statut']): keyof typeof MaterialIcons.glyphMap => {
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

  // Formater la date de YYYY-MM-DD vers JJ/MM/AAAA
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return dateString; // Retourner la date originale si erreur de parsing
    }
  };

  const InfoRow = ({
    icon,
    label,
    value,
  }: {
    icon: keyof typeof MaterialIcons.glyphMap;
    label: string;
    value: string | number | undefined;
  }) => (
    <HStack justifyContent="space-between" alignItems="center" py="$2">
      <HStack space="md" alignItems="center" flex={1}>
        <MaterialIcons name={icon} size={20} color="#666" />
        <Text size="sm" color="$text600" flex={1}>
          {label}
        </Text>
      </HStack>
      <Text size="sm" fontWeight="$semibold" color="$text900" flex={1} textAlign="right">
        {value || 'Non renseigné'}
      </Text>
    </HStack>
  );

  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <Box bg="$primary600" pt="$6" pb="$4" px="$4">
        <HStack alignItems="center" space="md" mb="$4">
          <Pressable onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <VStack flex={1}>
            <Text size="xl" fontWeight="$bold" color="$white">
              {bovin.nom}
            </Text>
            <Text size="sm" color="$white" opacity={0.9} mt="$1">
              {bovin.numeroIdentification}
            </Text>
          </VStack>
          {/* Badge statut */}
          <Box
            bg={getStatutColor(bovin.statut)}
            px="$3"
            py="$1.5"
            borderRadius="$full"
          >
            <HStack space="xs" alignItems="center">
              <MaterialIcons
                name={getStatutIcon(bovin.statut)}
                size={16}
                color="#fff"
              />
              <Text size="xs" color="$white" fontWeight="$semibold">
                {bovin.statut.charAt(0).toUpperCase() + bovin.statut.slice(1)}
              </Text>
            </HStack>
          </Box>
        </HStack>
      </Box>

      {/* Contenu défilable */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="lg">
          {/* Informations générales */}
          <Box
            bg="$white"
            borderRadius="$lg"
            p="$5"
            borderWidth={1}
            borderColor="$coolGray200"
          >
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Informations générales
            </Text>
            <Divider mb="$3" />
            <VStack space="sm">
              <InfoRow
                icon="tag"
                label="Numéro d'identification"
                value={bovin.numeroIdentification}
              />
              <Divider />
              <InfoRow icon="pets" label="Nom" value={bovin.nom} />
              <Divider />
              <InfoRow icon="category" label="Race" value={bovin.race} />
              <Divider />
              <InfoRow 
                icon="cake" 
                label="Âge" 
                value={bovin.age_formatted || `${bovin.age} jour${bovin.age > 1 ? 's' : ''}`} 
              />
              <Divider />
              <InfoRow
                icon="event"
                label="Date de naissance"
                value={bovin.dateNaissance ? formatDate(bovin.dateNaissance) : undefined}
              />
              <Divider />
              <InfoRow
                icon="wc"
                label="Sexe"
                value={bovin.sexe || 'Non renseigné'}
              />
            </VStack>
          </Box>

          {/* Informations de santé */}
          <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
            Suivi sanitaire
            </Text>
            <Divider mb="$3" />
            <VStack space="sm">
              <InfoRow
                icon="health-and-safety"
                label="Statut de santé"
                value={bovin.statut.charAt(0).toUpperCase() + bovin.statut.slice(1)}
              />
              <Divider />
              <InfoRow icon="local-hospital" label="Maladie" value={bovin.maladie || undefined} />
              <Divider />
              <InfoRow
                icon="medical-services"
                label="Interventions"
                value={undefined}
              />
              <Divider />
              {bovin.dateDerniereVaccination && (
                <>
                  <InfoRow
                    icon="vaccines"
                    label="Dernière vaccination"
                    value={bovin.dateDerniereVaccination}
                  />
                  <Divider />
                </>
              )}
              {bovin.dateProchaineVaccination && (
                <>
                  <InfoRow
                    icon="event-available"
                    label="Prochaine vaccination"
                    value={bovin.dateProchaineVaccination}
                  />
                  <Divider />
                </>
              )}
              {bovin.medicaments && (
                <>
                  <InfoRow
                    icon="medication"
                    label="Médicaments en cours"
                    value={bovin.medicaments}
                  />
                  <Divider />
                </>
              )}
            </VStack>
          </Box>

          {/* Performances zootechniques */}
          <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Performances zootechniques
            </Text>
            <Divider mb="$3" />

            {/* Poids */}
            <VStack space="sm" mb="$4">
              <Text size="md" fontWeight="$semibold" color="$text900" mb="$2">
                Poids
              </Text>
              <InfoRow
                icon="scale"
                label="Poids naissance (kg)"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="scale"
                label="Poids au sevrage (kg)"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="scale"
                label="Poids à 1 an (kg)"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="scale"
                label="Poids adulte (kg)"
                value={bovin.poids ? `${bovin.poids} kg` : undefined}
              />
              <Divider />
              <InfoRow
                icon="assessment"
                label="Note d'état corporel (NEC)"
                value={undefined}
              />
            </VStack>

            {/* Production laitière */}
            <Divider mb="$3" />
            <VStack space="sm" mb="$4">
              <Text size="md" fontWeight="$semibold" color="$text900" mb="$2">
                Production laitière
              </Text>
              <InfoRow
                icon="water-drop"
                label="Quantité de lait (L/jour)"
                value={bovin.productionLaitiere !== undefined ? `${bovin.productionLaitiere} L/jour` : undefined}
              />
              <Divider />
              <InfoRow
                icon="science"
                label="Qualité du lait"
                value={undefined}
              />
            </VStack>

            {/* Reproduction */}
            <Divider mb="$3" />
            <VStack space="sm" mb="$4">
              <Text size="md" fontWeight="$semibold" color="$text900" mb="$2">
                Reproduction
              </Text>
              <InfoRow
                icon="vpn-key"
                label="Type de reproduction"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="pregnant-woman"
                label="Diagnostic de gestation"
                value={bovin.statut === 'gestation' ? 'En gestation' : undefined}
              />
              <Divider />
              <InfoRow
                icon="event"
                label="Dernière insémination"
                value={bovin.dateDerniereInsemination ? formatDate(bovin.dateDerniereInsemination) : undefined}
              />
              <Divider />
              <InfoRow
                icon="calendar-today"
                label="Date d'accouchement prévu"
                value={bovin.dateAccouchementPrevu ? formatDate(bovin.dateAccouchementPrevu) : undefined}
              />
              <Divider />
              <InfoRow
                icon="family-restroom"
                label="Nombre total de petits"
                value={bovin.nombreVeaux !== undefined ? String(bovin.nombreVeaux) : undefined}
              />
            </VStack>

            {/* Vêlage (uniquement pour les femelles) */}
            {bovin.sexe === 'Femelle' && (
              <>
                <Divider mb="$3" />
                <VStack space="sm" mb="$4">
                  <Text size="md" fontWeight="$semibold" color="$text900" mb="$2">
                    Vêlage
                  </Text>
                  <InfoRow
                    icon="event"
                    label="Date de dernier vêlage"
                    value={undefined}
                  />
                  <Divider />
                  <InfoRow
                    icon="category"
                    label="Type de vêlage"
                    value={undefined}
                  />
                  <Divider />
                  <InfoRow
                    icon="calendar-today"
                    label="Âge au vêlage"
                    value={undefined}
                  />
                </VStack>
              </>
            )}

            {/* Indicateurs fertilité */}
            <Divider mb="$3" />
            <VStack space="sm" mb="$4">
              <Text size="md" fontWeight="$semibold" color="$text900" mb="$2">
                Indicateurs fertilité
              </Text>
              <InfoRow
                icon="schedule"
                label="Intervalle entre vêlages (jours)"
                value={undefined}
              />
            </VStack>

          
          </Box>

          {/* Informations nutritionnelles */}
          {(bovin.regimeAlimentaire || bovin.supplements) && (
            <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
              <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
                Nutrition
              </Text>
              <Divider mb="$3" />
              <VStack space="sm">
                {bovin.regimeAlimentaire && (
                  <>
                    <InfoRow
                      icon="restaurant"
                      label="Régime alimentaire"
                      value={bovin.regimeAlimentaire}
                    />
                    {bovin.supplements && <Divider />}
                  </>
                )}
                {bovin.supplements && (
                  <InfoRow
                    icon="science"
                    label="Compléments"
                    value={bovin.supplements}
                  />
                )}
              </VStack>
            </Box>
          )}

          {/* Informations de production */}
          {(bovin.productionLaitiere !== undefined ||
            bovin.dureeLactation !== undefined) && (
            <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
              <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
                Production laitière
              </Text>
              <Divider mb="$3" />
              <VStack space="sm">
                {bovin.productionLaitiere !== undefined && (
                  <>
                    <InfoRow
                      icon="water-drop"
                      label="Production laitière (L/jour)"
                      value={bovin.productionLaitiere}
                    />
                    {bovin.dureeLactation !== undefined && <Divider />}
                  </>
                )}
                {bovin.dureeLactation !== undefined && (
                  <InfoRow
                    icon="schedule"
                    label="Durée de lactation (jours)"
                    value={bovin.dureeLactation}
                  />
                )}
              </VStack>
            </Box>
          )}

          {/* Informations supplémentaires */}
          {(bovin.notes || bovin.dateAcquisition || bovin.origine) && (
            <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
              <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
                Informations supplémentaires
              </Text>
              <Divider mb="$3" />
              <VStack space="sm">
                {bovin.dateAcquisition && (
                  <>
                    <InfoRow
                      icon="shopping-cart"
                      label="Date d'acquisition"
                      value={bovin.dateAcquisition}
                    />
                    {(bovin.origine || bovin.notes) && <Divider />}
                  </>
                )}
                {bovin.origine && (
                  <>
                    <InfoRow icon="location-on" label="Origine" value={bovin.origine} />
                    {bovin.notes && <Divider />}
                  </>
                )}
                {bovin.notes && (
                  <Box mt="$2">
                    <HStack space="md" alignItems="flex-start">
                      <MaterialIcons name="note" size={20} color="#666" />
                      <VStack flex={1}>
                        <Text size="sm" color="$text600" mb="$1">
                          Notes
                        </Text>
                        <Text size="sm" color="$text900">
                          {bovin.notes}
                        </Text>
                      </VStack>
                    </HStack>
                  </Box>
                )}
              </VStack>
            </Box>
          )}

        </VStack>
      </ScrollView>
    </Box>
  );
}

