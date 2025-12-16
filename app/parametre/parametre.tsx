import { Center, Text, VStack } from '@gluestack-ui/themed';

export default function Paramètres() {
  return (
    <Center flex={1}>
      <VStack space="sm" alignItems="center">
        <Text size="lg" fontWeight="$bold">
          Profil
        </Text>
        <Text size="sm" color="$text600">
          Informations utilisateur
        </Text>
      </VStack>
    </Center>
  );
}
