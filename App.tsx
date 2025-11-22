import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import type { Client } from './types/clients';
import { ClientList } from './components/clients/client-list';
import { ClientDetails } from './components/clients/client-details';

const clientsMock: Client[] = [
  {
    id: '1',
    raisonSociale: 'ACME Informatique',
    contactPrincipal: 'Jean Dupont',
    email: 'contact@acme-informatique.fr',
    telephone: '+33 1 23 45 67 89',
    adresses: [
      {
        ligne1: '10 rue de la République',
        codePostal: '75001',
        ville: 'Paris',
        pays: 'France',
      },
    ],
    siret: '12345678900011',
    notes: "Client sous contrat de maintenance, parc serveurs et postes utilisateurs.",
  },
  {
    id: '2',
    raisonSociale: 'Beta Solutions',
    contactPrincipal: 'Marie Martin',
    email: 'it@betasolutions.fr',
    telephone: '+33 4 56 78 90 12',
    adresses: [
      {
        ligne1: '25 avenue des Technologies',
        codePostal: '69003',
        ville: 'Lyon',
        pays: 'France',
      },
    ],
    siret: '98765432100022',
    notes: 'Client avec projets de migration cloud en cours.',
  },
];

type VuePrincipale = 'dashboard' | 'clients';

export default function App() {
  const [vueActive, setVueActive] = useState<VuePrincipale>('dashboard');
  const [clientSelectionne, setClientSelectionne] = useState<Client | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titre}>Suivi clients</Text>
        <Text style={styles.sousTitre}>Application interne de suivi client informatique</Text>
      </View>

      <View style={styles.ongletsContainer}>
        <Pressable
          style={vueActive === 'dashboard' ? styles.ongletActif : styles.ongletInactif}
          onPress={function onBasculerDashboard() {
            setVueActive('dashboard');
          }}
        >
          <Text style={vueActive === 'dashboard' ? styles.texteOngletActif : styles.texteOngletInactif}>
            Tableau de bord
          </Text>
        </Pressable>
        <Pressable
          style={vueActive === 'clients' ? styles.ongletActif : styles.ongletInactif}
          onPress={function onBasculerClients() {
            setVueActive('clients');
          }}
        >
          <Text style={vueActive === 'clients' ? styles.texteOngletActif : styles.texteOngletInactif}>
            Clients
          </Text>
        </Pressable>
      </View>

      {vueActive === 'dashboard' ? (
        <View style={styles.contenuDashboard}>
          <Text style={styles.titreSection}>Vue d'ensemble</Text>
          <View style={styles.ligneStatistiques}>
            <View style={styles.carteStatistique}>
              <Text style={styles.valeurStatistique}>{clientsMock.length}</Text>
              <Text style={styles.libelleStatistique}>clients suivis</Text>
            </View>
            <View style={styles.carteStatistique}>
              <Text style={styles.valeurStatistique}>0</Text>
              <Text style={styles.libelleStatistique}>tickets ouverts</Text>
            </View>
          </View>
          <Text style={styles.texteSecondaire}>
            Cette vue servira plus tard à afficher les interventions du jour, les tickets en attente et les
            relances commerciales.
          </Text>
        </View>
      ) : (
        <View style={styles.contenuClients}>
          <ClientList
            clients={clientsMock}
            onSelectClient={function onSelectClient(client) {
              setClientSelectionne(client);
            }}
          />

          {clientSelectionne ? (
            <ClientDetails client={clientSelectionne} />
          ) : (
            <View style={styles.placeholderDetails}>
              <Text style={styles.texteSecondaire}>
                Sélectionnez un client dans la liste pour afficher sa fiche détaillée.
              </Text>
            </View>
          )}
        </View>
      )}

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 8,
    backgroundColor: '#111827',
  },
  titre: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f9fafb',
  },
  sousTitre: {
    marginTop: 4,
    fontSize: 14,
    color: '#9ca3af',
  },
  ongletsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#111827',
  },
  ongletActif: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f9fafb',
    marginRight: 8,
  },
  ongletInactif: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#4b5563',
    marginRight: 8,
  },
  texteOngletActif: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  texteOngletInactif: {
    fontSize: 14,
    fontWeight: '500',
    color: '#e5e7eb',
  },
  contenuDashboard: {
    flex: 1,
    padding: 16,
  },
  contenuClients: {
    flex: 1,
  },
  titreSection: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  ligneStatistiques: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  carteStatistique: {
    flex: 1,
    marginRight: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  valeurStatistique: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  libelleStatistique: {
    marginTop: 4,
    fontSize: 13,
    color: '#4b5563',
  },
  texteSecondaire: {
    fontSize: 14,
    color: '#4b5563',
  },
  placeholderDetails: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
