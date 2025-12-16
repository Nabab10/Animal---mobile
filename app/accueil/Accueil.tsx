import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  HStack,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import Bovin from '../bovin/bovin';
import Paramètres from '../parametre/parametre';
import Profil from '../profile/profil';
import Home from './home';

type TabType = 'home' | 'bovin' | 'profil' | 'ajoutbovin';

export default function Accueil() {
  const [activeTab, setActiveTab] = useState<TabType>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'bovin':
        return <Bovin />;
      case 'profil':
        return <Profil />;
      case 'ajoutbovin':
        return <Paramètres />;
      default:
        return null;
    }
  };

  const TabItem = ({
    label,
    icon,
    value,
  }: {
    label: string;
    icon: keyof typeof MaterialIcons.glyphMap;
    value: TabType;
  }) => {
    const isActive = activeTab === value;

    return (
      <Pressable flex={1} onPress={() => setActiveTab(value)}>
        <VStack alignItems="center" space="xs">
          <MaterialIcons
            name={icon}
            size={isActive ? 36 : 30}
            color={isActive ? '#fff' : '#fff'}
          />
          <Text
            size="xs"
            fontWeight={isActive ? '$bold' : '$medium'}
            color={isActive ? '#fff' : '#fff'}
          >
            {label}
          </Text>
        </VStack>
      </Pressable>
    );
  };

  return (
    <Box flex={1} bg="$background0">
      {/* Pages */}
      <Box flex={1}>{renderContent()}</Box>

      {/* Barre de navigation basse */}
      <Box
        bg="$primary600"
        px="$2"
        py="$3" 
       
        
        
        shadowOpacity={0.05}
        shadowRadius={10}
        elevation={2}
      >
        <HStack justifyContent="space-between">
          <TabItem label="Home" icon="home" value="home" />
          <TabItem label="Bovins" icon="pets" value="bovin" />
          <TabItem label="AjoutBovin" icon="person" value="ajoutbovin" />
          <TabItem label="Profil" icon="person" value="profil" />
        </HStack>
      </Box>
    </Box>
  );
}
