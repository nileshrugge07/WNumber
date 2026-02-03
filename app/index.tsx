import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Modal,
  FlatList,
  Alert,
} from 'react-native';
import * as Linking from 'expo-linking';
import { StyleSheet } from 'react-native';
import countries from '../src/utils/countries';

const { width } = Dimensions.get('window');
const COLORS = {
  primary: '#2563eb',
  accent: '#2dd4bf',
  background: '#0f172a',
  secondaryBackground: '#1e293b',
  text: '#ffffff',
  secondaryText: '#94a3b8',
  border: '#334155',
};

export default function DirectChat() {
  const [selectedCountry, setSelectedCountry] = useState({
    phoneCode: '+91',
    flag: '🇮🇳',
    name: 'India',
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleRedirect = () => {
    if (!phoneNumber.trim()) {
      Alert.alert('Error', 'Please enter a phone number.');
      return;
    }

    const fullNumber = `${selectedCountry.phoneCode}${phoneNumber.replace(/[^0-9]/g, '')}`;
    if (fullNumber.length < 10) {
      Alert.alert('Error', 'Please enter a valid phone number.');
      return;
    }

    Linking.openURL(`https://wa.me/${fullNumber}`).catch(() =>
      Alert.alert('Error', 'Unable to open WhatsApp. Please ensure WhatsApp is installed.')
    );
  };

  const selectCountry = (country) => {
    setSelectedCountry(country);
    setShowCountryPicker(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Image source={require('../../assets/images/logo.png')} style={styles.logo} />
          <Text style={styles.title}>
            Direct<Text style={styles.titleHighlight}>Chat</Text>
          </Text>
          <Text style={styles.subtitle}>Connect instantly via WhatsApp</Text>
        </View>

        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={styles.countryPicker}
            onPress={() => setShowCountryPicker(true)}
          >
            <Text style={styles.flag}>{selectedCountry.flag}</Text>
            <Text style={styles.countryCode}>{selectedCountry.phoneCode}</Text>
            <Image source={require('../../assets/images/dropdown.png')} style={styles.dropdownIcon} />
          </TouchableOpacity>
          <TextInput
            style={styles.phoneInput}
            placeholder="Phone number"
            placeholderTextColor={COLORS.secondaryText}
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            autoFocus
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleRedirect}>
          <Text style={styles.buttonText}>Start Messaging</Text>
          <Image source={require('../../assets/images/whatsapp.png')} style={styles.buttonIcon} />
        </TouchableOpacity>

        <Text style={styles.footerText}>Opens your default messaging app</Text>

        <Modal visible={showCountryPicker} animationType="slide" transparent>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <FlatList
                data={countries}
                keyExtractor={(item) => item.phoneCode}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.countryItem} onPress={() => selectCountry(item)}>
                    <Text style={styles.countryFlag}>{item.flag}</Text>
                    <Text style={styles.countryName}>{item.name}</Text>
                    <Text style={styles.countryCode}>{item.phoneCode}</Text>
                  </TouchableOpacity>
                )}
                keyboardShouldPersistTaps="always"
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCountryPicker(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: width * 0.2,
    height: width * 0.2,
    tintColor: COLORS.accent,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  titleHighlight: {
    color: COLORS.accent,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  countryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondaryBackground,
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  flag: {
    fontSize: 20,
    marginRight: 8,
  },
  countryCode: {
    fontSize: 16,
    color: COLORS.text,
  },
  dropdownIcon: {
    width: 16,
    height: 16,
    tintColor: COLORS.secondaryText,
    marginLeft: 8,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: COLORS.secondaryBackground,
    padding: 12,
    borderRadius: 8,
    color: COLORS.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  buttonIcon: {
    width: 20,
    height: 20,
    tintColor: COLORS.text,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.secondaryText,
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  modalContent: {
    backgroundColor: COLORS.secondaryBackground,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: 20,
    maxHeight: '80%',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  countryFlag: {
    fontSize: 20,
    width: 30,
  },
  countryName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 16,
    marginHorizontal: 10,
  },
  closeButton: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  closeButtonText: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: '600',
  },
});