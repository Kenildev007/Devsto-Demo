import React, { cloneElement, useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const CATEGORY_ICONS = {
    'beauty': '💄',
    'fragrances': '🧴',
    'furniture': '🪑',
    'groceries': '🛒',
    'home-decoration': '🏠',
    'kitchen-accessories': '🍳',
    'laptops': '💻',
    'mens-shirts': '👔',
    'mens-shoes': '👟',
    'mens-watches': '⌚',
    'mobile-accessories': '📱',
    'motorcycle': '🏍️',
    'skin-care': '🧖',
    'smartphones': '📲',
    'sports-accessories': '⚽',
    'sunglasses': '🕶️',
    'tablets': '📱',
    'tops': '👚',
    'vehicle': '🚗',
    'womens-bags': '👜',
    'womens-dresses': '👗',
    'womens-jewellery': '💎',
    'womens-shoes': '👠',
    'womens-watches': '⌚',
};

const CategoryCard = ({ category, onPress, index = 0 }) => {
    // console.log(category);
    const { colors } = useTheme();
    const icon = CATEGORY_ICONS[category.slug];
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(15)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 350,
                delay: index * 80,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 350,
                delay: index * 80,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <TouchableOpacity
                style={[
                    styles.container,
                    {
                        backgroundColor: colors.accentLight,
                        borderColor: colors.border,
                    },
                ]}
                onPress={onPress}
                activeOpacity={0.7}
            >
                <Text style={styles.icon}>{icon}</Text>
                <Text
                    style={[styles.name, { color: colors.text }]}
                    numberOfLines={1}
                >
                    {category.name}
                </Text>
            </TouchableOpacity>
        </Animated.View>
    );
};

export default CategoryCard;

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        marginRight: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        borderWidth: 1,
    },
    icon: {
        fontSize: 18,
    },
    name: {
        fontSize: 13,
        fontWeight: '600',
    },
});
