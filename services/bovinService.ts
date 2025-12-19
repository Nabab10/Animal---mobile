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


export const bovinService = {
  async listByFerme(fermeId: string): Promise<Bovin[]> {
    const token = await storage.getAuthToken();
    const response = await request<BovinApiResponse>(`fermes/${fermeId}/bovins`, {
      method: 'GET',
      token: token ?? undefined,
    });

    return (response.data || []);
  },
};

export default bovinService;

