import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  ChevronDownIcon,
  Divider,
  HStack,
  Input,
  InputField,
  Pressable,
  ScrollView,
  Select,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectIcon,
  SelectInput,
  SelectItem,
  SelectPortal,
  SelectTrigger,
  Text,
  Textarea,
  TextareaInput,
  VStack,
} from '@gluestack-ui/themed';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Modal, StyleSheet, TouchableOpacity } from 'react-native';
import { Bovin } from './FermeDetail';

const styles = StyleSheet.create({
  gradientHeader: {
    width: '100%',
  },
});

interface BovinDetailProps {
  bovin: Bovin;
  onBack: () => void;
}

// Liste des maladies ICAR standard
const MALADIES_ICAR = [
  'Fièvre aphteuse',
  'Brucellose',
  'Tuberculose',
  'Leucose bovine enzootique',
  'Diarrhée virale bovine (BVD)',
  'IBR (Rhinotrachéite infectieuse bovine)',
  'Paratuberculose',
  'Mammite',
  'Métrites',
  'Acidose ruminale',
  'Cétose',
  'Hypocalcémie (fièvre de lait)',
  'Déplacement de caillette',
  'Péritonite',
  'Pneumonie',
  'Autre',
];

export default function BovinDetail({ bovin, onBack }: BovinDetailProps) {
  const [showMaladieModal, setShowMaladieModal] = useState(false);
  const [showInterventionModal, setShowInterventionModal] = useState(false);
  const [showHistoriqueModal, setShowHistoriqueModal] = useState(false);
  
  const [maladieFormData, setMaladieFormData] = useState({
    maladie: '',
    maladieAutre: '',
    symptomes: '',
  });

  const [interventionFormData, setInterventionFormData] = useState({
    type: 'vaccination', // 'vaccination' ou 'traitement'
    dateVaccination: '',
    typeVaccination: '',
    medicament: '',
    traitement: '',
    dateTraitement: '',
  });

  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      const day = date.getDate().toString().padStart(2, '0');
      const month = (date.getMonth() + 1).toString().padStart(2, '0');
      const year = date.getFullYear();
      return `${day}/${month}/${year}`;
    } catch {
      return dateString;
    }
  };

  const getIconColor = (icon: string): string => {
    const colorMap: Record<string, string> = {
      'tag': '#3b82f6', 
      'pets': '#8b5cf6', 
      'category': '#10b981',
      'cake': '#f59e0b',
      'event': '#ec4899', // pink
      'wc': '#06b6d4', // cyan
      'health-and-safety': '#ef4444', // red
      'local-hospital': '#f97316', // orange
      'medical-services': '#6366f1', // indigo
      'vaccines': '#84cc16', // lime
      'event-available': '#14b8a6', // teal
      'medication': '#a855f7', // purple
      'scale': '#0ea5e9', // sky
      'assessment': '#64748b', // slate
      'water-drop': '#06b6d4', // cyan
      'science': '#8b5cf6', // purple
      'vpn-key': '#f59e0b', // amber
      'pregnant-woman': '#ec4899', // pink
      'calendar-today': '#10b981', // green
      'family-restroom': '#f97316', // orange
      'schedule': '#6366f1', // indigo
      'restaurant': '#84cc16', // lime
      'shopping-cart': '#14b8a6', // teal
      'add-shopping-cart': '#10b981', // green
      'notifications-off': '#ef4444', // red
      'warning': '#f59e0b', // amber
      'swap-horiz': '#6366f1', // indigo
      'location-on': '#ef4444', // red
      'note': '#64748b', // slate
    };
    return colorMap[icon] || '#666';
  };

  const InfoRow = ({
    icon,
    label,
    value,
  }: {
    icon: keyof typeof MaterialIcons.glyphMap;
    label: string;
    value: string | number | undefined;
  }) => {
    const iconColor = getIconColor(icon);
    return (
      <HStack justifyContent="space-between" alignItems="center" py="$2">
        <HStack space="md" alignItems="center" flex={1}>
          <Box
            bg={`${iconColor}15`}
            borderRadius="$full"
            p="$1.5"
            alignItems="center"
            justifyContent="center"
          >
            <MaterialIcons name={icon} size={18} color={iconColor} />
          </Box>
          <Text size="sm" color="$text700" flex={1} fontWeight="$medium">
            {label}
          </Text>
        </HStack>
        <Text size="sm" fontWeight="$semibold" color="$text900" flex={1} textAlign="right">
          {value || 'Non renseigné'}
        </Text>
      </HStack>
    );
  };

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
                {bovin.nom}
              </Text>
              <Text size="sm" color="$white" opacity={0.9} mt="$1">
                {bovin.numeroIdentification}
              </Text>
            </VStack>
       
          </HStack>
        </Box>
      </LinearGradient>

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
            borderLeftWidth={4}
            borderLeftColor="#3b82f6"
          >
            <HStack space="sm" alignItems="center" mb="$4">
              <Box bg="#3b82f620" borderRadius="$md" p="$2">
                <MaterialIcons name="info" size={20} color="#3b82f6" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Informations générales
              </Text>
            </HStack>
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
          <Box 
            bg="$white" 
            borderRadius="$lg" 
            p="$5" 
            borderWidth={1} 
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#ef4444"
          >
            <HStack space="sm" alignItems="flex-start" justifyContent="space-between" mb="$2">
              <HStack space="sm" alignItems="center" flex={1} flexShrink={1}>
                <Box bg="#ef444420" borderRadius="$md" p="$2">
                  <MaterialIcons name="health-and-safety" size={20} color="#ef4444" />
                </Box>
                <Text size="lg" fontWeight="$bold" color="$text900" flexShrink={1}>
                  Suivi sanitaire
                </Text>
              </HStack>
              <HStack space="xs" alignItems="flex-start" flexShrink={0}>
                <Button
                  size="xs"
                  variant="outline"
                  borderColor="#ef4444"
                  px="$2"
                  py="$1"
                  onPress={() => setShowMaladieModal(true)}
                >
                  <MaterialIcons name="add" size={14} color="#ef4444" />
                  <ButtonText ml="$0.5" color="#ef4444" size="2xs">Maladie</ButtonText>
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  borderColor="#3b82f6"
                  px="$2"
                  py="$1"
                  onPress={() => setShowInterventionModal(true)}
                >
                  <MaterialIcons name="add" size={14} color="#3b82f6" />
                  <ButtonText ml="$0.5" color="#3b82f6" size="2xs">Intervention</ButtonText>
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  borderColor="#10b981"
                  px="$2"
                  py="$1"
                  onPress={() => setShowHistoriqueModal(true)}
                >
                  <MaterialIcons name="history" size={14} color="#10b981" />
                  <ButtonText ml="$0.5" color="#10b981" size="2xs">Historique</ButtonText>
                </Button>
              </HStack>
            </HStack>
            <Divider mb="$2" />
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
          <Box 
            bg="$white" 
            borderRadius="$lg" 
            p="$5" 
            borderWidth={1} 
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#10b981"
          >
            <HStack space="sm" alignItems="center" mb="$4">
              <Box bg="#10b98120" borderRadius="$md" p="$2">
                <MaterialIcons name="trending-up" size={20} color="#10b981" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Performances zootechniques
              </Text>
            </HStack>
            <Divider mb="$3" />

            {/* Poids */}
            <VStack space="sm" mb="$4">
              <HStack space="sm" alignItems="center" mb="$2">
                <MaterialIcons name="scale" size={18} color="#0ea5e9" />
                <Text size="md" fontWeight="$semibold" color="$text900">
                  Poids
                </Text>
              </HStack>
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
              <HStack space="sm" alignItems="center" mb="$2">
                <MaterialIcons name="water-drop" size={18} color="#06b6d4" />
                <Text size="md" fontWeight="$semibold" color="$text900">
                  Production laitière
                </Text>
              </HStack>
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
              <HStack space="sm" alignItems="center" mb="$2">
                <MaterialIcons name="favorite" size={18} color="#ec4899" />
                <Text size="md" fontWeight="$semibold" color="$text900">
                  Reproduction
                </Text>
              </HStack>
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
                  <HStack space="sm" alignItems="center" mb="$2">
                    <MaterialIcons name="child-care" size={18} color="#f97316" />
                    <Text size="md" fontWeight="$semibold" color="$text900">
                      Vêlage
                    </Text>
                  </HStack>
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
              <HStack space="sm" alignItems="center" mb="$2">
                <MaterialIcons name="schedule" size={18} color="#6366f1" />
                <Text size="md" fontWeight="$semibold" color="$text900">
                  Indicateurs fertilité
                </Text>
              </HStack>
              <InfoRow
                icon="schedule"
                label="Intervalle entre vêlages (jours)"
                value={undefined}
              />
            </VStack>

          
          </Box>

          {/* Mouvements */}
          <Box 
            bg="$white" 
            borderRadius="$lg" 
            p="$5" 
            borderWidth={1} 
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#8b5cf6"
          >
            <HStack space="sm" alignItems="center" mb="$4">
              <Box bg="#8b5cf620" borderRadius="$md" p="$2">
                <MaterialIcons name="swap-horiz" size={20} color="#8b5cf6" />
              </Box>
              <Text size="lg" fontWeight="$bold" color="$text900">
                Mouvements
              </Text>
            </HStack>
            <Divider mb="$3" />
            <VStack space="sm">
              <InfoRow
                icon="child-care"
                label="Nouvelle naissance"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="shopping-cart"
                label="Vente"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="add-shopping-cart"
                label="Achat"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="notifications-off"
                label="Décès"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="warning"
                label="Abattage"
                value={undefined}
              />
              <Divider />
              <InfoRow
                icon="swap-horiz"
                label="Transfert"
                value={undefined}
              />
            </VStack>
          </Box>

          {/* Informations nutritionnelles */}
          {(bovin.regimeAlimentaire || bovin.supplements) && (
            <Box 
              bg="$white" 
              borderRadius="$lg" 
              p="$5" 
              borderWidth={1} 
              borderColor="$coolGray200"
              borderLeftWidth={4}
              borderLeftColor="#f59e0b"
            >
              <HStack space="sm" alignItems="center" mb="$4">
                <Box bg="#f59e0b20" borderRadius="$md" p="$2">
                  <MaterialIcons name="restaurant" size={20} color="#f59e0b" />
                </Box>
                <Text size="lg" fontWeight="$bold" color="$text900">
                  Nutrition
                </Text>
              </HStack>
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
            <Box 
              bg="$white" 
              borderRadius="$lg" 
              p="$5" 
              borderWidth={1} 
              borderColor="$coolGray200"
              borderLeftWidth={4}
              borderLeftColor="#06b6d4"
            >
              <HStack space="sm" alignItems="center" mb="$4">
                <Box bg="#06b6d420" borderRadius="$md" p="$2">
                  <MaterialIcons name="water-drop" size={20} color="#06b6d4" />
                </Box>
                <Text size="lg" fontWeight="$bold" color="$text900">
                  Production laitière
                </Text>
              </HStack>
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
            <Box 
              bg="$white" 
              borderRadius="$lg" 
              p="$5" 
              borderWidth={1} 
              borderColor="$coolGray200"
              borderLeftWidth={4}
              borderLeftColor="#8b5cf6"
            >
              <HStack space="sm" alignItems="center" mb="$4">
                <Box bg="#8b5cf620" borderRadius="$md" p="$2">
                  <MaterialIcons name="more-horiz" size={20} color="#8b5cf6" />
                </Box>
                <Text size="lg" fontWeight="$bold" color="$text900">
                  Informations supplémentaires
                </Text>
              </HStack>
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

      {/* Modal Ajouter Maladie */}
      <Modal
        visible={showMaladieModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowMaladieModal(false)}
      >
        <Box flex={1} bg="rgba(0,0,0,0.5)" justifyContent="flex-end">
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setShowMaladieModal(false)}
          />
          <Box
            bg="$white"
            borderTopLeftRadius="$2xl"
            borderTopRightRadius="$2xl"
            maxHeight="90%"
          >
            <ScrollView>
              <Box p="$5">
                <HStack justifyContent="space-between" alignItems="center" mb="$4">
                  <Text size="xl" fontWeight="$bold" color="$text900">
                    Ajouter une maladie
                  </Text>
                  <Pressable onPress={() => setShowMaladieModal(false)}>
                    <MaterialIcons name="close" size={24} color="#666" />
                  </Pressable>
                </HStack>

                <VStack space="lg">
                  <Box
                    bg="$coolGray50"
                    borderRadius="$lg"
                    p="$4"
                    borderWidth={1}
                    borderColor="$coolGray200"
                  >
                    <HStack space="sm" alignItems="center" mb="$3">
                      <Box bg="#ef444420" borderRadius="$md" p="$2">
                        <MaterialIcons name="local-hospital" size={20} color="#ef4444" />
                      </Box>
                      <Text size="md" fontWeight="$bold" color="$text900">
                        Déclaration de maladie
                      </Text>
                    </HStack>
                    
                    <VStack space="md">
                      <VStack space="xs">
                        <Text size="sm" color="$text700" fontWeight="$medium">
                          Maladie
                        </Text>
                        <Select
                          selectedValue={maladieFormData.maladie}
                          onValueChange={(value) => setMaladieFormData({ ...maladieFormData, maladie: value })}
                        >
                          <SelectTrigger variant="outline" size="md">
                            <SelectInput placeholder="Sélectionner une maladie" />
                            <SelectIcon mr="$3" as={ChevronDownIcon} />
                          </SelectTrigger>
                          <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                              <SelectDragIndicatorWrapper>
                                <SelectDragIndicator />
                              </SelectDragIndicatorWrapper>
                              {MALADIES_ICAR.map((maladie) => (
                                <SelectItem
                                  key={maladie}
                                  label={maladie}
                                  value={maladie}
                                />
                              ))}
                            </SelectContent>
                          </SelectPortal>
                        </Select>
                      </VStack>

                      {maladieFormData.maladie === 'Autre' && (
                        <VStack space="xs">
                          <Text size="sm" color="$text700" fontWeight="$medium">
                            Nom de la maladie
                          </Text>
                          <Input variant="outline" size="md">
                            <InputField
                              placeholder="Entrer le nom de la maladie"
                              value={maladieFormData.maladieAutre}
                              onChangeText={(value) => setMaladieFormData({ ...maladieFormData, maladieAutre: value })}
                            />
                          </Input>
                        </VStack>
                      )}

                      <VStack space="xs">
                        <Text size="sm" color="$text700" fontWeight="$medium">
                          Symptômes
                        </Text>
                        <Textarea size="md">
                          <TextareaInput
                            placeholder="Décrire les symptômes observés..."
                            value={maladieFormData.symptomes}
                            onChangeText={(value) => setMaladieFormData({ ...maladieFormData, symptomes: value })}
                            multiline
                            numberOfLines={4}
                          />
                        </Textarea>
                      </VStack>
                    </VStack>
                  </Box>

                  <HStack space="md" mt="$2">
                    <Button
                      variant="outline"
                      flex={1}
                      borderColor="$coolGray300"
                      onPress={() => setShowMaladieModal(false)}
                    >
                      <ButtonText color="$text700">Annuler</ButtonText>
                    </Button>
                    <Button
                      bg="#ef4444"
                      flex={1}
                      onPress={() => {
                        console.log('Maladie form data:', maladieFormData);
                        setShowMaladieModal(false);
                      }}
                    >
                      <ButtonText>Enregistrer</ButtonText>
                    </Button>
                  </HStack>
                </VStack>
              </Box>
            </ScrollView>
          </Box>
        </Box>
      </Modal>

      {/* Modal Ajouter Intervention */}
      <Modal
        visible={showInterventionModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowInterventionModal(false)}
      >
        <Box flex={1} bg="rgba(0,0,0,0.5)" justifyContent="flex-end">
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setShowInterventionModal(false)}
          />
          <Box
            bg="$white"
            borderTopLeftRadius="$2xl"
            borderTopRightRadius="$2xl"
            maxHeight="90%"
          >
            <ScrollView>
              <Box p="$5">
                <HStack justifyContent="space-between" alignItems="center" mb="$4">
                  <Text size="xl" fontWeight="$bold" color="$text900">
                    Ajouter une intervention
                  </Text>
                  <Pressable onPress={() => setShowInterventionModal(false)}>
                    <MaterialIcons name="close" size={24} color="#666" />
                  </Pressable>
                </HStack>

                <VStack space="lg">
                  <Box
                    bg="$coolGray50"
                    borderRadius="$lg"
                    p="$4"
                    borderWidth={1}
                    borderColor="$coolGray200"
                  >
                    <HStack space="sm" alignItems="center" mb="$3">
                      <Box bg="#3b82f620" borderRadius="$md" p="$2">
                        <MaterialIcons name="medical-services" size={20} color="#3b82f6" />
                      </Box>
                      <Text size="md" fontWeight="$bold" color="$text900">
                        Type d&apos;intervention
                      </Text>
                    </HStack>

                    <VStack space="md">
                      <VStack space="xs">
                        <Text size="sm" color="$text700" fontWeight="$medium">
                          Sélectionner le type
                        </Text>
                        <Select
                          selectedValue={interventionFormData.type}
                          onValueChange={(value) => setInterventionFormData({ ...interventionFormData, type: value })}
                        >
                          <SelectTrigger variant="outline" size="md">
                            <SelectInput placeholder="Type d'intervention" />
                            <SelectIcon mr="$3" as={ChevronDownIcon} />
                          </SelectTrigger>
                          <SelectPortal>
                            <SelectBackdrop />
                            <SelectContent>
                              <SelectDragIndicatorWrapper>
                                <SelectDragIndicator />
                              </SelectDragIndicatorWrapper>
                              <SelectItem label="Vaccination" value="vaccination" />
                              <SelectItem label="Traitement" value="traitement" />
                            </SelectContent>
                          </SelectPortal>
                        </Select>
                      </VStack>

                      {interventionFormData.type === 'vaccination' && (
                        <VStack space="sm">
                          <VStack space="xs">
                            <Text size="sm" color="$text700" fontWeight="$medium">
                              Type de vaccination
                            </Text>
                            <Input variant="outline" size="md">
                              <InputField
                                placeholder="Ex: FCO, Brucellose, etc."
                                value={interventionFormData.typeVaccination}
                                onChangeText={(value) => setInterventionFormData({ ...interventionFormData, typeVaccination: value })}
                              />
                            </Input>
                          </VStack>
                          <VStack space="xs">
                            <Text size="sm" color="$text700" fontWeight="$medium">
                              Date de vaccination (JJ/MM/AAAA)
                            </Text>
                            <Input variant="outline" size="md">
                              <InputField
                                placeholder="JJ/MM/AAAA"
                                value={interventionFormData.dateVaccination}
                                onChangeText={(value) => setInterventionFormData({ ...interventionFormData, dateVaccination: value })}
                              />
                            </Input>
                          </VStack>
                        </VStack>
                      )}

                      {interventionFormData.type === 'traitement' && (
                        <VStack space="sm">
                          <VStack space="xs">
                            <Text size="sm" color="$text700" fontWeight="$medium">
                              Médicament
                            </Text>
                            <Input variant="outline" size="md">
                              <InputField
                                placeholder="Nom du médicament"
                                value={interventionFormData.medicament}
                                onChangeText={(value) => setInterventionFormData({ ...interventionFormData, medicament: value })}
                              />
                            </Input>
                          </VStack>
                          <VStack space="xs">
                            <Text size="sm" color="$text700" fontWeight="$medium">
                              Détails du traitement
                            </Text>
                            <Textarea size="md">
                              <TextareaInput
                                placeholder="Décrire le traitement..."
                                value={interventionFormData.traitement}
                                onChangeText={(value) => setInterventionFormData({ ...interventionFormData, traitement: value })}
                                multiline
                                numberOfLines={3}
                              />
                            </Textarea>
                          </VStack>
                          <VStack space="xs">
                            <Text size="sm" color="$text700" fontWeight="$medium">
                              Date de traitement (JJ/MM/AAAA)
                            </Text>
                            <Input variant="outline" size="md">
                              <InputField
                                placeholder="JJ/MM/AAAA"
                                value={interventionFormData.dateTraitement}
                                onChangeText={(value) => setInterventionFormData({ ...interventionFormData, dateTraitement: value })}
                              />
                            </Input>
                          </VStack>
                        </VStack>
                      )}
                    </VStack>
                  </Box>

                  <HStack space="md" mt="$2">
                    <Button
                      variant="outline"
                      flex={1}
                      borderColor="$coolGray300"
                      onPress={() => setShowInterventionModal(false)}
                    >
                      <ButtonText color="$text700">Annuler</ButtonText>
                    </Button>
                    <Button
                      bg="#3b82f6"
                      flex={1}
                      onPress={() => {
                        console.log('Intervention form data:', interventionFormData);
                        setShowInterventionModal(false);
                      }}
                    >
                      <ButtonText>Enregistrer</ButtonText>
                    </Button>
                  </HStack>
                </VStack>
              </Box>
            </ScrollView>
          </Box>
        </Box>
      </Modal>

      {/* Modal Historique */}
      <Modal
        visible={showHistoriqueModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowHistoriqueModal(false)}
      >
        <Box flex={1} bg="rgba(0,0,0,0.5)" justifyContent="flex-end">
          <TouchableOpacity
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setShowHistoriqueModal(false)}
          />
          <Box
            bg="$white"
            borderTopLeftRadius="$2xl"
            borderTopRightRadius="$2xl"
            maxHeight="90%"
          >
            <ScrollView>
              <Box p="$5">
                <HStack justifyContent="space-between" alignItems="center" mb="$4">
                  <Text size="xl" fontWeight="$bold" color="$text900">
                    Historique du suivi sanitaire
                  </Text>
                  <Pressable onPress={() => setShowHistoriqueModal(false)}>
                    <MaterialIcons name="close" size={24} color="#666" />
                  </Pressable>
                </HStack>

                <VStack space="md">
                  <Box
                    bg="$coolGray50"
                    borderRadius="$lg"
                    p="$4"
                    borderWidth={1}
                    borderColor="$coolGray200"
                  >
                    <HStack space="sm" alignItems="center" mb="$3">
                      <Box bg="#10b98120" borderRadius="$md" p="$2">
                        <MaterialIcons name="history" size={20} color="#10b981" />
                      </Box>
                      <Text size="md" fontWeight="$bold" color="$text900">
                        Historique complet
                      </Text>
                    </HStack>

                    <VStack space="md">
                      <Box
                        bg="$white"
                        borderRadius="$md"
                        p="$4"
                        borderWidth={1}
                        borderColor="$coolGray200"
                      >
                        <Text size="sm" color="$text600" textAlign="center">
                          Aucun historique disponible pour le moment
                        </Text>
                      </Box>
                    </VStack>
                  </Box>
                </VStack>
              </Box>
            </ScrollView>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
}

