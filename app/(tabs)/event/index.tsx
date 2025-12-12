import {
  Box,
  Heading,
  Text,
  VStack,
  ScrollView,
} from '@gluestack-ui/themed';
import React from 'react';

export default function EventScreen() {
  return (
    <ScrollView bg="$background0" flex={1}>
      <VStack space="lg" p="$6">
        <Heading size="xl" color="$text900">
          Événements
        </Heading>
        <Box bg="$white" borderRadius="$lg" p="$6" borderWidth={1} borderColor="$border200">
          <Text color="$text600">Aucun événement pour le moment</Text>
        </Box>
      </VStack>
    </ScrollView>
  );
}


