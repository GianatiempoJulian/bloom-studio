import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import AppointmentListScreen from "../features/appointments/screens/AppointmentListScreen";
import CreateAppointmentScreen from "../features/appointments/screens/CreateAppointmentScreen";

const Stack = createNativeStackNavigator();

const linking = {
  prefixes: ['http://localhost:8081/']
};

function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="turnos" component={AppointmentListScreen} />
      <Stack.Screen name="crear" component={CreateAppointmentScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer linking={linking}>
      <RootStack/>
    </NavigationContainer>
  );
}
