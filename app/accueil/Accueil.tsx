import { MaterialIcons } from '@expo/vector-icons';
import {
  Box,
  HStack,
  Pressable,
  Text,
  VStack,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import { Ferme } from '@/types';
import AjoutBovin from '../bovin/AjoutBovin';
import Profil from '../profile/profil';
import AjoutFerme from './components/AjoutFerme';
import BovinDetail from './components/BovinDetail';
import FermeDetail, { Bovin as BovinType } from './components/FermeDetail';
import ModifierFerme from './components/ModifierFerme';
import Home from './home';

type TabType = 'home' | 'profil';
type ViewType = 'home' | 'fermeDetail' | 'ajoutBovin' | 'bovinDetail' | 'ajoutFerme' | 'modifierFerme';

export default function Accueil() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedFerme, setSelectedFerme] = useState<Ferme | null>(null);
  const [selectedBovin, setSelectedBovin] = useState<BovinType | null>(null);

  const handleSelectFerme = (ferme: Ferme) => {
    setSelectedFerme(ferme);
    setCurrentView('fermeDetail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedFerme(null);
  };

  const handleAddBovin = (ferme: Ferme) => {
    setSelectedFerme(ferme);
    setCurrentView('ajoutBovin');
  };

  const handleBovinAdded = () => {
    // Retourner aux détails de la ferme après ajout
    if (selectedFerme) {
      setCurrentView('fermeDetail');
    }
  };

  const handleSelectBovin = (bovin: BovinType) => {
    setSelectedBovin(bovin);
    setCurrentView('bovinDetail');
  };

  const handleBackFromBovinDetail = () => {
    setCurrentView('fermeDetail');
    setSelectedBovin(null);
  };

  const handleAddFerme = () => {
    setCurrentView('ajoutFerme');
  };

  const handleFermeAdded = () => {
    // Retourner à la liste des fermes après ajout
    setCurrentView('home');
  };

  const handleModifyFerme = (ferme: Ferme) => {
    setSelectedFerme(ferme);
    setCurrentView('modifierFerme');
  };

  const handleFermeModified = () => {
    // Retourner à la liste des fermes après modification
    setCurrentView('home');
    setSelectedFerme(null);
  };

  const renderContent = () => {
    // Si on est sur la vue "home" du tab, afficher les différentes sous-vues
    if (activeTab === 'home') {
      switch (currentView) {
        case 'home':
          return (
            <Home
              onSelectFerme={handleSelectFerme}
              onAddFerme={handleAddFerme}
              onModifyFerme={handleModifyFerme}
            />
          );
        case 'ajoutFerme':
          return (
            <AjoutFerme onBack={() => setCurrentView('home')} onSuccess={handleFermeAdded} />
          );
        case 'modifierFerme':
          return selectedFerme ? (
            <ModifierFerme
              ferme={selectedFerme}
              onBack={() => setCurrentView('home')}
              onSuccess={handleFermeModified}
            />
          ) : (
            <Home onSelectFerme={handleSelectFerme} onAddFerme={handleAddFerme} />
          );
        case 'fermeDetail':
          return selectedFerme ? (
            <FermeDetail
              ferme={selectedFerme}
              onBack={handleBackToHome}
              onAddBovin={handleAddBovin}
              onSelectBovin={handleSelectBovin}
            />
          ) : (
            <Home onSelectFerme={handleSelectFerme} />
          );
        case 'ajoutBovin':
          return selectedFerme ? (
            <AjoutBovin
              ferme={selectedFerme}
              onBack={() => setCurrentView('fermeDetail')}
              onSuccess={handleBovinAdded}
            />
          ) : (
            <Home onSelectFerme={handleSelectFerme} />
          );
        case 'bovinDetail':
          return selectedBovin ? (
            <BovinDetail
              bovin={selectedBovin}
              onBack={handleBackFromBovinDetail}
            />
          ) : (
            <Home onSelectFerme={handleSelectFerme} />
          );
        default:
          return <Home onSelectFerme={handleSelectFerme} />;
      }
    }

    // Pour les autres tabs, comportement normal
    return activeTab === 'profil' ? <Profil /> : null;
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    // Réinitialiser la vue quand on change de tab
    if (tab === 'home') {
      setCurrentView('home');
      setSelectedFerme(null);
      setSelectedBovin(null);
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
      <Pressable flex={1} onPress={() => handleTabChange(value)}>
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
          <TabItem label="Profil" icon="person" value="profil" />
        </HStack>
      </Box>
    </Box>
  );
}
