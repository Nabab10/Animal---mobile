import { useToast } from '@/hooks/useToast';
import { fermeService } from '@/services/fermeService';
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
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Linking } from 'react-native';

interface AjoutFermeProps {
  onBack: () => void;
  onSuccess?: (ferme: {
    nom: string;
    commune: string;
    departement: string;
    ville: string;
    localisation: string;
  }) => void;
}

// Liste des 12 départements du Bénin
const DEPARTEMENTS_BENIN = [
  'Alibori',
  'Atacora',
  'Atlantique',
  'Borgou',
  'Collines',
  'Couffo',
  'Donga',
  'Littoral',
  'Mono',
  'Ouémé',
  'Plateau',
  'Zou',
];

export default function AjoutFerme({ onBack, onSuccess }: AjoutFermeProps) {
  const { show: showToast } = useToast();
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    commune: '',
    departement: '',
    ville: '',
    latitude: '',
    longitude: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    getCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getCurrentLocation = async () => {
    try {
      setLoadingLocation(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLoadingLocation(false);
        
        // Vérifier si la permission peut être demandée à nouveau
        const permissionInfo = await Location.getForegroundPermissionsAsync();
        
        if (!permissionInfo.canAskAgain) {
          // Permission refusée définitivement, ouvrir les paramètres
          showToast({
            title: 'Permission refusée',
            description:
              "Ouverture des paramètres pour activer la localisation...",
            status: 'info',
          });
          
          try {
            await Linking.openSettings();
          } catch (error) {
            console.error('Erreur lors de l\'ouverture des paramètres:', error);
            showToast({
              title: 'Erreur',
              description: 'Impossible d\'ouvrir les paramètres. Veuillez les ouvrir manuellement.',
              status: 'error',
            });
          }
        } else {
          // Permission refusée mais peut être redemandée, ouvrir quand même les paramètres pour faciliter
          showToast({
            title: 'Permission refusée',
            description:
              "Ouverture des paramètres pour activer la localisation...",
            status: 'info',
          });
          
          try {
            await Linking.openSettings();
          } catch (error) {
            console.error('Erreur lors de l\'ouverture des paramètres:', error);
          }
        }
        return;
      }

      // Obtenir la position actuelle
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;
      const geocodeResult = await Location.reverseGeocodeAsync({
        latitude,
        longitude,
      });

      if (geocodeResult && geocodeResult.length > 0) {
        const address = geocodeResult[0];
        setFormData((prev) => ({
          ...prev,
          latitude: latitude.toString(),
          longitude: longitude.toString(),
          commune: address.district || address.subregion || '',
          departement: address.region || '',
          ville: address.city || address.name || '',
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          latitude: latitude.toString(),
          longitude: longitude.toString(),
        }));
      }
    } catch (error) {
      console.error('Erreur lors de la récupération de la localisation:', error);
      showToast({
        title: 'Erreur localisation',
        description:
          'Impossible de récupérer votre localisation. Veuillez remplir les champs manuellement.',
        status: 'error',
      });
    } finally {
      setLoadingLocation(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nom.trim()) {
      newErrors.nom = 'Le nom de la ferme est requis';
    }
    if (!formData.commune.trim()) {
      newErrors.commune = 'La commune est requise';
    }

    if (!formData.departement.trim()) {
      newErrors.departement = 'Le département est requis';
    }

    if (!formData.ville.trim()) {
      newErrors.ville = 'La ville est requise';
    }

    if (!formData.latitude || !formData.latitude.trim()) {
      newErrors.latitude = 'La latitude est requise';
    } else {
      const lat = parseFloat(formData.latitude);
      if (isNaN(lat) || lat < -90 || lat > 90) {
        newErrors.latitude = 'La latitude doit être un nombre entre -90 et 90';
      }
    }

    if (!formData.longitude || !formData.longitude.trim()) {
      newErrors.longitude = 'La longitude est requise';
    } else {
      const lng = parseFloat(formData.longitude);
      if (isNaN(lng) || lng < -180 || lng > 180) {
        newErrors.longitude = 'La longitude doit être un nombre entre -180 et 180';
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
      const dataToSend = {
        nom: formData.nom.trim(),
        commune: formData.commune.trim(),
        ville: formData.ville.trim(),
        departement: formData.departement.trim(),
        latitude: parseFloat(formData.latitude.trim()),
        longitude: parseFloat(formData.longitude.trim()),
      };
      console.log('dataToSend', dataToSend);
      
      const ferme = await fermeService.create(dataToSend);
      showToast({
        title: 'Succès',
        description: 'La ferme a été créée avec succès.',
        status: 'success',
      });
      const localisation = `${formData.commune}, ${formData.ville}, ${formData.departement}`;
      if (onSuccess) {
        onSuccess({
          nom: ferme.nom,
          commune: ferme.commune || formData.commune,
          departement: ferme.departement || formData.departement,
          ville: ferme.ville || formData.ville,
          localisation,
        });
      }

      // Retourner à l'écran précédent après succès
      onBack();
    } catch (error: any) {
      console.error('Erreur lors de la création de la ferme:', error);
      const errorMessage =
        error?.data?.message ||
        error?.message ||
        'Erreur lors de la création de la ferme. Veuillez réessayer.';
      
      // Gérer les erreurs de validation du backend
      if (error?.data?.errors) {
        const validationErrors: Record<string, string> = {};
        Object.keys(error.data.errors).forEach((key) => {
          validationErrors[key] = Array.isArray(error.data.errors[key])
            ? error.data.errors[key][0]
            : error.data.errors[key];
        });
        setErrors(validationErrors);
        
        // Afficher le premier message d'erreur spécifique
        const firstError = Object.values(validationErrors)[0];
        showToast({
          title: 'Erreur de validation',
          description: firstError || 'Veuillez corriger les erreurs dans le formulaire.',
          status: 'error',
        });
      } else {
        showToast({
          title: 'Erreur',
          description: errorMessage,
          status: 'error',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box flex={1} bg="$background0">
      {/* En-tête */}
      <Box bg="$primary600" pt="$4" pb="$4" px="$4">
        <HStack alignItems="center" space="md">
          <Pressable onPress={onBack}>
            <MaterialIcons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          <VStack flex={1}>
            <Text size="xl" fontWeight="$bold" color="$white">
              Ajouter une ferme
            </Text>
            <Text size="sm" color="$white" opacity={0.9} mt="$1">
              Remplissez les informations de votre ferme
            </Text>
          </VStack>
        </HStack>
      </Box>

      {/* Formulaire */}
      <ScrollView flex={1} px="$4" py="$4">
        <VStack space="lg">
          <Box
            bg="$white"
            borderRadius="$lg"
            p="$4"
            borderWidth={1}
            borderColor="$coolGray200"
            borderLeftWidth={4}
            borderLeftColor="#06b6d4"
          >
            <HStack justifyContent="space-between" alignItems="center">
              <VStack flex={1}>
                <HStack space="sm" alignItems="center" mb="$2">
                  <Box bg="#06b6d420" borderRadius="$md" p="$1.5">
                    <MaterialIcons name="my-location" size={18} color="#06b6d4" />
                  </Box>
                  <Text size="md" fontWeight="$bold" color="$text900">
                    Localisation GPS
                  </Text>
                </HStack>
                <Text size="sm" color="$text600" ml="$8">
                  {loadingLocation
                    ? 'Récupération de votre position...'
                    : formData.latitude && formData.longitude
                    ? `Lat: ${formData.latitude.substring(0, 8)}, Lng: ${formData.longitude.substring(0, 8)}`
                    : 'Cliquez pour obtenir votre localisation'}
                </Text>
              </VStack>
              <Button
                size="sm"
                bg="#06b6d4"
                onPress={getCurrentLocation}
                isDisabled={loadingLocation}
                ml="$2"
              >
                <MaterialIcons
                  name={loadingLocation ? 'hourglass-empty' : 'my-location'}
                  size={20}
                  color="#fff"
                />
                <ButtonText ml="$2">
                  {loadingLocation ? 'Chargement...' : 'Localiser'}
                </ButtonText>
              </Button>
            </HStack>
          </Box>

          {/* Nom de la ferme */}
          <VStack space="sm" mt="$4">
            <Text size="md" fontWeight="$semibold" color="$text900">
              Nom de la ferme *
            </Text>
            <Input
              variant="outline"
              size="lg"
              isInvalid={!!errors.nom}
              borderColor={errors.nom ? '$error500' : '$coolGray300'}
            >
              <InputField
                placeholder="Ex: Ferme du Soleil"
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

          {/* Commune */}
          <VStack space="sm">
            <Text size="sm" fontWeight="$semibold" color="$text900">
              Commune *
            </Text>
            <Input
              variant="outline"
              size="lg"
              isInvalid={!!errors.commune}
              borderColor={errors.commune ? '$error500' : '$coolGray300'}
            >
              <InputField
                placeholder="Ex: Abomey-Calavi"
                value={formData.commune}
                onChangeText={(value) => updateField('commune', value)}
              />
            </Input>
            {errors.commune && (
              <Text size="xs" color="$error500">
                {errors.commune}
              </Text>
            )}
          </VStack>

          {/* Ville */}
          <VStack space="sm">
            <Text size="sm" fontWeight="$semibold" color="$text900">
              Ville *
            </Text>
            <Input
              variant="outline"
              size="lg"
              isInvalid={!!errors.ville}
              borderColor={errors.ville ? '$error500' : '$coolGray300'}
            >
              <InputField
                placeholder="Ex: Cotonou"
                value={formData.ville}
                onChangeText={(value) => updateField('ville', value)}
              />
            </Input>
            {errors.ville && (
              <Text size="xs" color="$error500">
                {errors.ville}
              </Text>
            )}
          </VStack>

          {/* Département */}
          <VStack space="sm">
            <Text size="sm" fontWeight="$semibold" color="$text900">
              Département *
            </Text>
            <Select
              selectedValue={formData.departement}
              onValueChange={(value) => updateField('departement', value)}
              isInvalid={!!errors.departement}
            >
              <SelectTrigger>
                <HStack
                  alignItems="center"
                  justifyContent="space-between"
                  px="$3"
                  py="$3"
                  borderRadius="$md"
                  borderWidth={1}
                  borderColor={errors.departement ? '$error500' : '$coolGray300'}
                  bg="$white"
                >
                  <SelectInput 
                    placeholder={formData.departement || 'Sélectionner un département'} 
                  />
                  <SelectIcon mr="$2" as={ChevronDownIcon} />
                </HStack>
              </SelectTrigger>
              <SelectPortal>
                <SelectBackdrop />
                <SelectContent>
                  <SelectDragIndicatorWrapper>
                    <SelectDragIndicator />
                  </SelectDragIndicatorWrapper>
                  {DEPARTEMENTS_BENIN.map((dept: string) => (
                    <SelectItem key={dept} label={dept} value={dept} />
                  ))}
                </SelectContent>
              </SelectPortal>
            </Select>
            {errors.departement && (
              <Text size="xs" color="$error500">
                {errors.departement}
              </Text>
            )}
          </VStack>


          {/* Coordonnées GPS (obligatoires) */}
          <Box bg="$white" borderRadius="$lg" p="$4" borderWidth={1} borderColor="$coolGray200">
            <Text size="sm" fontWeight="$semibold" color="$text900" mb="$3">
              Coordonnées GPS *
            </Text>
            <HStack space="md">
              <VStack flex={1} space="sm">
                <Text size="xs" color="$text600">
                  Latitude *
                </Text>
                <Input 
                  variant="outline" 
                  size="lg" 
                  isInvalid={!!errors.latitude}
                  borderColor={errors.latitude ? '$error500' : '$coolGray300'}
                  isDisabled
                  bg="$coolGray100"
                >
                  <InputField
                    value={formData.latitude}
                    editable={false}
                    placeholder="Ex: 6.3725"
                    keyboardType="numeric"
                    color="$text600"
                  />
                </Input>
                {errors.latitude && (
                  <Text size="xs" color="$error500">
                    {errors.latitude}
                  </Text>
                )}
              </VStack>
              <VStack flex={1} space="sm">
                <Text size="xs" color="$text600">
                  Longitude *
                </Text>
                <Input 
                  variant="outline" 
                  size="lg" 
                  isInvalid={!!errors.longitude}
                  borderColor={errors.longitude ? '$error500' : '$coolGray300'}
                  isDisabled
                  bg="$coolGray100"
                >
                  <InputField
                    value={formData.longitude}
                    editable={false}
                    placeholder="Ex: 2.3545"
                    keyboardType="numeric"
                    color="$text600"
                  />
                </Input>
                {errors.longitude && (
                  <Text size="xs" color="$error500">
                    {errors.longitude}
                  </Text>
                )}
              </VStack>
            </HStack>
            <Text size="xs" color="$text500" mt="$2">
              Utilisez le bouton Localiser pour remplir automatiquement ces champs
            </Text>
          </Box>

          {/* Bouton de soumission */}
          <Button
            size="lg"
            bg="$primary600"
            onPress={handleSubmit}
            mt="$4"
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
                <ButtonText ml="$2">Enregistrer la ferme</ButtonText>
              </>
            )}
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
}

