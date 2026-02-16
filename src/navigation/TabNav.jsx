import { Platform, StyleSheet } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Products from '../screens/Products';
import { BagIcon, HouseSimpleIcon } from 'phosphor-react-native';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

const TabNav = () => {
    const { colors } = useTheme();
    const IsIOS = Platform.OS === 'ios' ? true : false;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    borderTopWidth: 1,
                    paddingBottom: IsIOS ? 10 : 0,
                    paddingTop: 6,
                    height: IsIOS ? 75 : 80,
                },
                tabBarActiveTintColor: colors.accent,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Home"
                component={Home}
                options={{
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ color }) => <HouseSimpleIcon color={color} size={24} />,
                }}
            />
            <Tab.Screen
                name="Products"
                component={Products}
                options={{
                    tabBarLabel: 'Products',
                    tabBarIcon: ({ color }) => <BagIcon color={color} size={24} />,
                }}
            />
        </Tab.Navigator>
    );
};

export default TabNav;

const styles = StyleSheet.create({});