import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Image, StyleSheet, StatusBar } from 'react-native';
import colors from '../theme/colors';

export default function LoginHeader() {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />

      <View style={styles.container}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.white,
  },
  container: {
    height: 65,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  logo: {
    width: 120,
    height: 45,
  },
});
