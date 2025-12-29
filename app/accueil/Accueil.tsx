import {
  Box,
} from '@gluestack-ui/themed';
import { useState } from 'react';

import { Ferme } from '@/types';
import AjoutBovin from '../bovin/AjoutBovin';
import AjoutFerme from './components/AjoutFerme';
import BovinDetail from './components/BovinDetail';
import FermeDetail, { Bovin as BovinType } from './components/FermeDetail';
import ModifierFerme from './components/ModifierFerme';
import Home from './home';

type ViewType = 'home' | 'fermeDetail' | 'ajoutBovin' | 'bovinDetail' | 'ajoutFerme' | 'modifierFerme';

export default function Accueil() {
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
  };

  return (
    <Box flex={1} bg="$background0">
      {/* Pages - Le menu en bas est géré par Expo Router tabs */}
      <Box flex={1}>{renderContent()}</Box>
    </Box>
  );
}
