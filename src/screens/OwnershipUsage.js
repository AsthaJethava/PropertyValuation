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

export default function OwnershipUsage({ navigation, route }) {
  const prev = (route && route.params) || {};
  // example: prev.category or prev.locationData

  const [fields, setFields] = useState({
    ownershipType: '',
    approvedUsage: '',
    restrictiveCovenants: '',
    localityClass: '', // "Prime" or "Average"
    infraQuality: '', // Excellent/Good/Poor
    devStage: '', // Self/Rented/Vacant
    tenantName: '',
    tenancyYears: '',
  });

  const update = (k, v) => setFields({ ...fields, [k]: v });

  const localityOptions = ['Prime', 'Average'];
  const infraOptions = ['Excellent', 'Good', 'Poor'];
  const stageOptions = ['Self', 'Rented', 'Vacant'];

  return (
    <View style={{ flex: 1, backgroundColor: colors.white }}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Ownership & Usage</Text>

        <Text style={styles.label}>Ownership Type</Text>
        <TextInput
          style={styles.input}
          placeholder="Ownership Type"
          placeholderTextColor="#777"
          value={fields.ownershipType}
          onChangeText={t => update('ownershipType', t)}
        />

        <Text style={styles.label}>Approved Usage</Text>
        <TextInput
          style={styles.input}
          placeholder="Approved Usage"
          placeholderTextColor="#777"
          value={fields.approvedUsage}
          onChangeText={t => update('approvedUsage', t)}
        />

        <Text style={styles.label}>Restrictive Covenants</Text>
        <TextInput
          style={styles.input}
          placeholder="Restrictive Covenants"
          placeholderTextColor="#777"
          value={fields.restrictiveCovenants}
          onChangeText={t => update('restrictiveCovenants', t)}
        />

        <Text style={styles.sectionTitle}>Locality Class</Text>
        <View style={styles.row}>
          {localityOptions.map(opt => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.optionBtn,
                fields.localityClass === opt && styles.optionActive,
              ]}
              onPress={() => update('localityClass', opt)}
            >
              <Text
                style={[
                  styles.optionText,
                  fields.localityClass === opt && styles.optionTextActive,
                ]}
              >
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Infrastructure Quality</Text>
        <View style={styles.row}>
          {infraOptions.map(opt => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.optionBtn,
                fields.infraQuality === opt && styles.optionActive,
              ]}
              onPress={() => update('infraQuality', opt)}
            >
              <Text
                style={[
                  styles.optionText,
                  fields.infraQuality === opt && styles.optionTextActive,
                ]}
              >
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Development Stage</Text>
        <View style={styles.row}>
          {stageOptions.map(opt => (
            <TouchableOpacity
              key={opt}
              style={[
                styles.optionBtn,
                fields.devStage === opt && styles.optionActive,
              ]}
              onPress={() => update('devStage', opt)}
            >
              <Text
                style={[
                  styles.optionText,
                  fields.devStage === opt && styles.optionTextActive,
                ]}
              >
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Tenant Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Tenant Name"
          placeholderTextColor="#777"
          value={fields.tenantName}
          onChangeText={t => update('tenantName', t)}
        />

        <Text style={styles.label}>Tenancy Years</Text>
        <TextInput
          style={styles.input}
          placeholder="Tenancy Years"
          placeholderTextColor="#777"
          value={fields.tenancyYears}
          onChangeText={t => update('tenancyYears', t)}
        />

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() =>
            navigation.navigate('ConstructionDetails', { ownership: fields })
          }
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
    fontSize: 24,
    color: colors.darkBlue,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  label: {
    marginTop: 8,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 12,
    marginBottom: 12,
    backgroundColor: colors.white,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.darkBlue,
    marginTop: 12,
    marginBottom: 8,
  },
  row: { flexDirection: 'row', marginBottom: 12 },
  optionBtn: {
    flex: 1,
    paddingVertical: 10,
    marginRight: 8,
    borderRadius: 8,
    backgroundColor: colors.lightGray,
    alignItems: 'center',
  },
  optionActive: { backgroundColor: colors.darkBlue },
  optionText: { fontWeight: '600', color: colors.textPrimary },
  optionTextActive: { color: '#fff' },
  nextBtn: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 12,
  },
  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
