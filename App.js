import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { loadSave, writeSave } from './src/utils/storage';
import { useGame } from './src/hooks/useGame';
import PlayScreen from './src/screens/PlayScreen';
import CityScreen from './src/screens/CityScreen';
import DailyScreen from './src/screens/DailyScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';
import GoalsScreen from './src/screens/GoalsScreen';

const TABS = [
  { key: 'play',  label: 'Play',  icon: '🎮' },
  { key: 'city',  label: 'City',  icon: '🏙️' },
  { key: 'daily', label: 'Daily', icon: '📅' },
  { key: 'ranks', label: 'Ranks', icon: '🏆' },
  { key: 'goals', label: 'Goals', icon: '⭐' },
];

export default function App() {
  const [save, setSave] = useState(null);
  const [activeTab, setActiveTab] = useState('play');
  const saveRef = useRef(null);

  useEffect(() => {
    loadSave().then(data => {
      setSave(data);
      saveRef.current = data;
    });
  }, []);

  const writeTimer = useRef(null);
  const onSaveUpdate = useCallback((updater) => {
    setSave(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveRef.current = next;
      clearTimeout(writeTimer.current);
      writeTimer.current = setTimeout(() => writeSave(saveRef.current), 600);
      return next;
    });
  }, []);

  const game = useGame(save ?? {}, onSaveUpdate);

  const started = useRef(false);
  useEffect(() => {
    if (save && !started.current) {
      started.current = true;
      game.startNew();
    }
  }, [save]);

  if (!save) {
    return (
      <View style={styles.loading}>
        <StatusBar style="light" />
        <View style={styles.logoTile}>
          <Text style={styles.logoN}>N</Text>
        </View>
        <Text style={styles.loadingText}>NumBlast</Text>
        <Text style={styles.loadingSub}>Loading...</Text>
      </View>
    );
  }

  function handleStartDaily() {
    game.startDaily();
    setActiveTab('play');
  }

  function renderScreen() {
    switch (activeTab) {
      case 'play':  return <PlayScreen game={game} save={save} />;
      case 'city':  return <CityScreen save={save} onPlay={() => setActiveTab('play')} />;
      case 'daily': return <DailyScreen save={save} onStartDaily={handleStartDaily} />;
      case 'ranks': return <LeaderboardScreen save={save} />;
      case 'goals': return <GoalsScreen save={save} />;
      default:      return null;
    }
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" backgroundColor="#0c0c14" />
      <View style={styles.root}>
        <View style={styles.content}>{renderScreen()}</View>
        <SafeAreaView edges={['bottom']} style={styles.tabBar}>
          {TABS.map(tab => {
            const active = activeTab === tab.key;
            const hasDot = tab.key === 'daily' && !save.dailyDone;
            return (
              <Pressable
                key={tab.key}
                style={styles.tabItem}
                onPress={() => setActiveTab(tab.key)}
              >
                <View style={styles.tabIconWrap}>
                  <Text style={[styles.tabIcon, active && styles.tabIconActive]}>
                    {tab.icon}
                  </Text>
                  {hasDot && <View style={styles.dot} />}
                </View>
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#0c0c14',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  logoTile: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#534AB7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoN: { fontSize: 36, fontWeight: '900', color: '#a89ff8' },
  loadingText: { fontSize: 28, fontWeight: '900', color: '#fff', letterSpacing: 2 },
  loadingSub: { fontSize: 13, color: 'rgba(255,255,255,0.3)' },
  root: { flex: 1, backgroundColor: '#0c0c14' },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#13131f',
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(255,255,255,0.07)',
    paddingTop: 6,
    paddingBottom: Platform.OS === 'ios' ? 4 : 6,
  },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 2 },
  tabIconWrap: { position: 'relative' },
  tabIcon: { fontSize: 20, opacity: 0.4 },
  tabIconActive: { opacity: 1 },
  dot: {
    position: 'absolute',
    top: -1, right: -3,
    width: 7, height: 7,
    borderRadius: 4,
    backgroundColor: '#D85A30',
    borderWidth: 1.5,
    borderColor: '#13131f',
  },
  tabLabel: { fontSize: 10, fontWeight: '500', color: 'rgba(255,255,255,0.3)', marginTop: 2 },
  tabLabelActive: { color: '#a89ff8', fontWeight: '700' },
});
