import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  Button,
  ButtonText,
  HStack,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

interface QRCodeScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
}

export default function QRCodeScanner({
  onScan,
  onClose,
}: QRCodeScannerProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return (
      <Box flex={1} bg="$black" alignItems="center" justifyContent="center">
        <Text color="$white">Demande de permission...</Text>
      </Box>
    );
  }

  if (!permission.granted) {
    return (
      <Box flex={1} bg="$black" alignItems="center" justifyContent="center" px="$4">
        <VStack space="$4" alignItems="center">
          <MaterialIcons name="camera-alt" size={64} color="#fff" />
          <Text color="$white" size="lg" textAlign="center" fontWeight="$bold">
            Permission d'accès à la caméra requise
          </Text>
          <Text color="$white" size="sm" textAlign="center" opacity={0.8}>
            Nous avons besoin d'accéder à votre caméra pour scanner le code QR
          </Text>
          <Button bg="$primary600" onPress={requestPermission}>
            <ButtonText>Autoriser la caméra</ButtonText>
          </Button>
          <Button variant="outline" borderColor="$white" onPress={onClose}>
            <ButtonText color="$white">Annuler</ButtonText>
          </Button>
        </VStack>
      </Box>
    );
  }

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!scanned) {
      setScanned(true);
      onScan(data);
    }
  };

  return (
    <Box flex={1} bg="$black">
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      >
        {/* Overlay avec cadre de scan */}
        <Box flex={1} position="relative">
          {/* Zone de scan centrée */}
          <Box
            position="absolute"
            top="40%"
            left="10%"
            right="10%"
            height={250}
            borderWidth={3}
            borderColor="$primary600"
            borderRadius="$lg"
            alignItems="center"
            justifyContent="center"
          >
            <Box
              position="absolute"
              top={-3}
              left={-3}
              width={30}
              height={30}
              borderTopWidth={3}
              borderLeftWidth={3}
              borderColor="$primary600"
            />
            <Box
              position="absolute"
              top={-3}
              right={-3}
              width={30}
              height={30}
              borderTopWidth={3}
              borderRightWidth={3}
              borderColor="$primary600"
            />
            <Box
              position="absolute"
              bottom={-3}
              left={-3}
              width={30}
              height={30}
              borderBottomWidth={3}
              borderLeftWidth={3}
              borderColor="$primary600"
            />
            <Box
              position="absolute"
              bottom={-3}
              right={-3}
              width={30}
              height={30}
              borderBottomWidth={3}
              borderRightWidth={3}
              borderColor="$primary600"
            />
          </Box>

          {/* Instructions */}
          <Box position="absolute" top={80} left={0} right={0} px="$4">
            <Box
              bg="$black"
              opacity={0.7}
              borderRadius="$lg"
              p="$4"
              alignItems="center"
            >
              <MaterialIcons name="qr-code-scanner" size={32} color="#fff" />
              <Text
                color="$white"
                fontWeight="$bold"
                size="md"
                mt="$2"
                textAlign="center"
              >
                Positionnez le code QR dans le cadre
              </Text>
              <Text color="$white" size="sm" mt="$1" opacity={0.8} textAlign="center">
                Le scan se fera automatiquement
              </Text>
            </Box>
          </Box>

          {/* Boutons en bas */}
          <HStack
            position="absolute"
            bottom={40}
            left={0}
            right={0}
            px="$4"
            space="$3"
            justifyContent="center"
          >
            <Button
              variant="outline"
              borderColor="$white"
              bg="$white"
              opacity={0.9}
              onPress={() => {
                setScanned(false);
              }}
            >
              <MaterialIcons name="refresh" size={20} color="#000" />
              <ButtonText color="$black" ml="$2">
                Nouveau scan
              </ButtonText>
            </Button>
            <Button
              variant="outline"
              borderColor="$white"
              bg="$white"
              opacity={0.9}
              onPress={onClose}
            >
              <MaterialIcons name="close" size={20} color="#000" />
              <ButtonText color="$black" ml="$2">
                Fermer
              </ButtonText>
            </Button>
          </HStack>
        </Box>
      </CameraView>
    </Box>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
});

