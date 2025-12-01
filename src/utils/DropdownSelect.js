import { StyleSheet } from "react-native";
import { Dropdown } from "react-native-element-dropdown";

export default function DropdownSelect({
    data = [],
    value,
    onChange,
    placeholder = "Seleccionar...",
    labelField = "label",
    valueField = "value",
    style,
}) {
    return (
        <Dropdown
            style={[styles.dropdown, style]}
            placeholder={placeholder}
            data={data}
            labelField={labelField}
            valueField={valueField}
            value={value}
            onChange={onChange}
        />
    );
}

const styles = StyleSheet.create({
    dropdown: {
        height: 50,
        borderColor: "#ccc",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 12,
    },
});
