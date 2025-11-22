import { StyleSheet, Text, View } from 'react-native';
import type { Client } from '../../types/clients';

export interface PropsClientDetails {
  client: Client;
}

export function ClientDetails(props: PropsClientDetails) {
  const adressePrincipale = props.client.adresses[0];

  return (
    <View style={styles.conteneur}>
      <Text style={styles.titreSection}>Fiche client</Text>

      <View style={styles.bloc}>
        <Text style={styles.libelle}>Raison sociale</Text>
        <Text style={styles.valeur}>{props.client.raisonSociale}</Text>
      </View>

      <View style={styles.bloc}>
        <Text style={styles.libelle}>Contact principal</Text>
        <Text style={styles.valeur}>{props.client.contactPrincipal}</Text>
      </View>

      <View style={styles.blocLigne}>
        <View style={styles.colonneMoitie}>
          <Text style={styles.libelle}>Email</Text>
          <Text style={styles.valeur}>{props.client.email}</Text>
        </View>
        <View style={styles.colonneMoitie}>
          <Text style={styles.libelle}>Téléphone</Text>
          <Text style={styles.valeur}>{props.client.telephone}</Text>
        </View>
      </View>

      {adressePrincipale ? (
        <View style={styles.bloc}>
          <Text style={styles.libelle}>Adresse principale</Text>
          <Text style={styles.valeur}>{adressePrincipale.ligne1}</Text>
          {adressePrincipale.ligne2 ? <Text style={styles.valeur}>{adressePrincipale.ligne2}</Text> : null}
          <Text style={styles.valeur}>
            {adressePrincipale.codePostal} {adressePrincipale.ville}
          </Text>
          <Text style={styles.valeur}>{adressePrincipale.pays}</Text>
        </View>
      ) : null}

      <View style={styles.bloc}>
        <Text style={styles.libelle}>SIRET</Text>
        <Text style={styles.valeur}>{props.client.siret}</Text>
      </View>

      {props.client.notes ? (
        <View style={styles.bloc}>
          <Text style={styles.libelle}>Notes</Text>
          <Text style={styles.valeur}>{props.client.notes}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    backgroundColor: '#ffffff',
  },
  titreSection: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  bloc: {
    marginBottom: 12,
  },
  blocLigne: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  colonneMoitie: {
    flex: 1,
    marginRight: 8,
  },
  libelle: {
    fontSize: 13,
    color: '#6b7280',
  },
  valeur: {
    fontSize: 15,
    color: '#111827',
  },
});
