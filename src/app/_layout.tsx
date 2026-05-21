import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'IFRN' }} />
        <Stack.Screen name="curso/[id]" options={{ title: 'Curso' }} />
        <Stack.Screen name="sobre/index" options={{ title: 'Sobre' }} />
        <Stack.Screen name="sobre/contato" options={{ title: 'Contato' }} />
      </Stack>
    </ThemeProvider>
  );
}
