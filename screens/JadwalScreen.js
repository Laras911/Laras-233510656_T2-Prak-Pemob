// screens/JadwalScreen.js
import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalPerHari } from '../data/scheduleData';
import { colors } from '../styles/neomorphicStyles';

const JadwalScreen = () => {
  const renderSectionHeader = ({ section: { title } }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionHeaderText}>🌅 {title}</Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.nama}</Text>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Kode</Text>
        <Text style={styles.value}>{item.kode}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>SKS</Text>
        <Text style={styles.value}>{item.sks}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Dosen</Text>
        <Text style={styles.value}>{item.dosen}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Jam</Text>
        <Text style={styles.value}>🕐 {item.jam}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Ruang</Text>
        <Text style={styles.value}>🏫 {item.ruang}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🌅 Jadwal Per Hari</Text>
      <SectionList
        sections={jadwalPerHari}
        keyExtractor={(item) => item.id}
        renderSectionHeader={renderSectionHeader}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        stickySectionHeadersEnabled={true}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  sectionHeader: {
    backgroundColor: colors.cardBg,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 15,
    elevation: 4,
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  sectionHeaderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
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
});

export default JadwalScreen;