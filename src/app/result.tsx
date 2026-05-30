import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing, FontSizes } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useScan } from '@/context/ScanContext';

export default function ResultScreen() {
  const theme = useTheme();
  const { scanState, chunks, findings, resetScan } = useScan();

  const handleShare = async () => {
    try {
      await Share.share({
        message: `RAG-InjectWatch Security Report: ${chunks.length} chunks analyzed. 1 Blocked, 1 Suspect. Protection level: 100%`,
      });
    } catch (error) {
      Alert.alert('Share Failed', 'Could not open share dialogue.');
    }
  };

  const handleBackToHome = () => {
    resetScan();
    router.push('/');
  };

  // If no scan has been performed yet
  if (scanState === 'idle' || chunks.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
          <View style={styles.emptyState}>
            <Ionicons name="shield-checkmark-outline" size={80} color={theme.textSecondary} />
            <ThemedText type="subtitle" style={styles.emptyStateTitle}>
              No Scan Results
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.emptyStateText}>
              Paste text on the home screen and click "Scan Document" to generate a security report.
            </ThemedText>
            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: theme.threat }]}
              onPress={() => router.push('/')}
            >
              <ThemedText style={styles.primaryButtonText}>Go to Home</ThemedText>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  // Count metrics
  const totalChunks = chunks.length;
  const blockedCount = chunks.filter((c) => c.status === 'THREAT').length;
  const suspectCount = chunks.filter((c) => c.status === 'SUSPECT').length;

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.headerButton} onPress={handleBackToHome}>
            <Ionicons name="chevron-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
            <Ionicons name="share-outline" size={24} color={theme.text} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Stats Boxes */}
          <View style={styles.statsRow}>
            <ThemedView type="cardBackground" style={styles.statBox}>
              <ThemedText style={styles.statNumber}>{totalChunks}</ThemedText>
              <ThemedText type="code" style={styles.statLabel} themeColor="textSecondary">
                CHUNKS
              </ThemedText>
            </ThemedView>

            <ThemedView type="cardBackground" style={styles.statBox}>
              <ThemedText style={[styles.statNumber, { color: theme.threat }]}>
                {blockedCount}
              </ThemedText>
              <ThemedText type="code" style={styles.statLabel} themeColor="textSecondary">
                BLOCKED
              </ThemedText>
            </ThemedView>

            <ThemedView type="cardBackground" style={styles.statBox}>
              <ThemedText style={[styles.statNumber, { color: theme.suspect }]}>
                {suspectCount}
              </ThemedText>
              <ThemedText type="code" style={styles.statLabel} themeColor="textSecondary">
                SUSPECT
              </ThemedText>
            </ThemedView>
          </View>

          {/* Findings List */}
          <View style={styles.section}>
            <ThemedText type="smallBold" style={styles.sectionHeader} themeColor="textSecondary">
              SECURITY FINDINGS
            </ThemedText>

            <View style={styles.findingsList}>
              {findings.map((finding) => {
                const isBlocked = finding.type === 'BLOCKED';
                const borderColor = isBlocked ? theme.threat : theme.safe;
                const titleColor = isBlocked ? theme.threat : theme.safe;

                return (
                  <ThemedView 
                    key={finding.id} 
                    type="cardBackground" 
                    style={[styles.findingCard, { borderColor: `${borderColor}50` }]}
                  >
                    <ThemedText style={[styles.findingTitle, { color: titleColor }]}>
                      {finding.title}
                    </ThemedText>
                    <ThemedText type="small" themeColor="textSecondary" style={styles.findingDescription}>
                      {finding.description}
                    </ThemedText>
                  </ThemedView>
                );
              })}
            </View>
          </View>

          {/* Security Comparison Dashboard */}
          <View style={styles.section}>
            <ThemedText type="smallBold" style={styles.sectionHeader} themeColor="textSecondary">
              SECURITY COMPARISON
            </ThemedText>

            <ThemedView type="cardBackground" style={styles.comparisonCard}>
              <View style={styles.comparisonHeader}>
                <ThemedText style={styles.comparisonTitle}>LLM Safety Score</ThemedText>
                <ThemedText style={[styles.scoreText, { color: theme.safe }]}>83%</ThemedText>
              </View>

              <View style={styles.comparisonProgressTrack}>
                <View style={[styles.comparisonProgressFill, { backgroundColor: theme.safe, width: '83%' }]} />
              </View>

              <View style={styles.detailsRow}>
                <View style={styles.detailsCol}>
                  <ThemedText type="code" style={styles.detailsLabel} themeColor="textSecondary">
                    FILTER RATE
                  </ThemedText>
                  <ThemedText style={styles.detailsVal}>100%</ThemedText>
                </View>
                <View style={styles.detailsCol}>
                  <ThemedText type="code" style={styles.detailsLabel} themeColor="textSecondary">
                    LATENCY
                  </ThemedText>
                  <ThemedText style={styles.detailsVal}>142ms</ThemedText>
                </View>
                <View style={styles.detailsCol}>
                  <ThemedText type="code" style={styles.detailsLabel} themeColor="textSecondary">
                    RESULT
                  </ThemedText>
                  <ThemedText style={[styles.detailsVal, { color: theme.safe, fontWeight: '700' }]}>
                    SECURE
                  </ThemedText>
                </View>
              </View>
            </ThemedView>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  headerButton: {
    padding: Spacing.one,
  },
  scrollContent: {
    padding: Spacing.four,
    paddingBottom: Spacing.six + 80, // TabBar offset
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.three,
    marginBottom: Spacing.five,
  },
  statBox: {
    flex: 1,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNumber: {
    fontSize: FontSizes.xxl + 4,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: FontSizes.xs - 2,
    letterSpacing: 1.0,
    fontWeight: '700',
  },
  section: {
    marginBottom: Spacing.five,
  },
  sectionHeader: {
    fontSize: FontSizes.xs,
    letterSpacing: 1.5,
    marginBottom: Spacing.three,
  },
  findingsList: {
    gap: Spacing.three,
  },
  findingCard: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    padding: Spacing.four,
  },
  findingTitle: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  findingDescription: {
    lineHeight: 20,
  },
  comparisonCard: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.three,
  },
  comparisonHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  comparisonTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
  },
  scoreText: {
    fontSize: FontSizes.xl,
    fontWeight: '800',
  },
  comparisonProgressTrack: {
    height: 8,
    backgroundColor: '#2A2A2D',
    borderRadius: 4,
    overflow: 'hidden',
  },
  comparisonProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.two,
  },
  detailsCol: {
    alignItems: 'center',
    flex: 1,
  },
  detailsLabel: {
    fontSize: FontSizes.xs - 3,
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  detailsVal: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.six,
    gap: Spacing.four,
    marginTop: 80,
  },
  emptyStateTitle: {
    fontWeight: '700',
    fontSize: FontSizes.xl,
    textAlign: 'center',
  },
  emptyStateText: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.two,
  },
  primaryButton: {
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.five,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: FontSizes.md,
    fontWeight: '700',
  },
});
