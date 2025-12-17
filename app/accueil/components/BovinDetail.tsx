import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  Divider,
  HStack,
  Input,
  InputField,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import { Bovin } from './FermeDetail';

type TypeEvenement =
  | 'Naissance'
  | 'Vente'
  | 'Achat'
  | 'Mort'
  | 'Abattage'
  | 'Transfert'
  | 'Vaccination'
  | 'Autre';

interface Evenement {
  id: string;
  type: TypeEvenement;
  date: string;
  description?: string;
}

interface BovinDetailProps {
  bovin: Bovin;
  onBack: () => void;
}

export default function BovinDetail({ bovin, onBack }: BovinDetailProps) {
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [nouvelEvenement, setNouvelEvenement] = useState<{
    type: TypeEvenement | '';
    date: string;
    description: string;
  }>({
    type: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
  });

  // Données de démonstration - sera remplacé par des appels API
  const [evenements] = useState<Evenement[]>([
    {
      id: '1',
      type: 'Naissance',
      date: '2021-01-15',
      description: 'Naissance à la ferme',
    },
    {
      id: '2',
      type: 'Vaccination',
      date: '2024-01-10',
      description: 'Vaccination annuelle',
    },
  ]);

  const typesEvenements: TypeEvenement[] = [
    'Naissance',
    'Vente',
    'Achat',
    'Mort',
    'Abattage',
    'Transfert',
    'Autre',
  ];

  const getEventIcon = (type: TypeEvenement): keyof typeof MaterialIcons.glyphMap => {
    switch (type) {
      case 'Naissance':
        return 'child-care';
      case 'Vente':
        return 'attach-money';
      case 'Achat':
        return 'shopping-cart';
      case 'Mort':
        return 'cancel';
      case 'Abattage':
        return 'delete';
      case 'Transfert':
        return 'swap-horiz';
      default:
        return 'event';
    }
  };

  const getEventColor = (type: TypeEvenement) => {
    switch (type) {
      case 'Naissance':
        return '$green600';
      case 'Vente':
        return '$blue600';
      case 'Achat':
        return '$purple600';
      case 'Mort':
        return '$red600';
      case 'Abattage':
        return '$red800';
      case 'Transfert':
        return '$orange600';
      default:
        return '$coolGray600';
    }
  };

  const handleAddEvent = () => {
    if (nouvelEvenement.type && nouvelEvenement.date) {
      // Ici, vous ajouterez l'appel API plus tard
      console.log('Nouvel événement:', {
        bovinId: bovin.id,
        ...nouvelEvenement,
      });
      // Réinitialiser le formulaire
      setNouvelEvenement({
        type: '',
        date: new Date().toISOString().split('T')[0],
        description: '',
      });
      setShowAddEvent(false);
    }
  };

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
      <Box bg="$primary600" pt="$12" pb="$6" px="$4">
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
              <InfoRow icon="cake" label="Âge" value={`${bovin.age} ans`} />
              <Divider />
              <InfoRow
                icon="event"
                label="Date de naissance"
                value={bovin.dateNaissance}
              />
              <Divider />
              <InfoRow
                icon="wc"
                label="Sexe"
                value={bovin.sexe || 'Non renseigné'}
              />
              <Divider />
              <InfoRow
                icon="scale"
                label="Poids (kg)"
                value={bovin.poids ? `${bovin.poids} kg` : undefined}
              />
            </VStack>
          </Box>

          {/* Informations de santé */}
          <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Santé et bien-être
            </Text>
            <Divider mb="$3" />
            <VStack space="sm">
              <InfoRow
                icon="health-and-safety"
                label="Statut de santé"
                value={bovin.statut.charAt(0).toUpperCase() + bovin.statut.slice(1)}
              />
              <Divider />
              {bovin.maladie && (
                <>
                  <InfoRow icon="local-hospital" label="Maladie" value={bovin.maladie} />
                  <Divider />
                </>
              )}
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

          {/* Informations reproductives */}
          {(bovin.statut === 'gestation' ||
            bovin.dateDerniereInsemination ||
            bovin.dateAccouchementPrevu ||
            bovin.nombreVeaux) && (
            <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
              <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
                Informations reproductives
              </Text>
              <Divider mb="$3" />
              <VStack space="sm">
                {bovin.statut === 'gestation' && (
                  <>
                    <InfoRow
                      icon="pregnant-woman"
                      label="État"
                      value="En gestation"
                    />
                    <Divider />
                  </>
                )}
                {bovin.dateDerniereInsemination && (
                  <>
                    <InfoRow
                      icon="event"
                      label="Dernière insémination"
                      value={bovin.dateDerniereInsemination}
                    />
                    <Divider />
                  </>
                )}
                {bovin.dateAccouchementPrevu && (
                  <>
                    <InfoRow
                      icon="calendar-today"
                      label="Date d'accouchement prévu"
                      value={bovin.dateAccouchementPrevu}
                    />
                    <Divider />
                  </>
                )}
                {bovin.nombreVeaux !== undefined && (
                  <>
                    <InfoRow
                      icon="family-restroom"
                      label="Nombre de veaux"
                      value={bovin.nombreVeaux}
                    />
                  </>
                )}
              </VStack>
            </Box>
          )}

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

          {/* Section Événements */}
          <Box bg="$white" borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <HStack justifyContent="space-between" alignItems="center" mb="$2">
              <Text size="lg" fontWeight="$bold" color="$text900">
                Événements
              </Text>
              <Button
                size="sm"
                bg="$primary600"
                onPress={() => setShowAddEvent(!showAddEvent)}
              >
                <MaterialIcons name={showAddEvent ? 'close' : 'add'} size={18} color="#fff" />
                <ButtonText ml="$2">
                  {showAddEvent ? 'Annuler' : 'Ajouter'}
                </ButtonText>
              </Button>
            </HStack>
            <Divider mb="$2" />

            {/* Formulaire d'ajout d'événement */}
            {showAddEvent && (
              <Box
                bg="$coolGray50"
                borderRadius="$md"
                p="$4"
                mb="$4"
                borderWidth={1}
                borderColor="$coolGray200"
              >
                <VStack space="md">
                  <VStack space="sm">
                    <Text size="sm" fontWeight="$semibold" color="$text900">
                      Type d’événement *
                    </Text>
                    <Box flexDirection="row" flexWrap="wrap" gap="$2">
                      {typesEvenements.map((type) => (
                        <Pressable
                          key={type}
                          onPress={() =>
                            setNouvelEvenement((prev) => ({ ...prev, type }))
                          }
                        >
                          <Box
                            bg={
                              nouvelEvenement.type === type
                                ? '$primary600'
                                : '$white'
                            }
                            px="$3"
                            py="$2"
                            borderRadius="$md"
                            borderWidth={1}
                            borderColor={
                              nouvelEvenement.type === type
                                ? '$primary600'
                                : '$coolGray300'
                            }
                          >
                            <Text
                              color={
                                nouvelEvenement.type === type
                                  ? '$white'
                                  : '$text900'
                              }
                              fontWeight="$medium"
                              size="sm"
                            >
                              {type}
                            </Text>
                          </Box>
                        </Pressable>
                      ))}
                    </Box>
                  </VStack>

                  <VStack space="sm">
                    <Text size="sm" fontWeight="$semibold" color="$text900">
                      Date *
                    </Text>
                    <Input variant="outline" size="md">
                      <InputField
                        placeholder="YYYY-MM-DD"
                        value={nouvelEvenement.date}
                        onChangeText={(value) =>
                          setNouvelEvenement((prev) => ({ ...prev, date: value }))
                        }
                      />
                    </Input>
                  </VStack>

                  <VStack space="sm">
                    <Text size="sm" fontWeight="$semibold" color="$text900">
                      Description
                      <Text size="xs" color="$text500"> (optionnel)</Text>
                    </Text>
                    <Input variant="outline" size="md">
                      <InputField
                        placeholder="Ajouter une description..."
                        value={nouvelEvenement.description}
                        onChangeText={(value) =>
                          setNouvelEvenement((prev) => ({
                            ...prev,
                            description: value,
                          }))
                        }
                        multiline
                        numberOfLines={3}
                      />
                    </Input>
                  </VStack>

                  <Button size="md" bg="$primary600" onPress={handleAddEvent}>
                    <MaterialIcons name="save" size={18} color="#fff" />
                    <ButtonText ml="$2">Enregistrer l’événement</ButtonText>
                  </Button>
                </VStack>
              </Box>
            )}

            {/* Historique des événements */}
            <VStack space="sm">
              {evenements.length === 0 ? (
                <Box
                  p="$4"
                  alignItems="center"
                  bg="$coolGray50"
                  borderRadius="$md"
                >
                  <MaterialIcons name="event-busy" size={32} color="#999" />
                  <Text size="sm" color="$text600" mt="$2" textAlign="center">
                    Aucun événement enregistré
                  </Text>
                </Box>
              ) : (
                evenements.map((evenement) => (
                  <Box
                    key={evenement.id}
                    bg="$coolGray50"
                    borderRadius="$md"
                    p="$3"
                    borderWidth={1}
                    borderColor="$coolGray200"
                  >
                    <HStack space="md" alignItems="center">
                      <Box
                        bg={`${getEventColor(evenement.type)}20`}
                        p="$2"
                        borderRadius="$full"
                      >
                        <MaterialIcons
                          name={getEventIcon(evenement.type)}
                          size={20}
                          color={getEventColor(evenement.type).replace('$', '#')}
                        />
                      </Box>
                      <VStack flex={1} space="xs">
                        <HStack justifyContent="space-between" alignItems="center">
                          <Text size="sm" fontWeight="$semibold" color="$text900">
                            {evenement.type}
                          </Text>
                          <Text size="xs" color="$text600">
                            {evenement.date}
                          </Text>
                        </HStack>
                        {evenement.description && (
                          <Text size="xs" color="$text600">
                            {evenement.description}
                          </Text>
                        )}
                      </VStack>
                    </HStack>
                  </Box>
                ))
              )}
            </VStack>
          </Box>
        </VStack>
      </ScrollView>
    </Box>
  );
}

