import * as React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwipeNavigationWrapper from '@/components/SwipeNavigationWrapper';
import FinancialSummary from '@/components/FinancialSummary';
import InvestmentAnalysis from '@/components/InvestmentAnalysis';
import HamburgerMenu from '@/components/HamburgerMenu';


export default function HomeScreen() {

  return (
   <SafeAreaView style={{ flex: 1, backgroundColor: '#0b1220' }}>
      <SwipeNavigationWrapper currentTab="Home">
        <ScrollView
          style={styles.screen}
          showsVerticalScrollIndicator={false}
          contentInsetAdjustmentBehavior="never"
        >
          <Text style={styles.sectionHeader}>Dashboard Overview</Text> 
          <Text style={styles.sectionDescription}>Track your finances and navigate between sections</Text>

        {/* Financial Summary component */}
        <FinancialSummary />
        
        {/* Investment Analysis component */}
        <InvestmentAnalysis />
        
        <View style={styles.card}>
          <Text style={styles.body}>Your financial overview and quick insights. Check the Connect Account tab to link your bank for automatic transaction syncing.</Text>
        </View>
      </ScrollView>
    </SwipeNavigationWrapper>
  </SafeAreaView> 
  );
}
    

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingVertical: 20, backgroundColor: '#0b1220' },
  card: { backgroundColor: '#111a30', borderRadius: 12, padding: 16, marginTop: 8 },
  body: { color: '#cfe1ff', lineHeight: 20 },
  sectionHeader: {
    color: '#9fb3c8',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  sectionDescription: {
    color: '#7a8fa5',
    fontSize: 14,
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 18,
  },
});
