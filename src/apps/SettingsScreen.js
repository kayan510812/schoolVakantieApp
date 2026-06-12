import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from 'react-native';
import { useAppContext } from '../states/AppContext';

function bepaalRegioVanLocatie(lat) {
  if (lat >= 52.4) return 'noord';
  if (lat >= 51.6) return 'midden';
  return 'zuid';
}

const SCHOOLJAREN = [
   '2024-2025', '2025-2026', '2026-2027', '2027-2028',
];

const REGIO_INFO = {
  noord: {
    naam: 'Noord',
    beschrijving: 'Groningen, Friesland, Drenthe, Overijssel, Flevoland, Gelderland, Utrecht',
  },
  midden: {
    naam: 'Midden',
    beschrijving: 'Noord-Holland, Zuid-Holland, Zeeland',
  },
  zuid: {
    naam: 'Zuid',
    beschrijving: 'Noord-Brabant, Limburg',
  },
};

export default function SettingsScreen() {
  const { regio, schooljaar, updateRegio, updateSchooljaar } = useAppContext();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const [loadingGPS, setLoadingGPS] = useState(false);

  const bepaalRegioViaGPS = async () => {
    setLoadingGPS(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert('Geen toegang', 'Locatietoegang is vereist om de regio automatisch te bepalen.');
        return;
      }

      const locatie = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = locatie.coords;
      const gevondenRegio = bepaalRegioVanLocatie(latitude);

      updateRegio(gevondenRegio);

      Alert.alert(
        'Regio bepaald',
        `Op basis van je locatie (${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°O) is regio ${REGIO_INFO[gevondenRegio].naam} gekozen.`
      );
    } catch (e) {
      Alert.alert('Fout', 'Kon locatie niet bepalen. Controleer of GPS ingeschakeld is.');
    } finally {
      setLoadingGPS(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[
        styles.content,
        isLandscape && styles.contentLandscape,
      ]}
    >
      <View style={[styles.sectie, isLandscape && styles.sectieLandscape]}>
        <Text style={styles.sectieKop}>Regio</Text>

        <TouchableOpacity
          style={[styles.gpsKnop, loadingGPS && styles.gpsKnopDisabled]}
          onPress={bepaalRegioViaGPS}
          disabled={loadingGPS}
          activeOpacity={0.8}
        >
          {loadingGPS ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Ionicons name="locate" size={20} color="#fff" />
          )}

          <Text style={styles.gpsKnopTekst}>
            {loadingGPS ? 'Locatie bepalen…' : 'Regio via GPS bepalen'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.ofTekst}>— of kies handmatig —</Text>

        <View style={[styles.regioKaarten, isLandscape && styles.regioKaartenLandscape]}>
          {Object.entries(REGIO_INFO).map(([key, info]) => (
            <TouchableOpacity
              key={key}
              style={[
                styles.regioKaart,
                isLandscape && styles.regioKaartLandscape,
                regio === key && styles.regioKaartActief,
              ]}
              onPress={() => updateRegio(key)}
              activeOpacity={0.8}
            >
              <Text style={[styles.regioNaam, regio === key && styles.regioNaamActief]}>
                {info.naam}
              </Text>

              <Text style={styles.regioBeschrijving} numberOfLines={isLandscape ? 2 : 3}>
                {info.beschrijving}
              </Text>

            </TouchableOpacity>
          ))}
        </View>
      </View>
      

      <View style={[styles.sectie, isLandscape && styles.sectieLandscape]}>
        <Text style={styles.sectieKop}>Schooljaar</Text>

        <View style={[styles.schooljaarLijst, isLandscape && styles.schooljaarGrid]}>
          {SCHOOLJAREN.map((jaar) => (
            <TouchableOpacity
              key={jaar}
              style={[
                styles.schooljaarItem,
                isLandscape && styles.schooljaarItemLandscape,
                schooljaar === jaar && styles.schooljaarActief,
              ]}
              onPress={() => updateSchooljaar(jaar)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.schooljaarTekst,
                  schooljaar === jaar && styles.schooljaarTekstActief,
                ]}
              >
                {jaar}
              </Text>

            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={[styles.samenvatting, isLandscape && styles.samenvattingLandscape]}>
        <Ionicons name="information-circle-outline" size={16} color="#6B7280" />
        <Text style={styles.samenvattingTekst}>
          Actief: Regio {REGIO_INFO[regio]?.naam} • Schooljaar {schooljaar}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  content: {
    padding: 16,
    gap: 20,
  },
contentLandscape: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'center', // horizontaal centreren
  alignItems: 'flex-start',
  gap: 12,
  paddingHorizontal: 20,
},  sectie: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2D2D44',
    width: '100%',
  },
  sectieLandscape: {
  width: '45%',
  maxWidth: 450,
},
  sectieKop: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 16,
  },
  gpsKnop: {
    backgroundColor: '#E85D04',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
  },
  gpsKnopDisabled: {
    opacity: 0.6,
  },
  gpsKnopTekst: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  ofTekst: {
    color: '#4B5563',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 16,
  },
  regioKaarten: {
    flexDirection: 'row',
    gap: 10,
  },
  regioKaartenLandscape: {
    padding: 8,
  },
  regioKaart: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2D2D44',
    position: 'relative',
    minHeight: 105,
    justifyContent: 'center',

  },
  regioKaartLandscape: {
    padding: 10,
    minHeight: 95,
  },
  regioKaartActief: {
    borderColor: '#E85D04',
    backgroundColor: 'rgba(232, 93, 4, 0.08)',
    
  },
  regioNaam: {
    color: '#9CA3AF',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  regioNaamActief: {
    color: '#E85D04',
  },
  regioBeschrijving: {
    color: '#6B7280',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 14,
  },
  checkmark: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#E85D04',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  schooljaarLijst: {
    gap: 8,
  },
  schooljaarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  schooljaarItem: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#0F0F1A',
  borderRadius: 12,
  padding: 14,
  borderWidth: 1,
  borderColor: '#2D2D44',
  position: 'relative',

    
  },
  schooljaarItemLandscape: {
    width: '48%',
  },
  schooljaarActief: {
    borderColor: '#E85D04',
    backgroundColor: 'rgba(232, 93, 4, 0.06)',
    
  },
  schooljaarTekst: {
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '500',
    
  },
  schooljaarTekstActief: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  samenvatting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1A1A2E',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2D2D44',
    width: '100%',
  },
  samenvattingLandscape: {
    width: '100%',
  },
  samenvattingTekst: {
    color: '#6B7280',
    fontSize: 13,
    flex: 1,
  },
  checkIcon: {
  position: 'absolute',
  right: 12,
},
});