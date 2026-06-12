import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import {
    ActivityIndicator,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { useAppContext } from '../states/AppContext';
import { getVakantieForRegio, getVakantieType, VAKANTIE_KLEUREN } from '../utiltys/vakantieUtils';

export default function OverzichtScreen() {
  const { vakanties, regio, schooljaar, loading, fetchVakanties } = useAppContext();
  const { width } = useWindowDimensions();
  const isLandscape = width > 600;

  const vandaag = new Date();

  const vakantiesVoorRegio = useMemo(() =>
    vakanties.map(v => ({
      ...v,
      regioData: getVakantieForRegio(v, regio),
    })).filter(v => v.regioData),
    [vakanties, regio]
  );

  const renderItem = ({ item }) => {
    const { start, end } = item.regioData;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const isPast = endDate < vandaag;
    const isActive = startDate <= vandaag && endDate >= vandaag;
    const type = getVakantieType(item.type);
    const kleur = VAKANTIE_KLEUREN[item.type] || '#6B7280';

    const dagVerschil = Math.ceil((startDate - vandaag) / (1000 * 60 * 60 * 24));
    const duurDagen = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;

    return (
      <View style={[
        styles.card,
        isLandscape && styles.cardLandscape,
        isPast && styles.cardPast,
        isActive && styles.cardActive,
      ]}>
        <View style={[styles.colorBar, { backgroundColor: kleur }]} />
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <Text style={styles.vakantieNaam}>{type}</Text>
            {isActive && (
              <View style={styles.activeBadge}>
                <Text style={styles.activeBadgeText}>Nu!</Text>
              </View>
            )}
            {isPast && (
              <View style={styles.pastBadge}>
                <Text style={styles.pastBadgeText}>Voorbij</Text>
              </View>
            )}
          </View>
          <View style={styles.datumRij}>
            <Ionicons name="calendar-outline" size={14} color="#9CA3AF" />
            <Text style={styles.datumText}>
              {formatDatum(startDate)} — {formatDatum(endDate)}
            </Text>
          </View>
          <View style={styles.datumRij}>
            <Ionicons name="time-outline" size={14} color="#9CA3AF" />
            <Text style={styles.datumText}>{duurDagen} dag{duurDagen > 1 ? 'en' : ''}</Text>
            {!isPast && !isActive && (
              <Text style={styles.countdownChip}>
                nog {dagVerschil} dag{dagVerschil !== 1 ? 'en' : ''}
              </Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#E85D04" />
        <Text style={styles.loadingText}>Vakanties ophalen…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.schooljaarText}>Schooljaar {schooljaar}</Text>
        <Text style={styles.subText}>{vakantiesVoorRegio.length} vakanties</Text>
      </View>

      {vakantiesVoorRegio.length === 0 ? (
        <View style={styles.centered}>
          <Ionicons name="calendar-outline" size={64} color="#374151" />
          <Text style={styles.emptyText}>Geen vakanties gevonden</Text>
          <Text style={styles.emptySubText}>Probeer een ander schooljaar</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchVakanties}>
            <Text style={styles.retryText}>Opnieuw proberen</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={vakantiesVoorRegio}
          renderItem={renderItem}
          keyExtractor={(item, index) => `${item.type}-${index}`}
          contentContainerStyle={[styles.list, isLandscape && styles.listLandscape]}
          numColumns={isLandscape ? 2 : 1}
          key={isLandscape ? 'landscape' : 'portrait'}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchVakanties} tintColor="#E85D04" />
          }
        />
      )}
    </View>
  );
}

function formatDatum(date) {
  return date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F35',
  },
  schooljaarText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  subText: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  list: {
    padding: 12,
  },
  listLandscape: {
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    marginBottom: 10,
    marginHorizontal: 4,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  cardLandscape: {
    flex: 0.5,
    marginHorizontal: 4,
  },
  cardPast: {
    opacity: 0.5,
  },
  cardActive: {
    borderColor: '#E85D04',
    borderWidth: 2,
  },
  colorBar: {
    width: 5,
  },
  cardContent: {
    flex: 1,
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  vakantieNaam: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
  },
  activeBadge: {
    backgroundColor: '#E85D04',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  activeBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  pastBadge: {
    backgroundColor: '#374151',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  pastBadgeText: {
    color: '#9CA3AF',
    fontSize: 11,
  },
  datumRij: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  datumText: {
    color: '#9CA3AF',
    fontSize: 13,
    flex: 1,
  },
  countdownChip: {
    backgroundColor: '#1F2937',
    color: '#60A5FA',
    fontSize: 11,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#9CA3AF',
    marginTop: 12,
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  emptySubText: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  retryButton: {
    backgroundColor: '#E85D04',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: '700',
  },
});