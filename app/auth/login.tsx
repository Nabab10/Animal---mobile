import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/useToast';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  Input,
  InputField,
  Pressable,
  Spinner,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { Image as ExpoImage } from 'expo-image';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

export default function Login() {
  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState<'login' | 'verify'>('login');
  const [verificationToken, setVerificationToken] = useState('');
  const [maskedEmail, setMaskedEmail] = useState('');

  const toast = useToast();
  const router = useRouter();
  const { login, networkStatus } = useAuth();

  useEffect(() => {
    if (step === 'verify') {
      // Redirige vers l'écran OTP dédié avec les infos nécessaires
      router.replace({
        pathname: '/auth/otp',
        params: {
          token: verificationToken,
          email: maskedEmail,
        },
      });
    }
  }, [step, router, verificationToken, maskedEmail]);

  const handleLogin = async () => {
   
    const identifier = mode === 'email' ? email.trim() : phone.trim();

    if (!identifier) {
      toast.show({
        title: 'Champ requis',
        description: mode === 'email'
          ? 'Veuillez entrer votre adresse email'
          : 'Veuillez entrer votre numéro de téléphone',
        status: 'error',
        duration: 4000,
      });
      return;
    }

    if (mode === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
      toast.show({
        title: 'Email invalide',
        description: 'Veuillez entrer une adresse email valide',
        status: 'error',
        duration: 4000,
      });
      return;
    }

    if (mode === 'phone' && !/^[0-9]{10,}$/.test(identifier)) {
      toast.show({
        title: 'Téléphone invalide',
        description: 'Veuillez entrer un numéro de téléphone valide (minimum 10 chiffres)',
        status: 'error',
        duration: 4000,
      });
      return;
    }

    if (!password || password.trim().length === 0) {
      toast.show({
        title: 'Mot de passe requis',
        description: 'Veuillez entrer votre mot de passe',
        status: 'error',
        duration: 4000,
      });
      return;
    }

    if (networkStatus === 'offline') {
      toast.show({
        title: 'Hors ligne',
        description: 'Pas de connexion internet. Veuillez vous connecter pour vous authentifier.',
        status: 'warning',
      });
      return;
    }
    try {
      setIsLoading(true);
      const result = await login({ identifier, password, login_type: mode });
      if (result.requires_verification) {
        setVerificationToken(result.verification_token ?? '');
        setMaskedEmail(result.email ?? '');
        setStep('verify');
        toast.show({
          title: 'Code envoyé',
          description: result.message || 'Un code a été envoyé par email',
          status: 'info',
          duration: 5000,
        });
        return;
      }
      if (result.token && result.user) {
        toast.show({
          title: 'Connexion réussie',
          description: 'Bienvenue !',
          status: 'success',
        });
        router.replace('/accueil/Accueil');
      }
    } catch (error: any) {
      console.log(error);
      toast.show({
        title: 'Erreur de connexion',
        description: error?.data?.message || error?.message || 'Une erreur est survenue lors de la connexion',
        status: 'error',
        duration: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'verify') {
    return (
      <Box flex={1} bg="$background0" alignItems="center" justifyContent="center">
        <VStack space="sm" alignItems="center">
          <Spinner size="large" color="$primary600" />
          <Text color="$text700">Redirection vers la vérification OTP...</Text>
        </VStack>
      </Box>
    );
  }

  return (
    <Box flex={1} bg="$background0" px="$6" alignItems="center" justifyContent="center">
      <Box w="$full" maxWidth={420}>
        <VStack space="xl" alignItems="center">
          {/* Logo/Header */}
          <VStack space="sm" alignItems="center" mb="$4">
            <Box
              w={120}
              h={120}
              borderRadius="$full"
              alignItems="center"
              justifyContent="center"
              mb="$2"
              overflow="hidden"
              borderWidth={3}
              borderColor="$primary500"
            >
              <ExpoImage
                source={require('@/assets/images/bovin.png')}
                style={{ width: 120, height: 120 }}
                contentFit="cover"
              />
            </Box>
            <Heading size="2xl" color="$text900" textAlign="center">
              Bovin
            </Heading>
            <Text size="md" color="$text600" textAlign="center">
              Gérez vos bovins en toute simplicité
            </Text>
          </VStack>

          {/* Mode Selector */}
          <Box w="$full" bg="$background50" borderRadius="$xl" p="$2">
            <HStack space="sm">
              <Pressable
                flex={1}
                onPress={() => setMode('email')}
                bg={mode === 'email' ? '$primary500' : 'transparent'}
                borderRadius="$lg"
                p="$3"
                alignItems="center"
                justifyContent="center"
              >
                <HStack space="xs" alignItems="center">
                  <MaterialIcons
                    name="email"
                    size={20}
                    color={mode === 'email' ? '#fff' : '#666'}
                  />
                  <Text
                    color={mode === 'email' ? '$white' : '$text600'}
                    fontWeight={mode === 'email' ? '$bold' : '$normal'}
                    size="sm"
                  >
                    Email
                  </Text>
                </HStack>
              </Pressable>
              <Pressable
                flex={1}
                onPress={() => setMode('phone')}
                bg={mode === 'phone' ? '$primary500' : 'transparent'}
                borderRadius="$lg"
                p="$3"
                alignItems="center"
                justifyContent="center"
              >
                <HStack space="xs" alignItems="center">
                  <MaterialIcons
                    name="phone"
                    size={20}
                    color={mode === 'phone' ? '#fff' : '#666'}
                  />
                  <Text
                    color={mode === 'phone' ? '$white' : '$text600'}
                    fontWeight={mode === 'phone' ? '$bold' : '$normal'}
                    size="sm"
                  >
                    Téléphone
                  </Text>
                </HStack>
              </Pressable>
            </HStack>
          </Box>

          {/* Form */}
          <VStack space="lg" w="$full">
            {/* Email/Phone Input */}
            <VStack space="xs">
              <Text size="sm" color="$text700" fontWeight="$medium">
                {mode === 'email' ? 'Adresse email' : 'Numéro de téléphone'}
              </Text>
              <Box position="relative">
                <Input
                  variant="outline"
                  size="lg"
                  borderRadius="$lg"
                  borderColor="$border300"
                  $focus-borderColor="$primary500"
                >
                  <InputField
                    placeholder={mode === 'email' ? 'exemple@email.com' : '0100000000'}
                    value={mode === 'email' ? email : phone}
                    onChangeText={mode === 'email' ? setEmail : setPhone}
                    keyboardType={mode === 'email' ? 'email-address' : 'phone-pad'}
                    autoCapitalize="none"
                    autoCorrect={false}
                    pl="$12"
                  />
                </Input>
                <Box position="absolute" left="$3" top="50%" style={{ transform: [{ translateY: -10 }] }}>
                  <MaterialIcons
                    name={mode === 'email' ? 'email' : 'phone'}
                    size={20}
                    color="#666"
                  />
                </Box>
              </Box>
            </VStack>

            {/* Password Input */}
            <VStack space="xs">
              <Text size="sm" color="$text700" fontWeight="$medium">
                Mot de passe
              </Text>
              <Box position="relative">
                <Input
                  variant="outline"
                  size="lg"
                  borderRadius="$lg"
                  borderColor="$border300"
                  $focus-borderColor="$primary500"
                >
                  <InputField
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    pl="$12"
                    pr="$12"
                  />
                </Input>
                <Box position="absolute" left="$3" top="50%" style={{ transform: [{ translateY: -10 }] }}>
                  <MaterialIcons name="lock" size={20} color="#666" />
                </Box>
                <Pressable
                  position="absolute"
                  right="$3"
                  top="50%"
                  style={{ transform: [{ translateY: -10 }] }}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <MaterialIcons
                    name={showPassword ? 'visibility' : 'visibility-off'}
                    size={20}
                    color="#666"
                  />
                </Pressable>
              </Box>
            </VStack>

            {/* Network Status */}
            {networkStatus === 'offline' && (
              <Box
                bg="$warning100"
                borderRadius="$md"
                p="$3"
                borderWidth={1}
                borderColor="$warning300"
              >
                <HStack space="sm" alignItems="center">
                  <MaterialIcons name="wifi-off" size={20} color="#f59e0b" />
                  <Text size="sm" color="$warning700">
                    Mode hors ligne - Connexion limitée
                  </Text>
                </HStack>
              </Box>
            )}

            {/* Login Button */}
            <Button
              size="lg"
              action="primary"
              borderRadius="$lg"
              onPress={handleLogin}
              isDisabled={isLoading || networkStatus === 'offline'}
              $disabled-opacity="$50"
            >
              {isLoading ? (
                <HStack space="sm" alignItems="center">
                  <Spinner size="small" color="$white" />
                  <ButtonText>Connexion...</ButtonText>
                </HStack>
              ) : (
                <ButtonText>Se connecter</ButtonText>
              )}
            </Button>

            {/* Forgot Password Link */}
            <Pressable>
              <Text
                size="sm"
                color="$primary600"
                textAlign="center"
                fontWeight="$medium"
              >
                Mot de passe oublié ?
              </Text>
            </Pressable>
          </VStack>
        </VStack>
      </Box>
    </Box>
  );
}
