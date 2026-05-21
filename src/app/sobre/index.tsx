import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function SobreScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Sobre o IFRN</ThemedText>
      <ThemedText style={styles.texto}>
        O Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte
        oferece cursos técnicos e superiores gratuitos em diversos campi do estado.
      </ThemedText>

      <Link href="/sobre/contato" asChild>
        <Pressable style={({ pressed }) => pressed && styles.pressed}>
          <ThemedView type="backgroundElement" style={styles.botao}>
            <ThemedText type="linkPrimary">Ver contato</ThemedText>
          </ThemedView>
        </Pressable>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  texto: {
    marginTop: Spacing.two,
  },
  botao: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  pressed: {
    opacity: 0.6,
  },
});
