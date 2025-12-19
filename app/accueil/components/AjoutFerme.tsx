import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { fermeService } from '@/services/fermeService';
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
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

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

export default function AjoutFerme({ onBack, onSuccess }: AjoutFermeProps) {
  const { networkStatus } = useAuth();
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
        showToast({
          title: 'Permission refusée',
          description:
            "La permission d'accéder à la localisation a été refusée. Vous pouvez remplir manuellement les champs.",
          status: 'error',
        });
        setLoadingLocation(false);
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
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    if (networkStatus === 'offline') {
      showToast({
        title: 'Mode hors ligne',
        description: 'Vous devez être connecté pour ajouter une ferme.',
        status: 'error',
      });
      return;
    }
    
    try {
      const dataToSend = {
        nom: formData.nom.trim(),
        commune: formData.commune.trim(),
        ville: formData.ville.trim(),
        departement: formData.departement.trim(),
        latitude: formData.latitude || null,
        longitude: formData.longitude || null,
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
        showToast({
          title: 'Erreur de validation',
          description: 'Veuillez corriger les erreurs dans le formulaire.',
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
      <Box bg="$primary600" pt="$12" pb="$4" px="$4">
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
          >
            <HStack justifyContent="space-between" alignItems="center">
              <VStack flex={1}>
                <Text size="md" fontWeight="$bold" color="$text900" mb="$1">
                  Localisation GPS
                </Text>
                <Text size="sm" color="$text600">
                  {loadingLocation
                    ? 'Récupération de votre position...'
                    : formData.latitude && formData.longitude
                    ? `Lat: ${formData.latitude.substring(0, 8)}, Lng: ${formData.longitude.substring(0, 8)}`
                    : 'Cliquez pour obtenir votre localisation'}
                </Text>
              </VStack>
              <Button
                size="sm"
                bg="$primary600"
                onPress={getCurrentLocation}
                isDisabled={loadingLocation}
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
            <Input
              variant="outline"
              size="lg"
              isInvalid={!!errors.departement}
              borderColor={errors.departement ? '$error500' : '$coolGray300'}
            >
              <InputField
                placeholder="Ex: Atlantique"
                value={formData.departement}
                onChangeText={(value) => updateField('departement', value)}
              />
            </Input>
            {errors.departement && (
              <Text size="xs" color="$error500">
                {errors.departement}
              </Text>
            )}
          </VStack>


          {/* Coordonnées GPS (grisées, remplies automatiquement) */}
          {formData.latitude && formData.longitude && (
            <Box bg="$coolGray50" borderRadius="$lg" p="$4" borderWidth={1} borderColor="$coolGray200">
              <Text size="sm" fontWeight="$semibold" color="$text900" mb="$3">
                Coordonnées GPS
              </Text>
              <HStack space="md">
                <VStack flex={1} space="sm">
                  <Text size="xs" color="$text600">
                    Latitude
                  </Text>
                  <Input variant="outline" size="lg" isDisabled bg="$coolGray100">
                    <InputField
                      value={formData.latitude}
                      editable={false}
                      color="$text600"
                    />
                  </Input>
                </VStack>
                <VStack flex={1} space="sm">
                  <Text size="xs" color="$text600">
                    Longitude
                  </Text>
                  <Input variant="outline" size="lg" isDisabled bg="$coolGray100">
                    <InputField
                      value={formData.longitude}
                      editable={false}
                      color="$text600"
                    />
                  </Input>
                </VStack>
              </HStack>
            </Box>
          )}

          {/* Bouton de soumission */}
          <Button
            size="lg"
            bg="$primary600"
            onPress={handleSubmit}
            mt="$4"
            mb="$6"
            isDisabled={isSubmitting || networkStatus === 'offline'}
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

