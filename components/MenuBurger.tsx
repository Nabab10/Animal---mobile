import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  HStack,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

interface MenuItem {
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
  disabled?: boolean;
}

interface MenuBurgerProps {
  size?: number;
}

export default function MenuBurger({ size = 24 }: MenuBurgerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const mainMenuItems: MenuItem[] = [
    {
      label: 'Identification & Enregistrement animale',
      icon: 'pets',
      onPress: () => {
        setIsOpen(false);
        router.replace('/(tabs)');
      },
    },
    {
      label: 'Suivi sanitaire',
      icon: 'medical-services',
      onPress: () => {
        setIsOpen(false);
        // TODO: Implémenter la navigation
      },
      disabled: true,
    },
    {
      label: 'Performances zootechniques',
      icon: 'assessment',
      onPress: () => {
        setIsOpen(false);
        // TODO: Implémenter la navigation
      },
      disabled: true,
    },
    {
      label: 'Mon profil',
      icon: 'person',
      onPress: () => {
        setIsOpen(false);
        router.push('/(tabs)/profile');
      },
    },
  ];

  return (
    <>
      <Pressable onPress={() => setIsOpen(true)}>
        <MaterialIcons name="menu" size={size} color="#3b82f6" />
      </Pressable>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="full">
        <ModalBackdrop />
        <ModalContent style={styles.modalContent}>
          <ModalBody style={styles.modalBody}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
              {/* Header */}
              <Box style={styles.header}>
                <Pressable onPress={() => setIsOpen(false)} style={styles.backButton}>
                  <MaterialIcons name="arrow-back" size={24} color="#000" />
                </Pressable>
                <Text fontSize="$3xl" fontWeight="$bold" color="$text900">
                  Menu
                </Text>
              </Box>

              {/* Main Menu Items */}
              <VStack space="md" style={styles.mainMenu}>
                {mainMenuItems.map((item, index) => {
                  const isAfterEnvironnementales = index > 0 && mainMenuItems[index - 1]?.label === 'Données environnementales';
                  
                  return (
                    <Box key={index}>
                      {isAfterEnvironnementales && <Box style={styles.separator} />}
                      <Pressable
                        onPress={item.onPress}
                        disabled={item.disabled}
                        style={[
                          styles.menuItem,
                          item.disabled && styles.menuItemDisabled,
                        ]}
                      >
                        <HStack alignItems="center" space="md">
                          <MaterialIcons
                            name={item.icon}
                            size={24}
                            color={item.disabled ? '#9ca3af' : '#000'}
                          />
                          <Text
                            fontSize="$md"
                            color={item.disabled ? '$text400' : '$text900'}
                            fontWeight="$normal"
                          >
                            {item.label}
                          </Text>
                        </HStack>
                      </Pressable>
                    </Box>
                  );
                })}
              </VStack>

            </ScrollView>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalContent: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 16,
    flex: 1,
  },
  modalBody: {
    padding: 0,
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
  },
  backButton: {
    marginBottom: 16,
  },
  mainMenu: {
    marginBottom: 40,
  },
  menuItem: {
    paddingVertical: 16,
  },
  menuItemDisabled: {
    opacity: 0.5,
  },
  separator: {
    height: 20,
  },
});
