// src/components/CustomButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function CustomButton({ title, onPress, outlined = false }) {
    return (
        <TouchableOpacity
            style={[styles.button, outlined && styles.outlinedButton]}
            onPress={onPress}
        >
            <Text style={[styles.text, outlined && styles.outlinedText]}>
                {title}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: "80%",
        backgroundColor: "#006D84",
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        marginVertical: 8,
    },
    outlinedButton: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#006D84",
    },
    text: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    outlinedText: {
        color: "#006D84",
    },
});
