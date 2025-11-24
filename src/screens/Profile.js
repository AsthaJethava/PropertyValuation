import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Header from '../components/Header';
import { AuthContext } from '../context/AuthContext';
import colors from '../theme/colors';

export default function Profile({ navigation }) {
  const { user, setUser } = useContext(AuthContext);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Header />
      <View style={{ padding: 20 }}>
        <Text style={[styles.title, { color: colors.darkBlue }]}>Profile</Text>
        <Text style={{ color: colors.textPrimary, marginTop: 10 }}>
          Logged in as
        </Text>
        <Text style={[styles.email, { color: colors.darkBlue }]}>
          {user?.email ?? 'Unknown'}
        </Text>

        <TouchableOpacity
          style={[styles.logoutBtn, { backgroundColor: colors.darkBlue }]}
          onPress={() => {
            setUser(null);
            navigation.replace('Login');
          }}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 22, fontWeight: '700', marginBottom: 10 },
  email: { fontSize: 18, fontWeight: '600', marginTop: 6 },
  logoutBtn: { marginTop: 40, paddingVertical: 12, borderRadius: 10 },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
});
