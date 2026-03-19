import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarStyle: {
        backgroundColor: "#1e293d",
        height: 100,
      },
      tabBarLabelStyle: {
        fontSize: 14,
        fontWeight: 'bold',
      },
      headerShown: true,
      tabBarActiveTintColor: '#3b82f6', // Cor da aba selecionada (Azul)
      tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Seja-bem vindo ao meu aplicativo",
          tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color={color} />
        }}
      />

      <Tabs.Screen
        name="coracao"
        options={{
          title: "Amores amor amar",
          tabBarIcon: ({ color }) => <AntDesign name="heart" size={24} color={color} />
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
          tabBarBadge: 10,
        }}
      />
    </Tabs>
  );
}