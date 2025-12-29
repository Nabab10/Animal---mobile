import { request } from './api';
import { storage } from './storage';

export interface Bovin {
  id: string;
  nom: string;
  numero_identification: string;
  age: number;
  race: string;
  statut: 'sain' | 'malade' | 'gestation';
  date_naissance?: string;
  sexe?: string;
  poids?: number;
  maladie?: string;
  date_derniere_vaccination?: string;
  date_prochaine_vaccination?: string;
  medicaments?: string;
  date_derniere_insemination?: string;
  date_accouchement_prevu?: string;
  nombre_veaux?: number;
  regime_alimentaire?: string;
  supplements?: string;
  production_laitiere?: number;
  duree_lactation?: number;
  date_acquisition?: string;
  origine?: string;
  notes?: string;
}

type BovinApiResponse = {
  success: boolean;
  data: Bovin[];
  count?: number;
};


type CreateBovinData = {
  numero_identification: string;
  nom?: string;
  race: string;
  sexe: 'male' | 'femelle' | 'Mâle' | 'Femelle';
  date_naissance: string;
  ferme_id: string | number;
  parent_id?: string | number;
};

type CreateBovinResponse = {
  success: boolean;
  message: string;
  data: {
    bovin: Bovin;
  };
};

export const bovinService = {
  async listByFerme(fermeId: string): Promise<Bovin[]> {
    const token = await storage.getAuthToken();
    const response = await request<BovinApiResponse>(`fermes/${fermeId}/bovins`, {
      method: 'GET',
      token: token ?? undefined,
    });

    return (response.data || []);
  },

  async create(data: CreateBovinData): Promise<Bovin> {
    const token = await storage.getAuthToken();
    const response = await request<CreateBovinResponse>('bovins', {
      method: 'POST',
      body: data,
      token: token ?? undefined,
    });

    return response.data.bovin;
  },
};

export default bovinService;

