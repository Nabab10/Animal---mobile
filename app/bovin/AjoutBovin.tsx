import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  ChevronDownIcon,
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

  const calculateAge = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-').map(Number);
    if (!year || !month || !day) return '';
    const birthDate = new Date(year, month - 1, day);
    if (Number.isNaN(birthDate.getTime())) return '';

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age > 0 ? age.toString() : '';
  };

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
      newErrors.numeroIdentification = 'Le numéro d’identification est requis';
    }

    if (!formData.race.trim()) {
      newErrors.race = 'La race est requise';
    }

    if (!formData.dateNaissance.trim()) {
      newErrors.dateNaissance = 'La date de naissance est requise';
    } else {
      const ageNumber = parseInt(formData.age, 10);
      if (!ageNumber || ageNumber <= 0) {
        newErrors.age = 'L’âge calculé est invalide';
      }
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
    setFormData((prev) => {
      if (field === 'dateNaissance') {
        const computedAge = calculateAge(value);
        return { ...prev, dateNaissance: value, age: computedAge };
      }
      return { ...prev, [field]: value };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (field === 'dateNaissance' && errors.age) {
      setErrors((prev) => ({ ...prev, age: '' }));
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
        <HStack alignItems="center" space="md">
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
      <ScrollView flex={1} px="$2">
        <VStack space="lg">
          {/* Section Informations générales */}
          <Box  borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Informations générales
            </Text>

            <VStack space="lg">
              {/* Nom */}
              <VStack space="sm">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Nom du bovin *
                </Text>
                <Input
                  variant="outline"
                  size="lg"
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
              <VStack space="sm">
                <HStack justifyContent="space-between" alignItems="center">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Numéro d’identification *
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
                  size="lg"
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
              <VStack space="sm">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Race *
                </Text>
                <Select
                  selectedValue={formData.race}
                  onValueChange={(value) => updateField('race', value)}
                  isInvalid={!!errors.race}
                >
                  <SelectTrigger>
                    <HStack
                      alignItems="center"
                      justifyContent="space-between"
                      px="$3"
                      py="$3"
                      borderRadius="$md"
                      borderWidth={1}
                      borderColor={errors.race ? '$error500' : '$coolGray300'}
                      bg="$white"
                    >
                      <SelectInput placeholder="Sélectionnez une race" />
                  <SelectIcon mr="$2" as={ChevronDownIcon} />
                    </HStack>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      <SelectDragIndicatorWrapper>
                        <SelectDragIndicator />
                      </SelectDragIndicatorWrapper>
                      {races.map((race) => (
                        <SelectItem key={race} label={race} value={race} />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
                {errors.race && (
                  <Text size="xs" color="$error500">
                    {errors.race}
                  </Text>
                )}
              </VStack>
            </VStack>
          </Box>

          {/* Section Détails */}
          <Box  borderRadius="$lg" p="$5" borderWidth={1} borderColor="$coolGray200">
            <Text size="lg" fontWeight="$bold" color="$text900" mb="$4">
              Détails
            </Text>

            <VStack space="lg">
              {/* Age et Date de naissance */}
              <HStack space="md">
                <VStack flex={1} space="sm">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Âge (années) *
                  </Text>
                  <Input
                    variant="outline"
                  size="lg"
                  isInvalid={!!errors.age}
                  borderColor={errors.age ? '$error500' : '$coolGray300'}
                  isDisabled
                  bg="$coolGray100"
                  >
                    <InputField
                    placeholder="Calculé automatiquement"
                    value={formData.age}
                    editable={false}
                    color="$text900"
                    />
                  </Input>
                  {errors.age && (
                    <Text size="xs" color="$error500">
                      {errors.age}
                    </Text>
                  )}
                </VStack>

                {/* Date de naissance */}
                <VStack flex={1} space="sm">
                  <Text size="sm" fontWeight="$semibold" color="$text900">
                    Date de naissance *
                  </Text>
                  <Input
                    variant="outline"
                    size="lg"
                    isInvalid={!!errors.dateNaissance}
                    borderColor={
                      errors.dateNaissance ? '$error500' : '$coolGray300'
                    }
                  >
                    <InputField
                      placeholder="YYYY-MM-DD"
                      value={formData.dateNaissance}
                      keyboardType="numbers-and-punctuation"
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
