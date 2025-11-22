import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Client } from '../../types/clients';

export interface PropsClientList {
  clients: Client[];
  onSelectClient?: (client: Client) => void;
}

export function ClientList(props: PropsClientList) {
  function cleClient(client: Client) {
    return client.id;
  }

  function onAppuyerClient(client: Client) {
    if (!props.onSelectClient) {
      return;
    }

    props.onSelectClient(client);
  }

  function renderClient({ item }: { item: Client }) {
    return (
      <Pressable onPress={function onPress() {
        onAppuyerClient(item);
      }}>
        <View style={styles.carteClient}>
          <Text style={styles.raisonSociale}>{item.raisonSociale}</Text>
          <Text style={styles.texteSecondaire}>{item.contactPrincipal}</Text>
          <Text style={styles.texteSecondaire}>{item.email}</Text>
          <Text style={styles.texteSecondaire}>{item.telephone}</Text>
        </View>
      </Pressable>
    );
  }

  return (
    <FlatList
      data={props.clients}
      keyExtractor={cleClient}
      contentContainerStyle={styles.listeClients}
      renderItem={renderClient}
    />
  );
}

const styles = StyleSheet.create({
  listeClients: {
    padding: 16,
  },
  carteClient: {
    marginBottom: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  raisonSociale: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  texteSecondaire: {
    fontSize: 14,
    color: '#4b5563',
  },
});
