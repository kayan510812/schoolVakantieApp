import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import AboutScreen from './src/apps/About';
import { AppContext } from './src/states/AppContext';
// import HomeScreen from './screens/HomeScreen';
import CountdownScreen from './src/apps/CountdownScreen';
import OverzichtScreen from './src/apps/Home';
import SettingsScreen from './src/apps/SettingsScreen';


const Tab = createBottomTabNavigator();

const CURRENT_YEAR = new Date().getFullYear();
export default function App() {
    const [regio, setRegio]
     = useState('midden');
    const [schooljaar, setSchooljaar] = useState('2025-2026');
    const [vakanties, setVakanties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSettings();

    },[]);

    useEffect(() => {
        fetchVakanties();
    }, [schooljaar])

    const loadSettings = async () => {
        try {
            const savedRegio = await AsyncStorage.getItem('regio');
            const savedSchooljaar = await AsyncStorage.getItem('schooljaar');
            if (savedRegio) setRegio(savedRegio);
            if (savedSchooljaar) setSchooljaar(savedSchooljaar);
        } catch (e) {
            console.error('fout bij laden van instellingen', e);
        }
    };

    const saveSettings = async (newRegio, newSchooljaar) => {
        try {
            await AsyncStorage.setItem('regio', newRegio);
            await AsyncStorage.setItem('schooljaar', newSchooljaar);            
        } catch (e) {
            console.error('fout bij opslaan van instellingen', e);
        }
    };
      console.log('schooljaar', schooljaar)
   const fetchVakanties = async () => {
  setLoading(true);

  try {
    const url = `https://opendata.rijksoverheid.nl/v1/infotypes/schoolholidays/schoolyear/${schooljaar}`;

    console.log('url', url);

    const response = await fetch(url);
    const text = await response.text();

    console.log('status', response.status);
    console.log('response eerste stuk', text.substring(0, 300));

    const data = JSON.parse(text);

    const vacations =
      data.content?.vacations ||
      data.content?.[0]?.vacations ||
      data.vacations ||
      [];

    console.log('gevonden vakanties:', vacations.length);

    setVakanties(vacations);
  } catch (e) {
    console.log('Fout bij ophalen vakanties', e);
    setVakanties([]);
  } finally {
    setLoading(false);
  }
};

const updateRegio = (newRegio) => {
  setRegio(newRegio);
  saveSettings(newRegio, schooljaar);
};

const updateSchooljaar = (newJaar) => {
  setSchooljaar(newJaar);
  saveSettings(regio, newJaar);
};

  return (
    <AppContext.Provider value={{ regio, schooljaar, vakanties, loading, updateRegio, updateSchooljaar, fetchVakanties }}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Overzicht') iconName = focused ? 'calendar' : 'calendar-outline';
              else if (route.name === 'Countdown') iconName = focused ? 'timer' : 'timer-outline';
              else if (route.name === 'Instellingen') iconName = focused ? 'settings' : 'settings-outline';
              else if (route.name === 'Over') iconName = focused ? 'information-circle' : 'information-circle-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#E85D04',
            tabBarInactiveTintColor: '#6B7280',
            tabBarStyle: {
              backgroundColor: '#1A1A2E',
              borderTopColor: '#2D2D44',
              paddingBottom: 5,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
            },
            headerStyle: {
              backgroundColor: '#1A1A2E',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: '700',
              fontSize: 18,
            },
            headerRight: () => (
              <RegioLabel regio={regio} />
            ),
          })}
        >
          <Tab.Screen name="Overzicht" component={OverzichtScreen} options={{ title: 'Vakanties' }} />
          <Tab.Screen name="Countdown" component={CountdownScreen} options={{ title: 'Aftellen' }} />
          <Tab.Screen name="Instellingen" component={SettingsScreen} options={{ title: 'Instellingen' }} />
          <Tab.Screen name="Over" component={AboutScreen} options={{ title: 'Over de app', headerRight: () => null }} />
        </Tab.Navigator>
      </NavigationContainer>
    </AppContext.Provider>
  );
}
 
function RegioLabel({ regio }) {
  const { Text, View } = require('react-native');
  const labels = { noord: 'Noord', midden: 'Midden', zuid: 'Zuid' };
  return (
    <View style={{ marginRight: 16, backgroundColor: '#E85D04', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>{labels[regio] || regio}</Text>
    </View>
  );
}

