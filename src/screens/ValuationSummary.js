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

export default function ValuationSummary({ navigation, route }) {
  const [fields, setFields] = useState({
    landValue: '',
    buildingValue: '',
    amenitiesValue: '',
    totalAuto: '0.00',
    guidelineValue: '',
    marketValue: '',
    distressedValue: '',
    insuranceValue: '',
    remarks: '',
  });

  const update = (k, v) => setFields({ ...fields, [k]: v });

  const InputBox = ({ placeholder, keyName }) => (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      placeholderTextColor="#777"
      value={fields[keyName]}
      onChangeText={t => update(keyName, t)}
    />
  );

  return (
    <View style={styles.wrapper}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Valuation Summary</Text>

        <InputBox placeholder="Land Value" keyName="landValue" />
        <InputBox placeholder="Building Value" keyName="buildingValue" />
        <InputBox placeholder="Amenities Value" keyName="amenitiesValue" />

        {/* Auto Value - Read Only */}
        <View style={[styles.input, styles.readOnly]}>
          <Text style={styles.readOnlyText}>Total Auto-Calculated</Text>
          <Text style={styles.readOnlyValue}>₹ {fields.totalAuto}</Text>
        </View>

        <InputBox
          placeholder="Government Guideline Value"
          keyName="guidelineValue"
        />
        <InputBox placeholder="Market Value" keyName="marketValue" />
        <InputBox
          placeholder="Distressed / Forced Sale Value"
          keyName="distressedValue"
        />
        <InputBox placeholder="Insurance Value" keyName="insuranceValue" />

        {/* Remarks */}
        <TextInput
          style={styles.textArea}
          placeholder="Remarks"
          placeholderTextColor="#777"
          multiline
          numberOfLines={4}
          value={fields.remarks}
          onChangeText={t => update('remarks', t)}
        />

        {/* Next Button */}
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('Attachments')}
        >
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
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
  },
  title: {
    fontSize: 24,
    color: colors.darkBlue,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    height: 48,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginBottom: 14,
    justifyContent: 'center',
    color: colors.textPrimary,
  },

  readOnly: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.lightGray,
  },
  readOnlyText: {
    color: '#444',
    fontSize: 14,
    fontWeight: '600',
  },
  readOnlyValue: {
    color: colors.darkBlue,
    fontSize: 14,
    fontWeight: '700',
  },

  textArea: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#fff',
    marginBottom: 14,
    textAlignVertical: 'top',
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
