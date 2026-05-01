import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  Switch
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Feather';

import { useSettings } from '../hooks/useSettings';
import { t } from '../data/translations';
import { LanguageSelector } from '../components/LanguageSelector';

export default function Settings() {
  const navigation = useNavigation();

  const {
    language,
    soundEnabled,
    setSoundEnabled,
    playerName,
    setPlayerName
  } = useSettings();

  const [editingName, setEditingName] = useState(false);
  const [nameValue, setNameValue] = useState(playerName || '');

  const handleNameSave = () => {
    if (nameValue.trim()) {
      setPlayerName(nameValue.trim());
      setEditingName(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Icon name="arrow-left" size={22} />
        </TouchableOpacity>

        <Text style={styles.title}>
          {t('settings.title', language)}
        </Text>
      </View>

      {/* Player Name */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Icon name="user" size={20} />
          <Text style={styles.cardTitle}>
            {t('settings.playerName', language)}
          </Text>
        </View>

        {editingName ? (
          <>
            <TextInput
              value={nameValue}
              onChangeText={setNameValue}
              placeholder="Enter name"
              style={styles.input}
              autoFocus
            />

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  setEditingName(false);
                  setNameValue(playerName || '');
                }}
              >
                <Text>{t('common.cancel', language)}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.saveBtn}
                onPress={handleNameSave}
                disabled={!nameValue.trim()}
              >
                <Text style={{ color: '#fff' }}>
                  {t('common.save', language)}
                </Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={styles.rowBetween}>
            <Text style={styles.nameText}>{playerName}</Text>

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setEditingName(true)}
            >
              <Text style={{ color: '#2563eb' }}>
                {t('common.edit', language)}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Language */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          {t('settings.language', language)}
        </Text>
        <LanguageSelector />
      </View>

      {/* Sound */}
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <View style={styles.row}>
            <Icon
              name={soundEnabled ? 'volume-2' : 'volume-x'}
              size={20}
            />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.cardTitle}>
                {t('settings.sound', language)}
              </Text>
              <Text style={styles.desc}>
                {t('settings.soundDesc', language)}
              </Text>
            </View>
          </View>

          <Switch
            value={soundEnabled}
            onValueChange={setSoundEnabled}
          />
        </View>
      </View>

      {/* About */}
      <View style={[styles.card, styles.aboutBox]}>
        <View style={styles.row}>
          <Icon name="info" size={20} color="#2563eb" />
          <Text style={styles.cardTitle}>
            {t('settings.about', language)}
          </Text>
        </View>

        <Text style={styles.aboutText}>
          {t('settings.aboutText', language)}
        </Text>

        <Text style={styles.version}>
          Version 1.0.0 • Made with ❤️ for Sri Lankan students
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold'
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  desc: {
    fontSize: 12,
    color: '#666'
  },

  input: {
    borderWidth: 2,
    borderColor: '#3b82f6',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10
  },

  buttonRow: {
    flexDirection: 'row',
    gap: 10
  },

  cancelBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center'
  },

  saveBtn: {
    flex: 1,
    backgroundColor: '#3b82f6',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center'
  },

  editBtn: {
    backgroundColor: '#dbeafe',
    padding: 8,
    borderRadius: 8
  },

  nameText: {
    fontSize: 18,
    fontWeight: 'bold'
  },

  aboutBox: {
    backgroundColor: '#eff6ff'
  },

  aboutText: {
    marginTop: 10,
    color: '#333'
  },

  version: {
    marginTop: 10,
    fontSize: 12,
    color: '#666'
  }
});