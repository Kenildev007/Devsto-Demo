import { ActivityIndicator, FlatList, StyleSheet, View, Text } from 'react-native';
import React, { useEffect, useState } from 'react';
import ScreenWrapper from '../components/ScreenWrapper';
import ProductCard from '../components/ProductCard';
import HeadingTypo from '../components/HeadingTypo';
import { useTheme } from '../context/ThemeContext';
import { fetchAllProducts } from '../services/api';

const Products = ({ navigation }) => {
    const { colors } = useTheme();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await fetchAllProducts();
            setProducts(data);
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderProduct = ({ item, index }) => (
        <View style={styles.gridItem}>
            <ProductCard
                product={item}
                index={index}
                horizontal={false}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.headerContainer}>
                <HeadingTypo title="All Products" />
            </View>

            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={colors.accent} />
                </View>
            ) : (
                <FlatList
                    data={products}
                    renderItem={renderProduct}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.listContainer}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={styles.columnWrapper}
                />
            )}
        </ScreenWrapper>
    );
};

export default Products;

const styles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 16,
        paddingBottom: 8,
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
});