import { useMemo } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

import { useAppContext } from '../states/AppContext';
import { getVakantieForRegio, getVakantieType } from '../utiltys/vakantieUtils';

const SEIZOEN_ACHTERGROND = {
  zomervakantie: '#1C1005',
  kerstvakantie: '#050D1A',
  herfstvakantie: '#1A0D00',
  voorjaarsvakantie: '#051A08',
  meivakantie: '#0F0518',
  paasvakantie: '#051A10',
};


export default function CountdownScreen() {
  const { vakanties, regio, loading } = useAppContext();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const vandaag = new Date();
  vandaag.setHours(0, 0, 0, 0);

  const volgendeVakantie = useMemo(() => {
    if (!vakanties.length) return null;

    let eersteKomende = null;
    let minimumdagen = Infinity;
    let huidigeVakantie = null;

    for (const vakantie of vakanties) {
      const regioData = getVakantieForRegio(vakantie, regio);
      if (!regioData) continue;

      const start = new Date(regioData.start);
      const end = new Date(regioData.end);

      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      if (start <= vandaag && end >= vandaag) {
        huidigeVakantie = {
          ...vakantie,
          regioData,
          start,
          end,
          isActief: true,
        };
        break;
      }

      if (start > vandaag) {
        const dagen = Math.ceil((start - vandaag) / (1000 * 60 * 60 * 24));

        if (dagen < minimumdagen) {
          minimumdagen = dagen;
          eersteKomende = {
            ...vakantie,
            regioData,
            start,
            end,
            aantalDagen: dagen,
          };
        }
      }
    }

    return huidigeVakantie || eersteKomende;
  }, [vakanties, regio]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#E85D04" />
        <Text style={styles.loadingText}>Vakanties ophalen…</Text>
      </View>
    );
  }

  if (!volgendeVakantie) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Geen komende vakanties</Text>
        <Text style={styles.emptySubText}>
          Kies een ander schooljaar in de instellingen
        </Text>
      </View>
    );
  }

  const type = volgendeVakantie.type;
  const bgColor = SEIZOEN_ACHTERGROND[type] || '#0F0F1A';
  const naam = getVakantieType(type);
  const { start, end } = volgendeVakantie;
  const duurDagen = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      contentContainerStyle={[
        styles.content,
        isLandscape && styles.contentLandscape,
      ]}
    >
      {volgendeVakantie.isActief ? (
        <ActiveCountdown
          naam={naam}
          end={end}
          duurDagen={duurDagen}
          start={start}
          isLandscape={isLandscape}
        />
      ) : (
        <ComingCountdown
          naam={naam}
          aantalDagen={volgendeVakantie.aantalDagen}
          start={start}
          end={end}
          duurDagen={duurDagen}
          isLandscape={isLandscape}
        />
      )}
    </ScrollView>
  );
}

function ActiveCountdown({ naam, end, start, duurDagen, isLandscape }) {
  const vandaag = new Date();
  vandaag.setHours(0, 0, 0, 0);

  const resterendeDagen = Math.ceil((end - vandaag) / (1000 * 60 * 60 * 24));

  return (
    <View style={[styles.mainCard, isLandscape && styles.mainCardLandscape]}>
      <View style={styles.leftBlock}>
        <View style={styles.activeBanner}>
          <Text style={styles.activeBannerText}>Vakantie!</Text>
        </View>

        <Text style={styles.vakantieTitel}>{naam}</Text>
      </View>

      <View style={styles.getal}>
        <Text
          style={[
            styles.aantalDagenGroot,
            isLandscape && styles.aantalDagenLandscape,
          ]}
        >
          {resterendeDagen}
        </Text>

        <Text style={styles.dagenLabel}>
          dag{resterendeDagen !== 1 ? 'en' : ''} resterend
        </Text>
      </View>

      <DatumInfo
        start={start}
        end={end}
        duurDagen={duurDagen}
        isLandscape={isLandscape}
      />
    </View>
  );
}

