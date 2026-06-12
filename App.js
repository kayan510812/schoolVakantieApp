import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import AboutScreen from './src/apps/About';
import CountdownScreen from './src/apps/CountdownScreen';
import OverzichtScreen from './src/apps/Home';
import SettingsScreen from './src/apps/SettingsScreen';
import { AppContext } from './src/states/AppContext';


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
    tabBarIcon: ({ focused }) => {
      let iconName;

      if (route.name === 'Overzicht') {
        iconName = focused ? 'calendar' : 'calendar-outline';
      } else if (route.name === 'Countdown') {
        iconName = focused ? 'timer' : 'timer-outline';
      } else if (route.name === 'Instellingen') {
        iconName = focused ? 'settings' : 'settings-outline';
      } else if (route.name === 'Over') {
        iconName = focused
          ? 'information-circle'
          : 'information-circle-outline';
      }

      return (
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: focused ? '#E85D04' : 'transparent',
            shadowColor: '#E85D04',
            shadowOpacity: focused ? 0.4 : 0,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 0 },
            elevation: focused ? 8 : 0,
          }}
        >
          <Ionicons
            name={iconName}
            size={24}
            color={focused ? '#fff' : '#9CA3AF'}
          />
        </View>
      );
    },

    tabBarButton: (props) => (
      <Pressable
        {...props}
        android_ripple={{
          color: 'rgba(232,93,4,0.25)',
          borderless: true,
        }}
        style={({ pressed }) => [
          props.style,
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.92 : 1 }],
          },
        ]}
      />
    ),

    tabBarShowLabel: false,

    tabBarStyle: {
      position: 'absolute',
      left: 24,
      right: 24,
      bottom: 24,
      height: 72,
      backgroundColor: 'rgba(17,24,39,0.45)',
      borderRadius: 36,
      borderTopWidth: 0,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.15)',
      elevation: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 12,
    },

tabBarItemStyle: {
  justifyContent: 'center',
  alignItems: 'center',
  paddingTop: 15,
},
    headerStyle: {
      backgroundColor: '#1A1A2E',
    },

    headerTintColor: '#FFFFFF',

    headerTitleStyle: {
      fontWeight: '700',
      fontSize: 18,
    },

    headerRight: () => <RegioLabel regio={regio} />,
  })}
>
  <Tab.Screen
    name="Overzicht"
    component={OverzichtScreen}
    options={{ title: 'Vakanties' }}
  />

  <Tab.Screen
    name="Countdown"
    component={CountdownScreen}
    options={{ title: 'Aankomende' }}
  />

  <Tab.Screen
    name="Instellingen"
    component={SettingsScreen}
    options={{ title: 'Instellingen' }}
  />

  <Tab.Screen
    name="Over"
    component={AboutScreen}
    options={{
      title: 'Over de app',
      headerRight: () => null,
    }}
  />
</Tab.Navigator>
      </NavigationContainer>
    </AppContext.Provider>
  );
}

function RegioLabel({ regio }) {
  const labels = {
    noord: 'Noord',
    midden: 'Midden',
    zuid: 'Zuid',
  };

  return (
    <View
      style={{
        marginRight: 16,
        backgroundColor: '#E85D04',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
      }}
    >
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: 12 }}>
        {labels[regio] || regio}
      </Text>
    </View>
  );
}