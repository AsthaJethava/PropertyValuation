import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import Header from '../components/Header';
import colors from '../theme/colors';
import { launchCamera } from 'react-native-image-picker';

export default function Attachments({ navigation }) {
  const [photos, setPhotos] = useState([null, null, null, null]);

  const openCamera = index => {
    const options = {
      mediaType: 'photo',
      saveToPhotos: true,
      quality: 0.8,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        console.log('User cancelled camera');
      } else if (response.errorCode) {
        console.log('Camera Error: ', response.errorMessage);
      } else {
        const uri = response.assets?.[0]?.uri;
        console.log('Captured Image URI:', uri);

        const updatedPhotos = [...photos];
        updatedPhotos[index] = uri;
        setPhotos(updatedPhotos);
      }
    });
  };

  return (
    <View style={styles.wrapper}>
      <Header />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>Attachments</Text>

        {/* Upload Photos */}
        <Text style={styles.sectionTitle}>Upload Photos</Text>

        <View style={styles.photoGrid}>
          {photos.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.photoBox}
              onPress={() => openCamera(index)}
            >
              {item ? (
                <Image source={{ uri: item }} style={styles.photo} />
              ) : (
                <Image
                  source={require('../assets/camera.png')}
                  style={styles.cameraIcon}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={() => console.log('Final Submission Data:', photos)}
        >
          <Text style={styles.submitText}>Submit →</Text>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.darkBlue,
    marginBottom: 12,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  photoBox: {
    width: '48%',
    height: 120,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  photo: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  cameraIcon: {
    width: 45,
    height: 45,
    tintColor: '#777',
  },
  submitBtn: {
    backgroundColor: colors.darkBlue,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '700',
  },
});
