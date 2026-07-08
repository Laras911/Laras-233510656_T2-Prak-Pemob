// styles/neomorphicStyles.js - SUNSET GLOW THEME
import { StyleSheet } from 'react-native';

// TEMA 3: SUNSET GLOW
export const colors = {
  background: '#f5ede8',        // Warm cream
  shadowLight: '#ffffff',
  shadowDark: '#d5c8c0',
  textPrimary: '#5a4035',        // Warm brown
  textSecondary: '#8a7065',      // Lighter brown
  textLight: '#b0988a',          // Very light brown
  accent: '#e8986a',             // Peach
  accentLight: '#f0c0a0',        // Light peach
  accentDark: '#d07a4a',         // Dark peach
  highlight: '#f0a050',          // Orange
  highlightLight: '#f8c080',     // Light orange
  cardBg: '#f7f0ea',             // Card background
  success: '#8ab87a',            // Soft green
  warning: '#e8b86a',            // Soft yellow
  danger: '#e87a6a',             // Soft red
  white: '#ffffff',
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 40,
  },
  
  // Card style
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
  
  cardSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginVertical: 16,
  },
  
  // Section header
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
  
  separator: {
    height: 1,
    backgroundColor: colors.shadowDark,
    marginVertical: 8,
    opacity: 0.3,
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
  
  // Detail row untuk label dan value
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