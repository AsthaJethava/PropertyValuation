import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import colors from '../theme/colors';

export default function PropertyCategory({ navigation, route }) {
  const basicData = (route && route.params && route.params.basicData) || null;
  const locationData =
    (route && route.params && route.params.locationData) || null;

  const [category, setCategory] = useState('Residential');
  const [subtypes, setSubtypes] = useState({
    Metro: false,
    Bus: false,
    Train: false,
    Personal: false,
  });

  const [access, setAccess] = useState({
    distanceRailway: '',
    fireStand: '',
    smallApproach: false,
    landlocked: false,
    saleable: false,
    boundariesMatch: false,
  });

  const toggleSubtype = k => setSubtypes(s => ({ ...s, [k]: !s[k] }));

  const toggleAccess = k => setAccess(a => ({ ...a, [k]: !a[k] }));

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>
          Property Category {'\n'}& Accessibility
        </Text>

        {/* Category Segment */}
        <View style={styles.segment}>
          {['Plot', 'Residential', 'Industrial'].map(c => (
            <TouchableOpacity
              key={c}
              style={[
                styles.segmentBtn,
                category === c && styles.segmentBtnActive,
              ]}
              onPress={() => setCategory(c)}
            >
              <Text
                style={[
                  styles.segmentText,
                  category === c && styles.segmentTextActive,
                ]}
              >
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Subtype tags */}
        <Text style={styles.sectionTitle}>Property Type Selector</Text>
        <View style={styles.tagsRow}>
          {Object.keys(subtypes).map(s => (
            <TouchableOpacity
              key={s}
              style={[styles.tag, subtypes[s] && styles.tagActive]}
              onPress={() => toggleSubtype(s)}
            >
              <Text
                style={[styles.tagText, subtypes[s] && styles.tagTextActive]}
              >
                {s}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Accessibility */}
        <Text style={styles.sectionTitle}>Accessibility</Text>
        <TextInput
          style={styles.input}
          placeholder="Distance to Railway Station"
          placeholderTextColor="#777"
          value={access.distanceRailway}
          onChangeText={t => setAccess({ ...access, distanceRailway: t })}
        />
        <TextInput
          style={styles.input}
          placeholder="Fire extinguisher / Bus/Taxi Stand"
          placeholderTextColor="#777"
          value={access.fireStand}
          onChangeText={t => setAccess({ ...access, fireStand: t })}
        />

        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.smallToggle,
              access.smallApproach && styles.smallToggleActive,
            ]}
            onPress={() => toggleAccess('smallApproach')}
          >
            <Text
              style={[
                styles.smallToggleText,
                access.smallApproach && styles.smallToggleTextActive,
              ]}
            >
              Small approach road?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.smallToggle,
              access.saleable && styles.smallToggleActive,
            ]}
            onPress={() => toggleAccess('saleable')}
          >
            <Text
              style={[
                styles.smallToggleText,
                access.saleable && styles.smallToggleTextActive,
              ]}
            >
              Saleable?
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity
            style={[
              styles.smallToggle,
              access.landlocked && styles.smallToggleActive,
            ]}
            onPress={() => toggleAccess('landlocked')}
          >
            <Text
              style={[
                styles.smallToggleText,
                access.landlocked && styles.smallToggleTextActive,
              ]}
            >
              Landlocked?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.smallToggle,
              access.boundariesMatch && styles.smallToggleActive,
            ]}
            onPress={() => toggleAccess('boundariesMatch')}
          >
            <Text
              style={[
                styles.smallToggleText,
                access.boundariesMatch && styles.smallToggleTextActive,
              ]}
            >
              Boundaries match documents?
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('OwnershipUsage', { category })}
        >
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: {
    fontSize: 22,
    color: colors.darkBlue,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  segment: { flexDirection: 'row', marginVertical: 8, marginBottom: 12 },
  segmentBtn: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 10,
    backgroundColor: '#EEF3FB',
    borderRadius: 8,
    alignItems: 'center',
  },
  segmentBtnActive: { backgroundColor: colors.darkBlue },
  segmentText: { fontWeight: '700', color: '#333' },
  segmentTextActive: { color: '#fff' },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.darkBlue,
    marginTop: 8,
    marginBottom: 8,
  },

  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 },
  tag: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#F3F6FB',
    marginRight: 8,
    marginBottom: 8,
  },
  tagActive: { backgroundColor: colors.darkBlue },
  tagText: { color: '#333', fontWeight: '600' },
  tagTextActive: { color: '#fff' },

  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: colors.white,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  smallToggle: {
    flex: 1,
    padding: 10,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
  },
  smallToggleActive: { backgroundColor: colors.darkBlue },
  smallToggleText: { fontWeight: '600', color: '#222' },
  smallToggleTextActive: { color: '#fff' },

  nextBtn: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 8,
  },
  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
