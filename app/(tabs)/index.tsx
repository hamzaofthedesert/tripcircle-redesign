import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
  StyleSheet,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useState, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useGroups, useJoinGroup } from '../../hooks/useGroup';
import { useAppStore } from '../../store/useAppStore';
import GrainOverlay from '../../components/GrainOverlay';
import GlassCard from '../../components/GlassCard';
import { Colors } from '../../constants/design';
import type { Group } from '../../types';

// Destination vibe images — production: swap with Unsplash API by destination name
const DESTINATION_IMAGES = [
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', // Paris
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', // Bali
  'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=800&q=80', // NYC
  'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80', // Venice
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', // Tokyo
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAppStore();
  const { data: groups, isLoading, refetch } = useGroups();
  const joinGroup = useJoinGroup();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  function promptJoin() {
    Alert.prompt('Join a Group', 'Enter invite code', async (code) => {
      if (!code) return;
      try {
        await joinGroup.mutateAsync(code);
      } catch (e: any) {
        Alert.alert('Error', e.message);
      }
    });
  }

  // ── Group Card ──────────────────────────────────────────────
  function renderGroup({ item, index }: { item: Group; index: number }) {
    const bgImage =
      DESTINATION_IMAGES[index % DESTINATION_IMAGES.length];
    const initials = item.name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => router.push(`/group/${item.id}`)}
        style={styles.cardWrapper}
      >
        {/* Destination photo background */}
        <View style={styles.cardImageContainer}>
          <Image
            source={{ uri: bgImage }}
            style={styles.cardImage}
          />
          {/* Gradient overlay */}
          <View style={styles.cardGradient}>
            <View style={styles.gradientBottom} />
            <View style={styles.gradientTop} />
          </View>
        </View>

        {/* Glass card on top */}
        <GlassCard intensity="medium" style={styles.cardContent}>
          <View style={styles.cardRow}>
            {/* Avatar circle */}
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.groupName} numberOfLines={1}>
                {item.name}
              </Text>
              {item.description ? (
                <Text style={styles.groupDesc} numberOfLines={1}>
                  {item.description}
                </Text>
              ) : (
                <Text style={styles.groupDesc}>Travel together</Text>
              )}
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="arrow-forward" size={14} color={Colors.gold} />
            </View>
          </View>
        </GlassCard>
      </TouchableOpacity>
    );
  }

  // ── Empty State ────────────────────────────────────────────
  function EmptyState() {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconWrapper}>
          <Ionicons name="compass-outline" size={48} color={Colors.gold} />
        </View>
        <Text style={styles.emptyTitle}>No journeys yet</Text>
        <Text style={styles.emptySubtitle}>
          Create your first travel group{'\n'}and invite the crew.
        </Text>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push('/group/new')}
          style={styles.emptyCTA}
        >
          <Ionicons name="add" size={18} color="#0F0F0F" />
          <Text style={styles.emptyCTAText}>Create Group</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Grain texture layer */}
      <GrainOverlay opacity={0.7} />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* ── Header ────────────────────────────────────────── */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>
              {user?.full_name?.split(' ')[0] ?? 'Explorer'}
            </Text>
            <Text style={styles.headerSubtitle}>
              Where to next?
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={promptJoin}
              activeOpacity={0.7}
              style={styles.joinBtn}
            >
              <Text style={styles.joinBtnText}>Join</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => router.push('/group/new')}
              activeOpacity={0.7}
              style={styles.createBtn}
            >
              <Ionicons name="add" size={20} color="#0F0F0F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Content ────────────────────────────────────────── */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <View style={styles.loadingPulse} />
            <Text style={styles.loadingText}>Loading your journeys...</Text>
          </View>
        ) : !groups?.length ? (
          <EmptyState />
        ) : (
          <FlatList
            data={groups}
            keyExtractor={(item) => item.id}
            renderItem={renderGroup}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                tintColor={Colors.gold}
                colors={[Colors.gold]}
                progressBackgroundColor={Colors.night800}
              />
            }
            ListHeaderComponent={
              <Text style={styles.sectionLabel}>YOUR JOURNEYS</Text>
            }
            ListFooterComponent={<View style={{ height: 40 }} />}
          />
        )}
      </SafeAreaView>
    </View>
  );
}

// ── Styles ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.night,
  },
  safeArea: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.text.primary,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: 18,
    color: Colors.text.tertiary,
    marginTop: 4,
    fontWeight: '400',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  joinBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    backgroundColor: Colors.glass,
  },
  joinBtnText: {
    color: Colors.gold,
    fontWeight: '600',
    fontSize: 14,
  },
  createBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: Colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Section label
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.gold,
    letterSpacing: 3,
    marginBottom: 16,
    paddingHorizontal: 4,
  },

  // Cards
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  cardWrapper: {
    marginBottom: 20,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cardImageContainer: {
    ...StyleSheet.absoluteFillObject,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  cardGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  gradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '30%',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  cardContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    margin: 12,
    padding: 14,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(217,119,6,0.25)',
    borderWidth: 1,
    borderColor: 'rgba(217,119,6,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.gold,
    letterSpacing: -0.5,
  },
  cardInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.3,
  },
  groupDesc: {
    fontSize: 13,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  chevronCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(217,119,6,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Loading
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loadingPulse: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(217,119,6,0.15)',
  },
  loadingText: {
    color: Colors.text.tertiary,
    fontSize: 14,
  },

  // Empty state
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 48,
    paddingBottom: 80,
  },
  emptyIconWrapper: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(217,119,6,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(217,119,6,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.text.tertiary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  emptyCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.gold,
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 16,
  },
  emptyCTAText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F0F0F',
  },
});
