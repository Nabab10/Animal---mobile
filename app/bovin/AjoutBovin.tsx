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

import { Ferme } from '@/types';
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

    if (!formData.numeroIdentification.trim()) {
      newErrors.numeroIdentification = 'Le numéro d\'identification est requis';
    }

    if (!formData.race.trim()) {
      newErrors.race = 'La race est requise';
    }

    if (!formData.dateNaissance.trim()) {
      newErrors.dateNaissance = 'La date de naissance est requise';
    } else {
      // Valider le format JJ/MM/AAAA
      const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
      if (!dateRegex.test(formData.dateNaissance)) {
        newErrors.dateNaissance = 'Format de date invalide. Utilisez JJ/MM/AAAA';
      } else {
        const [, day, month, year] = formData.dateNaissance.match(dateRegex) || [];
        const dayNum = parseInt(day, 10);
        const monthNum = parseInt(month, 10);
        const yearNum = parseInt(year, 10);
        
        // Vérifier que la date est valide
        const date = new Date(yearNum, monthNum - 1, dayNum);
        if (
          date.getFullYear() !== yearNum ||
          date.getMonth() !== monthNum - 1 ||
          date.getDate() !== dayNum
        ) {
          newErrors.dateNaissance = 'Date invalide';
        }
        
        // Vérifier que la date n'est pas dans le futur
        if (date > new Date()) {
          newErrors.dateNaissance = 'La date de naissance ne peut pas être dans le futur';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Convertir la date au format ISO pour l'API
      const dateISO = convertDateToISO(formData.dateNaissance);
      const dataToSend = {
        ...formData,
        dateNaissance: dateISO,
        fermeId: ferme.id,
      };
      
      // Ici, vous ajouterez l'appel API plus tard
      console.log('Données du bovin:', dataToSend);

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

  const formatDateInput = (text: string) => {
    // Supprimer tout ce qui n'est pas un chiffre
    const numbers = text.replace(/\D/g, '');
    
    // Limiter à 8 chiffres (JJMMAAAA)
    const limited = numbers.slice(0, 8);
    
    // Formater comme JJ/MM/AAAA
    if (limited.length <= 2) {
      return limited;
    } else if (limited.length <= 4) {
      return `${limited.slice(0, 2)}/${limited.slice(2)}`;
    } else {
      return `${limited.slice(0, 2)}/${limited.slice(2, 4)}/${limited.slice(4)}`;
    }
  };

  const handleDateChange = (text: string) => {
    const formatted = formatDateInput(text);
    updateField('dateNaissance', formatted);
  };

  const convertDateToISO = (dateStr: string): string => {
    // Convertir de JJ/MM/AAAA à YYYY-MM-DD
    const parts = dateStr.split('/');
    if (parts.length === 3) {
      const [day, month, year] = parts;
      if (day && month && year && day.length === 2 && month.length === 2 && year.length === 4) {
        return `${year}-${month}-${day}`;
      }
    }
    return '';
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
              {/* Date de naissance */}
              <VStack space="sm">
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
                    placeholder="JJ/MM/AAAA"
                    value={formData.dateNaissance}
                    keyboardType="numeric"
                    maxLength={10}
                    onChangeText={handleDateChange}
                  />
                  <HStack position="absolute" right="$3" alignItems="center" h="100%">
                    <MaterialIcons name="calendar-today" size={20} color="#666" />
                  </HStack>
                </Input>
                {errors.dateNaissance && (
                  <Text size="xs" color="$error500">
                    {errors.dateNaissance}
                  </Text>
                )}
                <Text size="xs" color="$text500" mt="-$2">
                  Format: Jour/Mois/Année (ex: 15/01/2020)
                </Text>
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
