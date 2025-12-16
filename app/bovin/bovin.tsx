import { Box, HStack, Text, VStack } from '@gluestack-ui/themed';
import React from 'react';

// Définition des types
type Order = {
  id: string;
  items: number;
  name: string;
  city: string;
  price: string;
  status: string;
  action: 'success' | 'info' | 'warning';
};

// Données des commandes
const orders: Order[] = [
  { id: 'Max', items: 3, name: 'Rajesh Kumar', city: 'New Jersey', price: '$200', status: 'Sain', action: 'success' },
  { id: 'Luna', items: 2, name: 'Priya Sharma', city: 'Austin', price: '$150', status: 'Gestation', action: 'info' },
  { id: 'Bella', items: 3, name: 'Ravi Patel', city: 'Seattle', price: '$215', status: 'Malade', action: 'warning' },
  { id: 'Hori', items: 4, name: 'Ananya Gupta', city: 'California', price: '$88', status: 'Gestation', action: 'info' },
];

// Fonction pour récupérer la couleur selon le statut
const getStatutColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'sain':
      return '#28a745'; // vert
    case 'gestation':
      return '#fd7e14'; // orange
    case 'malade':
      return '#dc3545'; // rouge
    default:
      return '#6c757d'; // gris par défaut
  }
};

// Composant réutilisable pour les cellules du tableau
const TableCell = ({
  children,
  bold = false,
  flex = 1,
}: {
  children: React.ReactNode;
  bold?: boolean;
  flex?: number;
}) => (
  <Box flex={flex} px="$0" py="$1">
    <Text
      fontWeight={bold ? '$bold' : '$normal'}
      size="sm"
      color={bold ? '$white' : '$textDark400'}
    >
      {children}
    </Text>
  </Box>
);

// Composant principal du tableau
export default function OrdersTable() {
  return (
    <Box
      mt="$9"
      p="$0"
      bg="$background0"
      borderRadius="$lg"
      borderWidth={1}
      borderColor="$coolGray300"
      overflow="hidden"
    >
      {/* En-tête du tableau */}
      <HStack
        bg="#393ce0ff"
        py="$3"
        borderBottomWidth={1}
        borderColor="$coolGray300"
      >
        <TableCell bold flex={1}>Nom</TableCell>
        <TableCell bold flex={0.7}>Id</TableCell>
        <TableCell bold flex={1.5}>Age</TableCell>
        <TableCell bold flex={1.2}>Race</TableCell>
        <TableCell bold flex={1.2}>Etat</TableCell>
      </HStack>

      {/* Corps du tableau */}
      <VStack space="none">
        {orders.map((order, index) => (
          <HStack
            key={order.id}
            py="$2"
            bg={index % 2 === 0 ? '$backgroundLight50' : '$white'}
            alignItems="center"
            borderBottomWidth={1}
            borderColor="$coolGray100"
            borderLeftWidth={1}
            borderLeftColor="$coolGray100"
            borderRightWidth={1}
            borderRightColor="$coolGray100"
          >
            <TableCell flex={1}>{order.id}</TableCell>
            <TableCell flex={0.7}>{order.items}</TableCell>
            <TableCell flex={1.5}>{order.name}</TableCell>
            <TableCell flex={1.2}>{order.city}</TableCell>

            {/* Badge état centré */}
            <TableCell flex={1.2}>
              <Box
                bg={getStatutColor(order.status)}
                px="$3"
                py="$1"
                borderRadius="$full"
                alignItems="center"
                justifyContent="center"
                alignSelf="center"
              >
                <Text
                  size="xs"
                  color="$white"
                  fontWeight="$semibold"
                  textAlign="center"
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </Text>
              </Box>
            </TableCell>

          </HStack>
        ))}
      </VStack>
    </Box>
  );
}
