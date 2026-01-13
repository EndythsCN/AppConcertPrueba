import { Tabs } from "expo-router";
import {Ionicons } from '@expo/vector-icons';

export default function TabsLayaout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#1ee9df',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} color={color} size={24} />
          ),
        }}
      />

      <Tabs.Screen
        name="ajustes"
        options={{
          title: 'Lista Usuarios',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'people' : 'people-circle-outline'} color={color} size={24} />
          ),
        }}
      />
    </Tabs>

  );
}