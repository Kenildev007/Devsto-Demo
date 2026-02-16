import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, FlatList, StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { ArrowLeftIcon } from 'phosphor-react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import ProductCard from '../components/ProductCard';
import { useTheme } from '../context/ThemeContext';
import { fetchProductsByCategory } from '../services/api';

const { width } = Dimensions.get('window');

const ProductListing = ({ navigation, route }) => {
    const { slug, name } = route.params;
    const { colors } = useTheme();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        loadProducts();
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
        }).start();
    }, [slug]);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await fetchProductsByCategory(slug);
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            {/* Header */}
            <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={[styles.backBtn, { backgroundColor: colors.surface }]}
                >
                    <ArrowLeftIcon size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]}>{name}</Text>
                <View style={{ width: 40 }} />
            </Animated.View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={colors.accent} />
                </View>
            ) : (
                <FlatList
                    data={products.length % 2 !== 0 ? [...products, { empty: true, id: 'empty' }] : products}
                    renderItem={({ item, index }) =>
                        item.empty ? (
                            <View style={styles.gridItem} />
                        ) : (
                            <View style={styles.gridItem}>
                                <ProductCard
                                    product={item}
                                    index={index}
                                    horizontal={false}
                                    onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
                                />
                            </View>
                        )
                    }
                    keyExtractor={(item, index) => item.empty ? `empty-${index}` : item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={true}
                    columnWrapperStyle={styles.columnWrapper}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                                No products found in this category
                            </Text>
                        </View>
                    }
                />
            )}
        </ScreenWrapper>
    );
};

export default ProductListing;

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 12,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 8,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContainer: {
        padding: 16,
    },
    columnWrapper: {
        gap: 12,
    },
    gridItem: {
        flex: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 60,
    },
    emptyText: {
        fontSize: 16,
    },
});
