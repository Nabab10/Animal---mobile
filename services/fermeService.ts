import { Ferme } from '@/types';
import { request } from './api';
import { storage } from './storage';

type FermeApi = {
  id: number | string;
  nom: string | null;
  commune?: string | null;
  ville?: string | null;
  departement?: string | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
  proprietaire?: {
    id: number;
    nom?: string | null;
    prenom?: string | null;
    email?: string | null;
    telephone?: string | null;
  };
  nombre_bovins?: number;
};

type FermeIndexResponse = {
  success: boolean;
  data: FermeApi[];
  count?: number;
};

type FermeCreateRequest = {
  nom: string;
  commune: string;
  ville: string;
  departement: string;
  latitude?: string | number | null;
  longitude?: string | number | null;
};

type FermeCreateResponse = {
  success: boolean;
  message: string;
  data: FermeApi;
};

const formatLocalisation = (ferme: FermeApi) => {
  const parts = [ferme.commune, ferme.ville, ferme.departement].filter(
    (part) => part && `${part}`.trim().length > 0,
  );
  return parts.length > 0 ? parts.join(', ') : 'Localisation non renseignée';
};

const mapFerme = (ferme: FermeApi): Ferme => {
  const proprietaireNom = ferme.proprietaire
    ? `${ferme.proprietaire.prenom ?? ''} ${ferme.proprietaire.nom ?? ''}`.trim()
    : undefined;

  return {
    id: String(ferme.id),
    nom: ferme.nom || 'Ferme',
    localisation: formatLocalisation(ferme),
    nombreBovins: ferme.nombre_bovins ?? 0,
    nomUtilisateur: proprietaireNom,
    commune: ferme.commune,
    ville: ferme.ville,
    departement: ferme.departement,
    latitude: ferme.latitude,
    longitude: ferme.longitude,
  };
};

export const fermeService = {

  async list(): Promise<Ferme[]> {
    const token = await storage.getAuthToken();
    const response = await request<FermeIndexResponse>('fermes', {
      method: 'GET',
      token: token,
    });
    
    return (response.data || []).map(mapFerme);
  },

  async create(data: FermeCreateRequest): Promise<Ferme> {
    console.log('🟢 [fermeService.create] Début de la fonction');
    console.log('🟢 [fermeService.create] Données reçues:', JSON.stringify(data, null, 2));
    
    console.log('🟢 [fermeService.create] Récupération du token...');
    const token = await storage.getAuthToken();
    console.log('🟢 [fermeService.create] Token récupéré:', token ? 'Présent' : 'Absent');
    
    const requestBody = {
      nom: data.nom,
      commune: data.commune,
      ville: data.ville,
      departement: data.departement,
      latitude: data.latitude || null,
      longitude: data.longitude || null,
    };
    
    console.log('🟢 [fermeService.create] Corps de la requête:', JSON.stringify(requestBody, null, 2));
    console.log('🟢 [fermeService.create] Appel de request() vers fermes...');
    
    try {
      const response = await request<FermeCreateResponse>('fermes', {
        method: 'POST',
        body: requestBody,
        token: token ?? undefined,
      });

      console.log('🟢 [fermeService.create] Réponse reçue:', JSON.stringify(response, null, 2));
      console.log('🟢 [fermeService.create] Mapping de la réponse...');
      
      const mappedFerme = mapFerme(response.data);
      console.log('🟢 [fermeService.create] Ferme mappée:', JSON.stringify(mappedFerme, null, 2));
      
      return mappedFerme;
    } catch (error: any) {
      console.error('🔴 [fermeService.create] Erreur dans request():', error);
      console.error('🔴 [fermeService.create] Type d\'erreur:', typeof error);
      console.error('🔴 [fermeService.create] error.message:', error?.message);
      console.error('🔴 [fermeService.create] error.status:', error?.status);
      console.error('🔴 [fermeService.create] error.data:', error?.data);
      throw error;
    }
  },

  async update(id: string, data: FermeCreateRequest): Promise<Ferme> {
    console.log('🟡 [fermeService.update] Début de la fonction');
    console.log('🟡 [fermeService.update] ID:', id);
    console.log('🟡 [fermeService.update] Données reçues:', JSON.stringify(data, null, 2));
    
    const token = await storage.getAuthToken();
    console.log('🟡 [fermeService.update] Token récupéré:', token ? 'Présent' : 'Absent');
    
    const requestBody = {
      nom: data.nom,
      commune: data.commune,
      ville: data.ville,
      departement: data.departement,
      latitude: data.latitude || null,
      longitude: data.longitude || null,
    };
    
    console.log('🟡 [fermeService.update] Corps de la requête:', JSON.stringify(requestBody, null, 2));
    console.log('🟡 [fermeService.update] Appel de request() vers fermes/' + id + '...');
    
    try {
      type FermeUpdateResponse = {
        success: boolean;
        message: string;
        data: FermeApi;
      };
      
      const response = await request<FermeUpdateResponse>(`fermes/${id}`, {
        method: 'PUT',
        body: requestBody,
        token: token ?? undefined,
      });

      console.log('🟡 [fermeService.update] Réponse reçue:', JSON.stringify(response, null, 2));
      console.log('🟡 [fermeService.update] Mapping de la réponse...');
      
      const mappedFerme = mapFerme(response.data);
      console.log('🟡 [fermeService.update] Ferme mappée:', JSON.stringify(mappedFerme, null, 2));
      
      return mappedFerme;
    } catch (error: any) {
      console.error('🔴 [fermeService.update] Erreur dans request():', error);
      console.error('🔴 [fermeService.update] Type d\'erreur:', typeof error);
      console.error('🔴 [fermeService.update] error.message:', error?.message);
      console.error('🔴 [fermeService.update] error.status:', error?.status);
      console.error('🔴 [fermeService.update] error.data:', error?.data);
      throw error;
    }
  },
};

export default fermeService;

