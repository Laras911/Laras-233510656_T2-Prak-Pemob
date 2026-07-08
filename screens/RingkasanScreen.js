// screens/RingkasanScreen.js
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { mataKuliah } from '../data/scheduleData';
import { colors } from '../styles/neomorphicStyles';

const RingkasanScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>🌅 Ringkasan Mata Kuliah</Text>
      
      {mataKuliah.map((mk, index) => (
        <View key={mk.id} style={styles.card}>
          <Text style={styles.cardTitle}>{mk.nama}</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>Kode</Text>
            <Text style={styles.value}>{mk.kode}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>SKS</Text>
            <Text style={styles.value}>{mk.sks}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>Dosen</Text>
            <Text style={styles.value}>{mk.dosen}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>Hari</Text>
            <Text style={styles.value}>{mk.hari}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>Jam</Text>
            <Text style={styles.value}>🕐 {mk.jam}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.label}>Ruang</Text>
            <Text style={styles.value}>🏫 {mk.ruang}</Text>
          </View>
          
          {index < mataKuliah.length - 1 && <View style={styles.separator} />}
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 10,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginVertical: 16,
  },
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 20,
    padding: 18,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 8,
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 3,
  },
  label: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  separator: {
    height: 1,
    backgroundColor: colors.shadowDark,
    marginTop: 12,
    opacity: 0.2,
  },
});

export default RingkasanScreen;