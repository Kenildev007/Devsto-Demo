import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const HeadingTypo = ({ title, actionText, onPress }) => {
    const { colors } = useTheme();

    return (
        <View style={styles.container}>
            <Text style={[styles.categoryText, { color: colors.text }]}>{title}</Text>
            {actionText && onPress && (
                <TouchableOpacity onPress={onPress}>
                    <Text style={[styles.actionText, { color: colors.accent }]}>{actionText}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

export default HeadingTypo;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    categoryText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
    },
});