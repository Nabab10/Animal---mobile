import { Center, Text, VStack } from '@gluestack-ui/themed';

export default function OTPScreen() {
  return (
    <Center flex={1} bg="$background0">
      <VStack space="md" alignItems="center">
        <Text size="lg" color="$text900">
          Vérification OTP
        </Text>
        <Text size="sm" color="$text600">
          Cette fonctionnalité sera implémentée prochainement
        </Text>
      </VStack>
    </Center>
  );
}


