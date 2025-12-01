import { useState, useEffect } from "react";
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Button } from 'react-native';
import DropdownSelect from "../../../utils/DropdownSelect";
import DateTimePicker from '@react-native-community/datetimepicker';

export default function CreateAppointmentScreen() {
    const [name, onChangeName] = useState([]);

    const [services, setServices] = useState([]);
    const [selectedService, setSelectedService] = useState(null);

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);


    const onChangeDate = (event, date) => {
        setShowDatePicker(false);
        if (date) setSelectedDate(date);
    };

    const onChangeTime = (event, time) => {
        setShowTimePicker(false);
        if (time) setSelectedTime(time);
    };

    const showMode = (currentMode) => {
        setShow(true);
        setMode(currentMode);
    };

    const showDatepicker = () => {
        showMode('date');
    };

    const showTimepicker = () => {
        showMode('time');
    };


    useEffect(() => {
        fetch("https://rickandmortyapi.com/api/character")
            .then((r) => r.json())
            .then((data) =>
                setServices(
                    data.results.map((item) => ({
                        label: item.name,
                        value: item.id,
                    }))
                )
            );
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.formContainer}>
                <View style={styles.inputContainer}>
                    <Text style={styles.inputText}>
                        Nombre del cliente
                    </Text>
                    <TextInput
                        style={styles.inputField}
                        onChangeText={onChangeName}
                        value={name}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.inputText}>
                        Servicio
                    </Text>
                    <DropdownSelect
                        style={styles.inputContainer}
                        data={services}
                        value={selectedService}
                        onChange={setSelectedService}
                        placeholder="Elegí un servicio"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.inputText}>
                        Dia del turno
                    </Text>
                    <Button title="Elegir fecha del turno" onPress={() => setShowDatePicker(true)} />
                    {showDatePicker && (
                        <DateTimePicker
                            value={selectedDate}
                            mode="date"
                            onChange={onChangeDate}
                        />
                    )}
                    <Text style={styles.selectedInputText}>Fecha seleccionada: {selectedDate.toLocaleDateString()}</Text>
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.inputText}>
                        Horario del turno
                    </Text>
                    <Button title="Elegir horario del turno" onPress={() => setShowTimePicker(true)} />
                    {showTimePicker && (
                        <DateTimePicker
                            value={selectedTime}
                            mode="time"
                            is24Hour={true}
                            onChange={onChangeTime}
                        />
                    )}
                    <Text style={styles.selectedInputText}>Hora seleccionada: {selectedTime.toLocaleTimeString()}</Text>
                </View>
                <TouchableOpacity style={styles.saveBtn}>
                    <Text style={styles.saveBtnText}>Guardar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        height: "100%",
        padding: 16,
        backgroundColor: "#fff",
    },
    formContainer: {
        padding: 16,
        gap: 30
    },
    inputContainer: {
        gap: 10
    },
    inputText: {
        fontSize: 15,
        color: "black",
        fontWeight: "bold"
    },
    selectedInputText: {
        fontSize: 15,
        color: "#899499",
        fontWeight: "bold"
    },
    inputField: {
        height: 50,
        borderColor: "#ccc",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    saveBtn: {
        padding: 16,
        width: "100%",
        height: 50,
        backgroundColor: "black",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center"
    },
    saveBtnText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold"
    }
});