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
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

import { useToast } from '@/hooks/useToast';
import { bovinService } from '@/services/bovinService';
import { Ferme } from '@/types';
import QRCodeScanner from './components/QRCodeScanner';

const styles = StyleSheet.create({
  gradientHeader: {
    width: '100%',
  },
});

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
  const toast = useToast();
  const [showScanner, setShowScanner] = useState(false);
  const [numeroIdentificationLocked, setNumeroIdentificationLocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bovins, setBovins] = useState<{ id: string; nom: string; numero_identification: string }[]>([]);
  const [loadingBovins, setLoadingBovins] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    numeroIdentification: '',
    race: '',
    sexe: '',
    dateNaissance: '',
    parentId: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Charger la liste des bovins pour le select parent
  useEffect(() => {
    const loadBovins = async () => {
      try {
        setLoadingBovins(true);
        // Charger tous les bovins pour le select (1000 devrait suffire)
        const response = await bovinService.listByFerme(ferme.id, 1, 1000);
        const bovinsData = response.data || [];
        setBovins(bovinsData.map((bovin: any) => ({
          id: bovin.id,
          nom: bovin.nom || bovin.numero_identification,
          numero_identification: bovin.numero_identification,
        })));
      } catch (error) {
        console.error('Erreur lors du chargement des bovins:', error);
      } finally {
        setLoadingBovins(false);
      }
    };
    loadBovins();
  }, [ferme.id]);

  const races = [
    'Holstein',
    'Charolaise',
    'Limousine',
    'Angus',
    'Hereford',
    'Simmental',
    'Autre',
  ];

  const extractBovinIdFromUrl = (url: string): string | null => {
    try {
      if (!url.includes('http://') && !url.includes('https://')) {
        return null;
      }
      let match = url.match(/\/boeufs\/([^\/\?#]+)/i);
      if (match && match[1]) {
        return match[1];
      }
    
      match = url.match(/\/([^\/\?#]+)\/?$/);
      if (match && match[1]) {
        return match[1];
      }
      return null;
    } catch (error) {
      console.error('❌ [extractBovinIdFromUrl] Erreur:', error);
      return null;
    }
  };

  const handleQRScan = (data: string) => {
    const bovinId = extractBovinIdFromUrl(data);
    
    if (bovinId) {
      setFormData((prev) => ({ ...prev, numeroIdentification: bovinId }));
      setNumeroIdentificationLocked(true);
    } else {
      setFormData((prev) => ({ ...prev, numeroIdentification: data }));
      setNumeroIdentificationLocked(false);
    }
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

    if (!formData.sexe.trim()) {
      newErrors.sexe = 'Le sexe est requis';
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
        
        if (date > new Date()) {
          newErrors.dateNaissance = 'La date de naissance ne peut pas être dans le futur';
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const dateISO = convertDateToISO(formData.dateNaissance);
      
     
      const dataToSend: any = {
        numero_identification: formData.numeroIdentification.trim(),
        nom: formData.nom.trim() || undefined,
        race: formData.race.trim(),
        sexe: formData.sexe as 'male' | 'femelle',
        date_naissance: dateISO,
        ferme_id: ferme.id,
      };

     
      if (formData.parentId && formData.parentId !== '') {
        const parentId = typeof formData.parentId === 'string' 
          ? formData.parentId.trim() 
          : String(formData.parentId).trim();
        
        if (parentId !== '') {
          dataToSend.parent_id = parentId;
        }
      }
      
      console.log('parentId sélectionné:', formData.parentId);
      console.log('Données envoyées:', dataToSend);
      await bovinService.create(dataToSend);
      toast.show({
        title: 'Succès',
        description: 'Le bovin a été ajouté avec succès.',
        status: 'success',
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (error: any) {
      console.error('Erreur lors de la création du bovin:', error);
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        'Erreur lors de la création du bovin. Veuillez réessayer.';
      if (error?.data?.errors) {
        const validationErrors: Record<string, string> = {};
        // Mapper les clés snake_case du backend vers camelCase du formulaire
        const keyMapping: Record<string, string> = {
          'numero_identification': 'numeroIdentification',
          'date_naissance': 'dateNaissance',
          'ferme_id': 'fermeId',
        };

        Object.keys(error.data.errors).forEach((key) => {
          const mappedKey = keyMapping[key] || key;
          validationErrors[mappedKey] = Array.isArray(error.data.errors[key])
            ? error.data.errors[key][0]
            : error.data.errors[key];
        });
        setErrors(validationErrors);
        
        // Afficher un message toast avec le premier champ en erreur
        const firstError = Object.values(validationErrors)[0];
        toast.show({
          title: 'Erreur de validation',
          description: firstError || 'Veuillez corriger les erreurs dans le formulaire.',
          status: 'error',
        });
      } else {
        toast.show({
          title: 'Erreur',
          description: errorMessage,
          status: 'error',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const formatDateInput = (text: string) => {
    const numbers = text.replace(/\D/g, '');
    const limited = numbers.slice(0, 8);
  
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
      <LinearGradient
        colors={['#3b82f6', '#2563eb', '#1d4ed8']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientHeader}
      >
        <Box pt="$6" pb="$4" px="$4">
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
      </LinearGradient>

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
                  isDisabled={numeroIdentificationLocked}
                  bg={numeroIdentificationLocked ? '$coolGray100' : '$white'}
                >
                  <InputField
                    placeholder="Ex: BV-001 ou scannez le QR code"
                    value={formData.numeroIdentification}
                    onChangeText={(value) =>
                      updateField('numeroIdentification', value)
                    }
                    editable={!numeroIdentificationLocked}
                  />
                </Input>
                {errors.numeroIdentification && (
                  <Text size="xs" color="$error500">
                    {errors.numeroIdentification}
                  </Text>
                )}
              </VStack>

              {/* Nom (facultatif) */}
              <VStack space="sm">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Nom
                </Text>
                <Input
                  variant="outline"
                  size="lg"
                  isInvalid={!!errors.nom}
                  borderColor={errors.nom ? '$error500' : '$coolGray300'}
                >
                  <InputField
                    placeholder="Ex: Belle"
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

              {/* Sexe */}
              <VStack space="sm">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Sexe *
                </Text>
                <Select
                  selectedValue={formData.sexe}
                  onValueChange={(value) => updateField('sexe', value)}
                  isInvalid={!!errors.sexe}
                >
                  <SelectTrigger>
                    <HStack
                      alignItems="center"
                      justifyContent="space-between"
                      px="$3"
                      py="$3"
                      borderRadius="$md"
                      borderWidth={1}
                      borderColor={errors.sexe ? '$error500' : '$coolGray300'}
                      bg="$white"
                    >
                      <SelectInput placeholder="Sélectionnez le sexe" />
                      <SelectIcon mr="$2" as={ChevronDownIcon} />
                    </HStack>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      <SelectDragIndicatorWrapper>
                        <SelectDragIndicator />
                      </SelectDragIndicatorWrapper>
                      <SelectItem label="Mâle" value="male" />
                      <SelectItem label="Femelle" value="femelle" />
                    </SelectContent>
                  </SelectPortal>
                </Select>
                {errors.sexe && (
                  <Text size="xs" color="$error500">
                    {errors.sexe}
                  </Text>
                )}
              </VStack>

              {/* Parent (optionnel) */}
              <VStack space="sm">
                <Text size="sm" fontWeight="$semibold" color="$text900">
                  Parent
                </Text>
                <Select
                  selectedValue={formData.parentId}
                  onValueChange={(value) => updateField('parentId', value)}
                  isInvalid={!!errors.parentId}
                >
                  <SelectTrigger>
                    <HStack
                      alignItems="center"
                      justifyContent="space-between"
                      px="$3"
                      py="$3"
                      borderRadius="$md"
                      borderWidth={1}
                      borderColor={errors.parentId ? '$error500' : '$coolGray300'}
                      bg="$white"
                    >
                      <SelectInput placeholder={loadingBovins ? "Chargement..." : "Sélectionnez un parent (optionnel)"} />
                      <SelectIcon mr="$2" as={ChevronDownIcon} />
                    </HStack>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectBackdrop />
                    <SelectContent>
                      <SelectDragIndicatorWrapper>
                        <SelectDragIndicator />
                      </SelectDragIndicatorWrapper>
                      <SelectItem label="Aucun parent" value="" />
                      {bovins.map((bovin) => (
                        <SelectItem 
                          key={bovin.id} 
                          label={`${bovin.nom} (${bovin.numero_identification})`} 
                          value={bovin.id} 
                        />
                      ))}
                    </SelectContent>
                  </SelectPortal>
                </Select>
                {errors.parentId && (
                  <Text size="xs" color="$error500">
                    {errors.parentId}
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
            isDisabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Spinner size="small" color="$white" />
                <ButtonText ml="$2">Enregistrement...</ButtonText>
              </>
            ) : (
              <>
                <MaterialIcons name="save" size={20} color="#fff" />
                <ButtonText ml="$2">Enregistrer le bovin</ButtonText>
              </>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
}
