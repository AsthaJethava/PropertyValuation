import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
} from 'react-native';
import Header from '../components/Header';
import colors from '../theme/colors';

export default function ConstructionDetails({ navigation, route }) {
  const [fields, setFields] = useState({
    structureType: '',
    floors: '',
    plotArea: '',
    approvedBUA: '',
    demarcation: '',

    // floor wise
    groundArea: '',
    groundUsage: '',
    firstArea: '',
    firstUsage: '',
    basementArea: '',
    basementUsage: '',

    constructionAsPlan: false,
    extraConstruction: false,
    quality: '', // Poor -> Excellent
  });

  const update = (k, v) => setFields({ ...fields, [k]: v });

  return (
    <View style={styles.wrapper}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Construction Details</Text>

        {/* Upper basic fields */}
        <TextInput
          style={styles.input}
          placeholder="Structure Type"
          placeholderTextColor="#777"
          onChangeText={t => update('structureType', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Floors"
          placeholderTextColor="#777"
          onChangeText={t => update('floors', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Plot / Flat Area"
          placeholderTextColor="#777"
          onChangeText={t => update('plotArea', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Approved BUA"
          placeholderTextColor="#777"
          onChangeText={t => update('approvedBUA', t)}
        />

        <TextInput
          style={styles.input}
          placeholder="Demarcation"
          placeholderTextColor="#777"
          onChangeText={t => update('demarcation', t)}
        />

        {/* Floor Wise */}
        <Text style={styles.sectionTitle}>Floor-wise Breakup</Text>

        <Text style={styles.subHeading}>Ground</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Area"
            placeholderTextColor="#777"
            onChangeText={t => update('groundArea', t)}
          />
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Usage"
            placeholderTextColor="#777"
            onChangeText={t => update('groundUsage', t)}
          />
        </View>

        <Text style={styles.subHeading}>First</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Area"
            placeholderTextColor="#777"
            onChangeText={t => update('firstArea', t)}
          />
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Usage"
            placeholderTextColor="#777"
            onChangeText={t => update('firstUsage', t)}
          />
        </View>

        <Text style={styles.subHeading}>Basement</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Area"
            placeholderTextColor="#777"
            onChangeText={t => update('basementArea', t)}
          />
          <TextInput
            style={[styles.input, styles.half]}
            placeholder="Usage"
            placeholderTextColor="#777"
            onChangeText={t => update('basementUsage', t)}
          />
        </View>

        {/* Toggles */}
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Construction as per plan?</Text>
          <Switch
            value={fields.constructionAsPlan}
            onValueChange={v => update('constructionAsPlan', v)}
          />
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Extra Construction?</Text>
          <Switch
            value={fields.extraConstruction}
            onValueChange={v => update('extraConstruction', v)}
          />
        </View>

        {/* Quality */}
        <Text style={styles.sectionTitle}>Quality (Poor → Excellent)</Text>

        <View style={styles.row}>
          {['Poor', 'Average', 'Good', 'Excellent'].map(q => (
            <TouchableOpacity
              key={q}
              style={[
                styles.qualityBox,
                fields.quality === q && styles.qualityActive,
              ]}
              onPress={() => update('quality', q)}
            >
              <Text
                style={[
                  styles.qualityText,
                  fields.quality === q && styles.qualityTextActive,
                ]}
              >
                {q}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next button */}
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() =>
            navigation.navigate('ValuationSummary', {
              construction: fields,
            })
          }
        >
          <Text style={styles.nextText}>Next →</Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />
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
    marginBottom: 14,
    backgroundColor: '#fff',
    color: colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 15,
    marginBottom: 10,
    color: colors.darkBlue,
  },
  subHeading: {
    fontSize: 14,
    color: colors.darkBlue,
    fontWeight: '600',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  half: {
    width: '48%',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  toggleLabel: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  qualityBox: {
    flex: 1,
    marginRight: 8,
    backgroundColor: colors.lightGray,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  qualityActive: {
    backgroundColor: colors.darkBlue,
  },
  qualityText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  qualityTextActive: {
    color: '#fff',
  },
  nextBtn: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  nextText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
