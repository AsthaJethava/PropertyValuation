import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import colors from '../theme/colors';

export default function PropertyLocation({ navigation, route }) {
  // prevent crashes
  const basicData = route?.params?.basicData || {};

  const [category, setCategory] = useState('Semi Urban');

  const [fields, setFields] = useState({
    plotNo: '',
    colony: '',
    village: '',
    district: '',
    state: '',
    distance: '',
    latitude: '',
  });

  const update = (k, v) => setFields({ ...fields, [k]: v });

  const categories = ['Rural', 'Semi Urban', 'Urban'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Property Location</Text>

        <View style={styles.tabContainer}>
          {categories.map(c => (
            <TouchableOpacity
              key={c}
              style={[styles.tab, category === c && styles.tabActive]}
              onPress={() => setCategory(c)}
            >
              <Text
                style={[styles.tabText, category === c && styles.tabTextActive]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Plot No"
          placeholderTextColor="#777"
          onChangeText={t => update('plotNo', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Colony / Sector"
          placeholderTextColor="#777"
          onChangeText={t => update('colony', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Village / Town City"
          placeholderTextColor="#777"
          onChangeText={t => update('village', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="District"
          placeholderTextColor="#777"
          onChangeText={t => update('district', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="State"
          placeholderTextColor="#777"
          onChangeText={t => update('state', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Distance from Area Office"
          placeholderTextColor="#777"
          onChangeText={t => update('distance', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Latitude (Auto + Manual Edit)"
          placeholderTextColor="#777"
          onChangeText={t => update('latitude', t)}
        />

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() =>
            navigation.navigate('PropertyCategory', {
              basicData,
              locationData: fields,
            })
          }
        >
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.darkBlue,
    textAlign: 'center',
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#EEF3FB',
    padding: 6,
    borderRadius: 10,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: colors.darkBlue,
  },
  tabText: {
    color: '#333',
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 12,
    marginBottom: 14,
    backgroundColor: '#fff',
    color: colors.textPrimary,
  },
  nextBtn: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
