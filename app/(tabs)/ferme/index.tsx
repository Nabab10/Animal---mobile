import {
    Box,
    Heading,
    ScrollView,
    Text,
    VStack,
} from '@gluestack-ui/themed';
import React from 'react';

export default function FermeScreen() {
  return (
    <ScrollView bg="$background0" flex={1}>
      <VStack space="lg" p="$6">
        <Heading size="xl" color="$text900">
          Mes Fermes
        </Heading>
        <Box bg="$white" borderRadius="$lg" p="$6" borderWidth={1} borderColor="$border200">
          <Text color="$text600">Aucune ferme pour le moment</Text>
        </Box>
      </VStack>
    </ScrollView>
  );
}


