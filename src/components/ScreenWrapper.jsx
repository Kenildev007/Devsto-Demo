import React from 'react';
import { Dimensions, Platform, StatusBar, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { height } = Dimensions.get('window');

const ScreenWrapper = ({ style, children }) => {
    const { colors, isDark } = useTheme();
    let paddingTop = Platform.OS === 'ios' ? height * 0.06 : height * 0.05;

    return (
        <View style={[{ paddingTop, flex: 1, backgroundColor: colors.background }, style]}>
            <StatusBar
                barStyle={isDark ? 'light-content' : 'dark-content'}
                backgroundColor={colors.background}
            />
            {children}
        </View>
    )
}

export default ScreenWrapper;

const styles = StyleSheet.create({});