import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { RootStackParamList } from "./src/types";
import First from "./pages/First";
import Welcome from "./pages/Welcome";
import Cad from "./pages/Cad";
import CadEnd from "./pages/CadEnd";
import Confirmacao from "./pages/Confirmacao";
import Home from "./pages/Home";
import Config from "./pages/Config";
import Transporte from "./pages/Transporte";
import MeusPedidos from "./pages/MeusPedidos";
import MotoristasProximos from "./pages/MotoristasProximos";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppRoutes() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#fff" },
        }}
      >
        <Stack.Screen name="First" component={First} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Config" component={Config} />
        <Stack.Screen name="Cad" component={Cad} />
        <Stack.Screen name="CadEnd" component={CadEnd} />
        <Stack.Screen name="Confirmacao" component={Confirmacao} />
        <Stack.Screen name="Transporte" component={Transporte} />
        <Stack.Screen name="MeusPedidos" component={MeusPedidos} />
        <Stack.Screen
          name="MotoristasProximos"
          component={MotoristasProximos}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
