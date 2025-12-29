import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { authService } from '@/services/api';
import {
  Box,
  Button,
  ButtonText,
  Center,
  Heading,
  HStack,
  Input,
  InputField,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { Image as ExpoImage } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';

export default function OTPScreen() {
  const [otp, setOtp] = useState(['', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(any)[]>([]);
  const toast = useToast();
  const router = useRouter();
  const { applyAuthSession } = useAuth();
  const params = useLocalSearchParams();
  const token = typeof params.token === 'string' ? params.token : '';
  const email = typeof params.email === 'string' ? params.email : '';

  // Focus sur le premier input au chargement
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    // Ne permettre que les chiffres
    const numericValue = value.replace(/[^0-9]/g, '');
    
    if (numericValue.length > 1) {
     
      const digits = numericValue.slice(0, 5).split('');
      const newOtp = [...otp];
      digits.forEach((digit: string, i: number) => {
        if (index + i < 5) {
          newOtp[index + i] = digit;
        }
      });
      setOtp(newOtp);
      
  
      const nextIndex = Math.min(index + digits.length, 4);
      if (inputRefs.current[nextIndex]) {
        inputRefs.current[nextIndex].focus();
      }
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = numericValue;
    setOtp(newOtp);

 
    if (numericValue && index < 4) {
      if (inputRefs.current[index + 1]) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyPress = (e: any, index: number) => {
 
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      if (inputRefs.current[index - 1]) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = async () => {
    if (!token) {
      toast.show({
        title: 'Session OTP manquante',
        description: 'Veuillez relancer la connexion.',
        status: 'error',
      });
      router.replace('/(auth)/login');
      return;
    }

    const otpString = otp.join('');
    if (otpString.length !== 5) {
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
        code: otpString,
      });

      if (response.token && response.user) {
        await applyAuthSession({ token: response.token, user: response.user });
        toast.show({
          title: 'Connexion réussie',
          description: 'Bienvenue !',
          status: 'success',
        });
        router.replace('/(tabs)');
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
              <Text size="sm" color="$text700" fontWeight="$medium" textAlign="center">
                Code OTP {email ? `(envoyé à ${email})` : ''}
              </Text>
              <HStack space="sm" justifyContent="center" alignItems="center">
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    variant="outline"
                    size="lg"
                    w={60}
                    h={60}
                    borderRadius="$lg"
                    borderColor={digit ? '$primary500' : '$border300'}
                    borderWidth={digit ? 2 : 1}
                    $focus-borderColor="$primary500"
                  >
                    <InputField
                      ref={(ref: any) => {
                        inputRefs.current[index] = ref;
                      }}
                      value={digit}
                      onChangeText={(value: string) => handleOtpChange(value, index)}
                      onKeyPress={(e: any) => handleKeyPress(e, index)}
                      keyboardType="number-pad"
                      autoCapitalize="none"
                      autoCorrect={false}
                      maxLength={1}
                      textAlign="center"
                      fontSize="$2xl"
                      fontWeight="$bold"
                    />
                  </Input>
                ))}
              </HStack>
            </VStack>

            <Button
              size="lg"
              action="primary"
              borderRadius="$lg"
              isDisabled={otp.join('').length !== 5 || isLoading}
              onPress={handleSubmit}
            >
              <ButtonText>{isLoading ? 'Vérification...' : 'Valider'}</ButtonText>
            </Button>

            <Pressable onPress={() => router.replace('/(auth)/login')}>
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