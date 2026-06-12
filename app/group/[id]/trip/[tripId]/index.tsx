import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { format, differenceInDays } from 'date-fns';
import { StatusBar } from 'expo-status-bar';
import { useTrip } from '../../../../../hooks/useTrip';
import { useBudgetSummary } from '../../../../../hooks/useBudget';
import GrainOverlay from '../../../../../components/GrainOverlay';
import GlassCard from '../../../../../components/GlassCard';
import DestinationHero from '../../../../../components/DestinationHero';
import AnimatedBudgetBar from '../../../../../components/AnimatedBudgetBar';
import PulseButton from '../../../../../components/PulseButton';
import { Colors } from '../../../../../constants/design';
import type { Expense } from '../../../../../types';

// ── Category Config ──────────────────────────────────────────
const CATEGORY: Record<string, { icon: string; label: string; color: string }> = {
  food:          { icon: '🍽', label: 'Food',   color: '#F59E0B' },
  transport:     { icon: '🚕', label: 'Transit',color: '#60A5FA' },
  accommodation: { icon: '🏨', label: 'Stay',   color: '#FB7185' },
  activities:    { icon: '🎯', label: 'Fun',    color: '#4ADE80' },
  shopping:      { icon: '🛍', label: 'Shop',   color: '#F472B6' },
  other:         { icon: '📌', label: 'Other',  color: '#94A3B8' },
};

const DESTINATION_PHOTOS: Record<string, string> = {
  paris:  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=80',
  bali:   'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
  nyc:    'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80',
  venice: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200&q=80',
  tokyo:  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80',
};

function getHeroImage(destination: string): string {
  const lower = destination.toLowerCase();
  for (const [key, url] of Object.entries(DESTINATION_PHOTOS)) {
    if (lower.includes(key)) return url;
  }
  return DESTINATION_PHOTOS.paris;
}

// ── Expense Row ───────────────────────────────────────────────
function ExpenseRow({ item }: { item: Expense }) {
  const cat = CATEGORY[item.category] ?? CATEGORY.other;
  const payerName = (item.payer as any)?.full_name?.split(' ')[0] ?? 'Someone';

  return (
    <GlassCard intensity="light" style={styles.expenseCard}>
      <View style={styles.expenseRow}>
        {/* Category icon */}
        <View style={[styles.expIcon, { backgroundColor: `${cat.color}15` }]}>
          <Text style={styles.expIconEmoji}>{cat.icon}</Text>
        </View>
        {/* Info */}
        <View style={styles.expInfo}>
          <Text style={styles.expDesc}>{item.description}</Text>
          <Text style={styles.expMeta}>
            {payerName} · {format(new Date(item.created_at), 'MMM d')}
          </Text>
        </View>
        {/* Amount */}
        <Text style={styles.expAmount}>
          ${item.amount.toFixed(2)}
        </Text>
      </View>
    </GlassCard>
  );
}

