import { StyleSheet, View, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';

export default function AppointmentListScreen() {
  const navigation = useNavigation();
  return (
    <View style={styles.mainContainer}>
      <Image
        style={styles.logo}
        source={{
          uri: 'https://reactnative.dev/img/tiny_logo.png',
        }}
      />
      <View style={styles.buttonsContainer}>
        <Button style={styles.createBtn} onPress={() => navigation.navigate('crear')}>
          +
          Crear Turno
        </Button>
        <Button style={styles.datePicker}>
          <Text> 03/11/2025 </Text>
        </Button>
      </View>
      <View style={styles.clientsContainer}>
        <Button style={styles.client} onPressIn={() => navigation.navigate('crear')}>
          <View style={styles.clientMainInfo}>
            <Text style={styles.clientName}>Cami</Text>
            <Text style={styles.serviceName}>Uñas</Text>
          </View>
          <View style={styles.clientAppointmentInfo}>
            <Text>03/11</Text>
            <Text>10:00hs</Text>
          </View>
        </Button>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
    gap: 20,
    alignItems: "center"
  },
  logo: {
    width: 150,
    height: 80,
    resizeMode: "contain"
  },
  buttonsContainer: {
    flexDirection: "row",
    width: "100%",
    gap: 8
  },
  createBtn: {
    padding: 16,
    width: "39%",
    height: 130,
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 15,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center"
  },
  datePicker: {
    padding: 16,
    width: "59%",
    height: 130,
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 15,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center"
  },
  clientsContainer: {
    alignItems: "center",
    gap: 15,
    width: "100%",
  },
  client: {
    justifyContent: "center",
    width: "100%",
    height: 70,
    borderWidth: 1,
    borderColor: "grey",
    borderRadius: 15,
    backgroundColor: "transparent",
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  clientMainInfo: {
    gap: 5,
    flex: 3
  },
  clientName: {
    fontSize: 20,
    color: "black",
    fontWeight: "bold"
  },
  serviceName: {
    color: "#36454F"
  },
  clientAppointmentInfo: {
    alignItems: "flex-end",
    gap: 5,
    flex: 7,
    alignItems: "flex-end",
  }
});
