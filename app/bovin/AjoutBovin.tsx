import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Input,
  InputField,
  Pressable,
  ScrollView,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import { Ferme } from '../accueil/components/FermeCard';
import QRCodeScanner from './components/QRCodeScanner';

interface AjoutBovinProps {
  ferme: Ferme;
  onBack: () => void;
  onSuccess?: () => void;
}

export default function AjoutBovin({
  ferme,
  onBack,
  onSuccess,
}: AjoutBovinProps) {
  const [showScanner, setShowScanner] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    numeroIdentification: '',
    age: '',
    race: '',
    dateNaissance: '',
    statut: 'sain' as 'sain' | 'malade' | 'gestation',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const races = [
    'Holstein',
    'Charolaise',
    'Limousine',
    'Angus',
    'Hereford',
    'Simmental',
    'Autre',
  ];

  const handleQRScan = (data: string) => {
    setFormData((prev) => ({ ...prev, numeroIdentification: data }));
    setShowScanner(false);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom est requis';
    }

    if (!formData.numeroIdentification.trim()) {
      newErrors.numeroIdentification = 'Le numéro d\'identification est requis';
    }

    if (!formData.age || parseInt(formData.age) <= 0) {
      newErrors.age = 'L\'âge doit être valide';
    }

    if (!formData.race.trim()) {
      newErrors.race = 'La race est requise';
    }

    if (!formData.dateNaissance.trim()) {
      newErrors.dateNaissance = 'La date de naissance est requise';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Ici, vous ajouterez l'appel API plus tard
      console.log('Données du bovin:', { ...formData, fermeId: ferme.id });

      // Simulation d'un succès
      if (onSuccess) {
        onSuccess();
      }
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // Si le scanner est ouvert, afficher le scanner
  if (showScanner) {
    return (
      <QRCodeScanner
        onScan={handleQRScan}
        onClose={() => setShowScanner(false)}
      />
    );
  }

  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <Box bg="$primary600" pt="$12" pb="$4" px="$4">
        <HStack alignItems="center" space="$3">
          <Pressable onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <VStack flex={1}>
            <Text size="xl" fontWeight="$bold" color="$white">
              Ajouter un bovin
            </Text>
            <Text size="sm" color="$white" opacity={0.9} mt="$1">
              {ferme.nom}
            </Text>
          </VStack>
        </HStack>
      </Box>

      {/* Formulaire */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="$4">
          {/* Section Informations générales */}
          <Box bg="$white" borderRadius="$lg" p="$4" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Informations générales
            </Text>

            <VStack space="$4">
              {/* Nom */}
              <VStack space="$2">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Nom du bovin *
                </Text>
                <Input
                  variant="outline"
                  size="md"
                  isInvalid={!!errors.nom}
                  borderColor={errors.nom ? '$error500' : '$coolGray300'}
                >
                  <InputField
                    placeholder="Ex: Bella"
                    value={formData.nom}
                    onChangeText={(value) => updateField('nom', value)}
                  />
                </Input>
                {errors.nom && (
                  <Text size="xs" color="$error500">
                    {errors.nom}
                  </Text>
                )}
              </VStack>

              {/* Numéro d'identification avec scanner QR */}
              <VStack space="$2">
                <HStack justifyContent="space-between" alignItems="center">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Numéro d'identification *
                  </Text>
                  <Button
                    size="sm"
                    variant="outline"
                    borderColor="$primary600"
                    bg="$primary50"
                    onPress={() => setShowScanner(true)}
                  >
                    <MaterialIcons name="qr-code-scanner" size={18} color="#003380" />
                    <ButtonText ml="$2" color="$primary600" size="sm">
                      Scanner QR
                    </ButtonText>
                  </Button>
                </HStack>
                <Input
                  variant="outline"
                  size="md"
                  isInvalid={!!errors.numeroIdentification}
                  borderColor={
                    errors.numeroIdentification ? '$error500' : '$coolGray300'
                  }
                >
                  <InputField
                    placeholder="Ex: BV-001 ou scannez le QR code"
                    value={formData.numeroIdentification}
                    onChangeText={(value) =>
                      updateField('numeroIdentification', value)
                    }
                  />
                </Input>
                {errors.numeroIdentification && (
                  <Text size="xs" color="$error500">
                    {errors.numeroIdentification}
                  </Text>
                )}
              </VStack>

              {/* Race */}
              <VStack space="$2">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Race *
                </Text>
                <Box
                  flexDirection="row"
                  flexWrap="wrap"
                  gap="$2"
                >
                  {races.map((race) => (
                    <Pressable
                      key={race}
                      onPress={() => updateField('race', race)}
                    >
                      <Box
                        bg={
                          formData.race === race ? '$primary600' : '$coolGray100'
                        }
                        px="$4"
                        py="$2"
                        borderRadius="$md"
                        borderWidth={1}
                        borderColor={
                          formData.race === race
                            ? '$primary600'
                            : '$coolGray300'
                        }
                      >
                        <Text
                          color={formData.race === race ? '$white' : '$text900'}
                          fontWeight="$medium"
                          size="sm"
                        >
                          {race}
                        </Text>
                      </Box>
                    </Pressable>
                  ))}
                </Box>
                {errors.race && (
                  <Text size="xs" color="$error500">
                    {errors.race}
                  </Text>
                )}
              </VStack>
            </VStack>
          </Box>

          {/* Section Détails */}
          <Box bg="$white" borderRadius="$lg" p="$4" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Détails
            </Text>

            <VStack space="$4">
              {/* Age et Date de naissance */}
              <HStack space="$4">
                <VStack flex={1} space="$2">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Âge (années) *
                  </Text>
                  <Input
                    variant="outline"
                    size="md"
                    isInvalid={!!errors.age}
                    borderColor={errors.age ? '$error500' : '$coolGray300'}
                  >
                    <InputField
                      placeholder="Ex: 3"
                      keyboardType="numeric"
                      value={formData.age}
                      onChangeText={(value) => updateField('age', value)}
                    />
                  </Input>
                  {errors.age && (
                    <Text size="xs" color="$error500">
                      {errors.age}
                    </Text>
                  )}
                </VStack>

                {/* Date de naissance */}
                <VStack flex={1} space="$2">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Date de naissance *
                  </Text>
                  <Input
                    variant="outline"
                    size="md"
                    isInvalid={!!errors.dateNaissance}
                    borderColor={
                      errors.dateNaissance ? '$error500' : '$coolGray300'
                    }
                  >
                    <InputField
                      placeholder="YYYY-MM-DD"
                      value={formData.dateNaissance}
                      onChangeText={(value) =>
                        updateField('dateNaissance', value)
                      }
                    />
                  </Input>
                  {errors.dateNaissance && (
                    <Text size="xs" color="$error500">
                      {errors.dateNaissance}
                    </Text>
                  )}
                </VStack>
              </HStack>

              {/* Statut */}
              <VStack space="$2">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Statut de santé
                </Text>
                <HStack space="$3">
                  {(['sain', 'malade', 'gestation'] as const).map((statut) => (
                    <Pressable
                      key={statut}
                      flex={1}
                      onPress={() => updateField('statut', statut)}
                    >
                      <Box
                        bg={
                          formData.statut === statut
                            ? '$primary600'
                            : '$coolGray100'
                        }
                        px="$3"
                        py="$3"
                        borderRadius="$md"
                        borderWidth={1}
                        borderColor={
                          formData.statut === statut
                            ? '$primary600'
                            : '$coolGray300'
                        }
                        alignItems="center"
                      >
                        <MaterialIcons
                          name={
                            statut === 'sain'
                              ? 'check-circle'
                              : statut === 'malade'
                              ? 'health-and-safety'
                              : 'pregnant-woman'
                          }
                          size={20}
                          color={
                            formData.statut === statut ? '#fff' : '#666'
                          }
                        />
                        <Text
                          color={
                            formData.statut === statut ? '$white' : '$text900'
                          }
                          fontWeight="$medium"
                          size="sm"
                          mt="$1"
                        >
                          {statut.charAt(0).toUpperCase() + statut.slice(1)}
                        </Text>
                      </Box>
                    </Pressable>
                  ))}
                </HStack>
              </VStack>
            </VStack>
          </Box>

          {/* Bouton de soumission */}
          <Button
            size="lg"
            bg="$primary600"
            onPress={handleSubmit}
            mb="$6"
          >
            <MaterialIcons name="save" size={20} color="#fff" />
            <ButtonText ml="$2">Enregistrer le bovin</ButtonText>
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
}