// ── Main Screen ───────────────────────────────────────────────
export default function TripScreen() {
  const { id: groupId, tripId } = useLocalSearchParams<{ id: string; tripId: string }>();
  const router = useRouter();
  const { data: trip } = useTrip(tripId);
  const { totalSpent, totalBudget, remaining, percentUsed, byCategory, expenses } = useBudgetSummary(tripId);

  if (!trip) return null;

  const days = differenceInDays(new Date(trip.end_date), new Date(trip.start_date)) + 1;
  const heroImage = trip.cover_image ?? getHeroImage(trip.destination);
  const startStr = format(new Date(trip.start_date), 'MMMM d');
  const endStr = format(new Date(trip.end_date), 'MMMM d, yyyy');
  const topExpenses = expenses?.slice(0, 5) ?? [];

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <GrainOverlay opacity={0.7} />

      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <ScrollView
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* ── Hero ────────────────────────────────────── */}
          <DestinationHero
            imageUrl={heroImage}
            title={trip.title}
            startDate={startStr}
            endDate={endStr}
            status={trip.status}
            days={days}
          />

          {/* ── Body ───────────────────────────────────── */}
          <View style={styles.body}>
            {/* Description */}
            {trip.description ? (
              <Text style={styles.description}>{trip.description}</Text>
            ) : null}

            {/* Quick stats */}
            <GlassCard intensity="medium" style={styles.statsCard}>
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <Text style={styles.statNum}>{days}</Text>
                  <Text style={styles.statLabel}>Days</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNum}>—</Text>
                  <Text style={styles.statLabel}>Travelers</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.stat}>
                  <Text style={styles.statNum}>📍</Text>
                  <Text style={styles.statLabel}>{trip.destination.split(',')[0]}</Text>
                </View>
              </View>
            </GlassCard>

            {/* ── Budget ────────────────────────────────── */}
            <AnimatedBudgetBar
              totalBudget={totalBudget}
              totalSpent={totalSpent}
              remaining={remaining}
              percentUsed={percentUsed}
              onDetailsPress={() => router.push(`/group/${groupId}/trip/${tripId}/budget`)}
            />

            {/* ── Category Pills ────────────────────────── */}
            {Object.keys(byCategory).length > 0 && (
              <View style={styles.cats}>
                <View style={styles.catRow}>
                  {Object.entries(byCategory).map(([cat, amount]) => {
                    const meta = CATEGORY[cat] ?? CATEGORY.other;
                    return (
                      <View
                        key={cat}
                        style={[styles.catPill, { backgroundColor: `${meta.color}12`, borderColor: `${meta.color}20` }]}
                      >
                        <View style={[styles.catDot, { backgroundColor: meta.color }]} />
                        <Text style={[styles.catLabel, { color: meta.color }]}>
                          {meta.label} ${(amount as number).toFixed(0)}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}

            {/* ── Recent Expenses ──────────────────────── */}
            {topExpenses.length > 0 && (
              <View style={styles.expSection}>
                <View style={styles.expHeader}>
                  <Text style={styles.sectionTitle}>Recent Expenses</Text>
                  <Text style={styles.expCount}>{expenses?.length ?? 0}</Text>
                </View>
                {topExpenses.map((exp) => (
                  <ExpenseRow key={exp.id} item={exp} />
                ))}
              </View>
            )}

            <View style={{ height: 120 }} />
          </View>
        </ScrollView>

        {/* ── FABs ─────────────────────────────────────── */}
        {/* Chat pulse button */}
        <View style={styles.chatFab}>
          <PulseButton
            onPress={() => router.push(`/group/${groupId}/trip/${tripId}/chat`)}
            icon="chatbubbles"
            color="#A78BFA"
          />
        </View>

        {/* Add expense FAB */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push(`/group/${groupId}/trip/${tripId}/add-expense`)}
          style={styles.fab}
        >
          <Text style={styles.fabPlus}>+</Text>
          <Text style={styles.fabText}>Add Expense</Text>
        </TouchableOpacity>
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
  scrollContent: {
    paddingBottom: 40,
  },

  // Body
  body: {
    paddingHorizontal: 24,
    marginTop: -8,
  },
  description: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 22,
    marginBottom: 20,
    marginTop: 16,
  },

  // Stats card
  statsCard: {
    padding: 20,
    marginBottom: 24,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.gold,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },

  // Category pills
  cats: {
    marginBottom: 24,
  },
  catRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  catDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  catLabel: {
    fontSize: 12,
    fontWeight: '600',
  },

  // Section header
  expSection: {
    marginBottom: 16,
  },
  expHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.3,
  },
  expCount: {
    fontSize: 11,
    color: Colors.gold,
    fontWeight: '600',
    backgroundColor: 'rgba(217,119,6,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },

  // Expense card
  expenseCard: {
    padding: 14,
    marginBottom: 10,
  },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  expIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expIconEmoji: {
    fontSize: 18,
  },
  expInfo: {
    flex: 1,
  },
  expDesc: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  expMeta: {
    fontSize: 11,
    color: Colors.text.tertiary,
    marginTop: 2,
  },
  expAmount: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text.primary,
  },

  // FABs
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    backgroundColor: Colors.gold,
    borderRadius: 18,
    paddingHorizontal: 22,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    elevation: 12,
  },
  fabPlus: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F0F0F',
  },
  fabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F0F0F',
  },

  chatFab: {
    position: 'absolute',
    bottom: 168,
    right: 24,
  },
});
