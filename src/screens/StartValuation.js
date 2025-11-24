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

export default function StartValuation({ navigation }) {
  const [fields, setFields] = useState({
    losId: '',
    reportBy: '',
    area: '',
    owner: '',
    customer: '',
    coApplicant: '',
  });

  const update = (key, val) => setFields({ ...fields, [key]: val });

  return (
    <View style={styles.wrapper}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Start Valuation</Text>

        <Text style={styles.section}>Basic Details</Text>

        <TextInput
          style={styles.input}
          placeholder="LOS ID"
          placeholderTextColor="#777"
          onChangeText={t => update('losId', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Report Initiated By"
          placeholderTextColor="#777"
          onChangeText={t => update('reportBy', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Area"
          placeholderTextColor="#777"
          onChangeText={t => update('area', t)}
        />

        <Text style={styles.section}>Owner Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Owner Name"
          placeholderTextColor="#777"
          onChangeText={t => update('owner', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Customer Name"
          placeholderTextColor="#777"
          onChangeText={t => update('customer', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Co-Applicant"
          placeholderTextColor="#777"
          onChangeText={t => update('coApplicant', t)}
        />

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('PropertyLocation')}
        >
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.white,
  },
  container: {
    padding: 20,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    color: colors.darkBlue,
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 20,
  },
  section: {
    marginTop: 10,
    marginBottom: 10,
    fontSize: 16,
    color: colors.darkBlue,
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    color: colors.textPrimary,
    marginBottom: 14,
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
