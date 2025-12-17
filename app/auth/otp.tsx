import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { authService } from '@/services/api';
import {
  Box,
  Button,
  ButtonText,
  Center,
  Heading,
  Input,
  InputField,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { Image as ExpoImage } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

export default function OTPScreen() {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const { applyAuthSession } = useAuth();
  const params = useLocalSearchParams();
  const token = typeof params.token === 'string' ? params.token : '';
  const email = typeof params.email === 'string' ? params.email : '';

  const handleSubmit = async () => {
    if (!token) {
      toast.show({
        title: 'Session OTP manquante',
        description: 'Veuillez relancer la connexion.',
        status: 'error',
      });
      router.replace('/auth/login');
      return;
    }

    if (otp.length !== 5) {
      toast.show({
        title: 'Code incomplet',
        description: 'Le code doit contenir exactement 5 chiffres.',
        status: 'error',
      });
      return;
    }

    try {
      setIsLoading(true);
      const response = await authService.verifyCode({
        verification_token: token,
        code: otp,
      });

      if (response.token && response.user) {
        await applyAuthSession({ token: response.token, user: response.user });
        toast.show({
          title: 'Connexion réussie',
          description: 'Bienvenue !',
          status: 'success',
        });
        router.replace('/accueil/Accueil');
      } else {
        toast.show({
          title: 'Code invalide',
          description: response?.message || 'Impossible de vérifier le code.',
          status: 'error',
        });
      }
    } catch (error: any) {
      toast.show({
        title: 'Erreur OTP',
        description: error?.data?.message || error?.message || 'Vérification impossible',
        status: 'error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Center flex={1} bg="$background0" px="$6">
      <Box w="$full" maxWidth={420}>
        <VStack space="xl" alignItems="center">
          {/* Logo / En-tête */}
          <VStack space="sm" alignItems="center" mb="$2">
            <Box
              w={100}
              h={100}
              borderRadius="$full"
              alignItems="center"
              justifyContent="center"
              overflow="hidden"
              borderWidth={3}
              borderColor="$primary500"
            >
              <ExpoImage
                source={require('@/assets/images/bovin.png')}
                style={{ width: 100, height: 100 }}
                contentFit="cover"
              />
            </Box>
            <Heading size="xl" color="$text900" textAlign="center">
              Vérification OTP
            </Heading>
            <Text size="sm" color="$text600" textAlign="center">
              Saisissez le code reçu pour continuer.
            </Text>
          </VStack>

          {/* Champ OTP */}
          <VStack space="md" w="$full">
            <VStack space="xs">
              <Text size="sm" color="$text700" fontWeight="$medium">
                Code OTP {email ? `(envoyé à ${email})` : ''}
              </Text>
              <Input
                variant="outline"
                size="lg"
                borderRadius="$lg"
                borderColor="$border300"
                $focus-borderColor="$primary500"
              >
                <InputField
                  placeholder="Code à 5 chiffres"
                  value={otp}
                  onChangeText={setOtp}
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoCorrect={false}
                  maxLength={5}
                  textAlign="center"
                />
              </Input>
            </VStack>

            <Button
              size="lg"
              action="primary"
              borderRadius="$lg"
              isDisabled={otp.length !== 5 || isLoading}
              onPress={handleSubmit}
            >
              <ButtonText>{isLoading ? 'Vérification...' : 'Valider'}</ButtonText>
            </Button>

            <Pressable onPress={() => router.replace('/auth/login')}>
              <Text
                size="sm"
                color="$primary600"
                textAlign="center"
                fontWeight="$medium"
              >
                Retour
              </Text>
            </Pressable>
          </VStack>
        </VStack>
      </Box>
    </Center>
  );
}