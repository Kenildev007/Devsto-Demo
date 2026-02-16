import React, { useEffect, useRef } from 'react';
import { Animated, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const ProductCard = ({ product, onPress, index = 0, horizontal = true }) => {
    const { colors } = useTheme();
    const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 400,
                delay: index * 100,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 400,
                delay: index * 100,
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
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                        width: horizontal ? 160 : "100%",
                    },
                ]}
                onPress={onPress}
                activeOpacity={0.8}
            >
                <View style={styles.imageContainer}>
                    <Image
                        source={{ uri: product.thumbnail }}
                        style={styles.image}
                        resizeMode="cover"
                    />

                    <View style={[styles.discountBadge, { backgroundColor: colors.discount }]}>
                        <Text style={styles.discountText}>
                            -{product.discountPercentage}%
                        </Text>
                    </View>
                </View>

                <View style={styles.infoContainer}>
                    <Text
                        style={[styles.title, { color: colors.text }]}
                        numberOfLines={1}
                    >
                        {product.title}
                    </Text>

                    <View style={styles.priceRow}>
                        <Text style={[styles.price, { color: colors.accent }]}>
                            ${discountedPrice}
                        </Text>
                        <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                            ${product?.price.toFixed(2)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

export default ProductCard;

const styles = StyleSheet.create({
    container: {
        borderRadius: 14,
        overflow: 'hidden',
        borderWidth: 1,
        marginRight: 12,
        marginBottom: 12,
        height: 220,
    },
    imageContainer: {
        width: '100%',
        height: 140,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    discountBadge: {
        position: 'absolute',
        top: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    discountText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '700',
    },
    infoContainer: {
        padding: 10,
        gap: 4,
        flex: 1,
    },
    title: {
        fontSize: 13,
        fontWeight: '600',
        lineHeight: 18,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 'auto',
    },
    price: {
        fontSize: 15,
        fontWeight: '800',
    },
    originalPrice: {
        fontSize: 12,
        textDecorationLine: 'line-through',
    },
});
