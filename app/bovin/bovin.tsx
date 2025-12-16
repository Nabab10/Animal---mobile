import { Center, Text, VStack } from '@gluestack-ui/themed';

export default function Bovin() {
  return (
    <Center flex={1}>
      <VStack space="sm" alignItems="center">
        <Text size="lg" fontWeight="$bold">
          Bovins
        </Text>
        <Text size="sm" color="$text600">
          Gestion des bovins
        </Text>
      </VStack>
    </Center>
  );
}
