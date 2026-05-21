import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { cursos } from '@/constants/cursos';
import { Spacing } from '@/constants/theme';

export default function CursoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const curso = cursos.find((item) => item.id === id);

  if (!curso) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: 'Não encontrado' }} />
        <ThemedText type="subtitle">Curso não encontrado</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen options={{ title: curso.nome }} />
      <ThemedText type="title">{curso.nome}</ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {curso.nivel}
      </ThemedText>
      <ThemedText style={styles.descricao}>{curso.descricao}</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.four,
    gap: Spacing.two,
  },
  descricao: {
    marginTop: Spacing.three,
  },
});
