import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function ContatoScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle">Contato</ThemedText>
      <ThemedText>Site: portal.ifrn.edu.br</ThemedText>
      <ThemedText>Telefone: (84) 4005-9800</ThemedText>
      <ThemedText>E-mail: gabinete@ifrn.edu.br</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.two,
  },
});