function ComingCountdown({
  naam,
  aantalDagen,
  start,
  end,
  duurDagen,
  isLandscape,
}) {
  const weken = Math.floor(aantalDagen / 7);
  const restDagen = aantalDagen % 7;

  return (
    <View style={[styles.mainCard, isLandscape && styles.mainCardLandscape]}>
      <View style={styles.leftBlock}>
        <Text style={styles.vakantieTitel}>{naam}</Text>
        <Text style={styles.subTitel}>begint over</Text>
      </View>

      <View style={styles.getal}>
        <Text
          style={[
            styles.aantalDagenGroot,
            isLandscape && styles.aantalDagenLandscape,
          ]}
        >
          {aantalDagen}
        </Text>

        <Text style={styles.dagenLabel}>
          dag{aantalDagen !== 1 ? 'en' : ''}
        </Text>

        {weken > 0 && (
          <Text style={styles.wekenTekst}>
            {weken} week{weken > 1 ? 'en' : ''}
            {restDagen > 0
              ? ` en ${restDagen} dag${restDagen > 1 ? 'en' : ''}`
              : ''}
          </Text>
        )}
      </View>

      <DatumInfo
        start={start}
        end={end}
        duurDagen={duurDagen}
        isLandscape={isLandscape}
      />
    </View>
  );
}

function DatumInfo({ start, end, duurDagen, isLandscape }) {
  return (
    <View
      style={[
        styles.datumContainer,
        isLandscape && styles.datumContainerLandscape,
      ]}
    >
      <View style={styles.datumItem}>
        <Text style={styles.datumLabel}>Start</Text>
        <Text style={styles.datumWaarde}>{formatDatum(start)}</Text>
      </View>

      <View style={styles.datumDivider} />

      <View style={styles.datumItem}>
        <Text style={styles.datumLabel}>Duur</Text>
        <Text style={styles.datumWaarde}>{duurDagen} dagen</Text>
      </View>

      <View style={styles.datumDivider} />

      <View style={styles.datumItem}>
        <Text style={styles.datumLabel}>Einde</Text>
        <Text style={styles.datumWaarde}>{formatDatum(end)}</Text>
      </View>
    </View>
  );
}

function formatDatum(date) {
  return date.toLocaleDateString('nl-NL', {
    day: 'numeric',
    month: 'short',
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  contentLandscape: {
  flexGrow: 1,
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingTop: 40,
  paddingBottom: 100,
  paddingHorizontal: 24,
},

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0F0F1A',
    gap: 12,
  },

  mainCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 28,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },

  mainCardLandscape: {
    maxWidth: 760,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 20,
  },

  leftBlock: {
    flex: 1,
    alignItems: 'center',
  },

  activeBanner: {
    backgroundColor: '#E85D04',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },

  activeBannerText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },

  vakantieTitel: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },

  subTitel: {
    color: '#9CA3AF',
    fontSize: 16,
    marginBottom: 8,
  },

  getal: {
    alignItems: 'center',
    marginVertical: 16,
    flex: 1,
  },

  aantalDagenGroot: {
    color: '#E85D04',
    fontSize: 88,
    fontWeight: '900',
    lineHeight: 96,
  },

  aantalDagenLandscape: {
    fontSize: 64,
    lineHeight: 70,
  },

  dagenLabel: {
    color: '#9CA3AF',
    fontSize: 18,
    fontWeight: '600',
    marginTop: -4,
  },

  wekenTekst: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
    marginTop: 4,
    textAlign: 'center',
  },

  datumContainer: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 16,
    padding: 16,
    width: '100%',
    justifyContent: 'space-around',
  },

  datumContainerLandscape: {
    marginTop: 0,
    width: 260,
  },

  datumItem: {
    alignItems: 'center',
    flex: 1,
  },

  datumLabel: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },

  datumWaarde: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  
  datumDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 8,
  },

  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },

  emptySubText: {
    color: '#9CA3AF',
    textAlign: 'center',
    paddingHorizontal: 32,
  },

  loadingText: {
    color: '#9CA3AF',
    marginTop: 12,
  },

});