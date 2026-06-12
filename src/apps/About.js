import { Ionicons } from '@expo/vector-icons';
import {
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

const VERSIE = '1.0.0';

export default function AboutScreen() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const openLink = (url) => Linking.openURL(url).catch(() => {});

  return (
    <ScrollView style={styles.container} contentContainerStyle={[styles.content, isLandscape && styles.contentLandscape]}>

      {/* Developer kaart */}
      <View style={[styles.devCard, isLandscape && styles.devCardLandscape]}>
        <View style={styles.avatarContainer}>
            <Image
                source={require('../../assets/images/profilePicture.jpg')}
                style={styles.avatarImage}
            />
            </View>
        <Text style={styles.devNaam}>Kayan Kabukale</Text>
        <Text style={styles.devBio}>
            Schoolopdracht 2025-2026 Leerjaar 2
        </Text>
      </View>

      {/* App info */}
      <View style={styles.sectie}>
        <Text style={styles.sectieKop}>Over de App</Text>
        <View style={styles.infoBalk}>
          <View style={styles.infoItem}>
            <Ionicons name="layers-outline" size={20} color="#E85D04" />
            <Text style={styles.infoLabel}>Versie</Text>
            <Text style={styles.infoWaarde}>{VERSIE}</Text>
          </View>
          <View style={styles.infoItemDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="code-slash-outline" size={20} color="#E85D04" />
            <Text style={styles.infoLabel}>Platform</Text>
            <Text style={styles.infoWaarde}>React Native</Text>
          </View>
          <View style={styles.infoItemDivider} />
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={20} color="#E85D04" />
            <Text style={styles.infoLabel}>Jaar</Text>
            <Text style={styles.infoWaarde}>2026</Text>
          </View>
        </View>
        <Text style={styles.beschrijving}>
          Toont schoolvakanties per regio en schooljaar 
        </Text>
      </View>

      {/* Functies */}
      <View style={styles.sectie}>
        <Text style={styles.sectieKop}>Functionaliteiten</Text>
        {[
          { icon: 'calendar', tekst: 'Schoolvakanties per regio en schooljaar' },
          { icon: 'timer', tekst: 'Countdown tot de volgende vakantie' },
          { icon: 'locate', tekst: 'Automatische regio via GPS' },
          { icon: 'save', tekst: 'Instellingen worden opgeslagen' },
          { icon: 'phone-landscape', tekst: 'Landscape-modus ondersteuning' },
          { icon: 'cloud-download', tekst: 'Live data van de Rijksoverheid' },
        ].map(({ icon, tekst }) => (
          <View key={icon} style={styles.functieRij}>
            <View style={styles.functieIconBox}>
              <Ionicons name={icon} size={16} color="#E85D04" />
            </View>
            <Text style={styles.functieTekst}>{tekst}</Text>
          </View>
        ))}
      </View>

     

      {/* Technologieën */}
      <View style={styles.sectie}>
        <Text style={styles.sectieKop}>Wat ik heb gebruikt</Text>
        <View style={styles.techGrid}>
          {[
            'React Native', 'Expo', 'React Navigation',
            'AsyncStorage', 'Expo Location', '@expo/vector-icons',
          ].map((tech) => (
            <View key={tech} style={styles.techBadge}>
              <Text style={styles.techTekst}>{tech}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.voetnoot}>
        SchoolVakantie app voor Schoolopdracht 
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

avatarImage: {
  width: 96,
  height: 96,
  borderRadius: 48,
  borderWidth: 3,
  borderColor: '#E85D04',
    },
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  contentLandscape: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
  devCard: {
    backgroundColor: '#1A1A2E',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2D2D44',
    width: '100%',
  },
  devCardLandscape: {
    width: '100%',
    flexDirection: 'row',
    gap: 20,
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarPlaceholder: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#2D2D44',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#E85D04',
  },
  avatarInitials: {
    fontSize: 40,
  },
  badgeOnline: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#1A1A2E',
  },
  devNaam: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  devRol: {
    color: '#E85D04',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
  },
  devBio: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  sectie: {
    backgroundColor: '#1A1A2E',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#2D2D44',
    width: '100%',
  },
  sectieKop: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
  },
  infoBalk: {
    flexDirection: 'row',
    backgroundColor: '#0F0F1A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  infoItemDivider: {
    width: 1,
    backgroundColor: '#2D2D44',
    marginHorizontal: 8,
  },
  infoLabel: {
    color: '#6B7280',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoWaarde: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  beschrijving: {
    color: '#9CA3AF',
    fontSize: 14,
    lineHeight: 20,
  },
  functieRij: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#1F1F35',
  },
  functieIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(232, 93, 4, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  functieTekst: {
    color: '#D1D5DB',
    fontSize: 14,
    flex: 1,
  },
  linkKaart: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F0F1A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  linkContent: {
    flex: 1,
  },
  linkTitel: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  linkUrl: {
    color: '#60A5FA',
    fontSize: 12,
  },
  bronTekst: {
    color: '#6B7280',
    fontSize: 12,
    lineHeight: 18,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  techBadge: {
    backgroundColor: '#0F0F1A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  techTekst: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '500',
  },
  voetnoot: {
    color: '#4B5563',
    textAlign: 'center',
    fontSize: 13,
    paddingBottom: 8,
  },
});