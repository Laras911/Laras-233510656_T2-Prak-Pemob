// screens/PertemuanScreen.js
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { daftarPertemuan } from '../data/scheduleData';
import { colors } from '../styles/neomorphicStyles';

const PertemuanScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.mataKuliah}</Text>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Pertemuan</Text>
        <Text style={styles.value}>ke-{item.pertemuanKe}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Topik</Text>
        <Text style={styles.value}>{item.topik}</Text>
      </View>
      <View style={styles.detailRow}>
        <Text style={styles.label}>Tanggal</Text>
        <Text style={styles.value}>📅 {item.tanggal}</Text>
      </View>
    </View>
  );

  const renderHeader = () => (
    <View style={{ paddingVertical: 16 }}>
      <Text style={styles.header}>🌅 Daftar Pertemuan</Text>
    </View>
  );

  const renderSeparator = () => (
    <View style={styles.separator} />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>Belum ada pertemuan</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={daftarPertemuan}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ItemSeparatorComponent={renderSeparator}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={{ paddingBottom: 20 }}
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
    marginVertical: 4,
    opacity: 0.2,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default PertemuanScreen;