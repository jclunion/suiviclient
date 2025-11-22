export interface Adresse {
  ligne1: string;
  ligne2?: string;
  codePostal: string;
  ville: string;
  pays: string;
}

export interface Client {
  id: string;
  raisonSociale: string;
  contactPrincipal: string;
  email: string;
  telephone: string;
  adresses: Adresse[];
  siret: string;
  notes?: string;
}

export interface Contrat {
  id: string;
  clientId: string;
  typeContrat: 'maintenance' | 'heures' | 'abonnement';
  dateDebut: string;
  dateFin?: string;
  heuresIncluses?: number;
  heuresConsommees?: number;
  actif: boolean;
}

export interface Projet {
  id: string;
  clientId: string;
  nom: string;
  description?: string;
  statut: 'brouillon' | 'en_cours' | 'termine' | 'archive';
  dateDebut: string;
  dateFinPrevue?: string;
  dateFinReelle?: string;
}

export interface Ticket {
  id: string;
  clientId: string;
  titre: string;
  description: string;
  priorite: 'basse' | 'normale' | 'haute' | 'critique';
  statut: 'ouvert' | 'en_cours' | 'en_attente' | 'resolu' | 'ferme';
  dateOuverture: string;
  dateCloture?: string;
}

export interface Intervention {
  id: string;
  clientId: string;
  technicienId: string;
  projetId?: string;
  ticketId?: string;
  date: string;
  dureeHeures: number;
  description: string;
  compteRendu?: string;
  statut: 'planifiee' | 'en_cours' | 'terminee' | 'annulee';
}

export interface Document {
  id: string;
  clientId?: string;
  projetId?: string;
  contratId?: string;
  nomFichier: string;
  url: string;
  type: 'pdf' | 'contrat' | 'devis' | 'autre';
  dateUpload: string;
}
