import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { cursos } from '@/constants/cursos';
import { Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle">Cursos</ThemedText>
      <ThemedText themeColor="textSecondary" style={styles.subtitle}>
        Escolha um curso para ver os detalhes
      </ThemedText>

      <FlatList
        data={cursos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/curso/[id]', params: { id: item.id } }} asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView type="backgroundElement" style={styles.card}>
                <ThemedText type="default">{item.nome}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {item.nivel}
                </ThemedText>
              </ThemedView>
            </Pressable>
          </Link>
        )}
        ListFooterComponent={
          <Link href="/sobre" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView style={styles.sobreLink}>
                <ThemedText type="linkPrimary">Sobre o IFRN</ThemedText>
              </ThemedView>
            </Pressable>
          </Link>
        }
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  subtitle: {
    marginBottom: Spacing.three,
  },
  list: {
    gap: Spacing.three,
  },
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.half,
  },
  pressed: {
    opacity: 0.6,
  },
  sobreLink: {
    paddingVertical: Spacing.three,
    alignItems: 'center',
  },
});
