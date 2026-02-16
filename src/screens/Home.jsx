import { ActivityIndicator, Animated, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import ScreenWrapper from '../components/ScreenWrapper';
import { BellIcon, MoonIcon, ShoppingCartIcon, SunIcon } from 'phosphor-react-native';
import HeadingTypo from '../components/HeadingTypo';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import { useTheme } from '../context/ThemeContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { fetchProducts, fetchCategories } from '../services/api';

const AnimatedSection = ({ children, delay = 0 }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(25)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 450,
                delay,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 450,
                delay,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            {children}
        </Animated.View>
    );
};

const Home = ({ navigation }) => {
    const { colors, isDark, toggleTheme } = useTheme();
    const { recentlyViewed } = useRecentlyViewed();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const productsData = await fetchProducts(10);
            setProducts(productsData);

            const categoriesData = await fetchCategories();
            setCategories(categoriesData);

        } catch (error) {
            console.error('Error loading home data:', error);
        } finally {
            setLoading(false);
        }
    };


    if (loading) {
        return (
            <ScreenWrapper>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={colors.accent} />
                </View>
            </ScreenWrapper>
        );
    }

    return (
        <ScreenWrapper>
            <ScrollView
                contentContainerStyle={[styles.container]}
                showsVerticalScrollIndicator={false}
            >
                {/* Dashboard Bar */}
                <AnimatedSection delay={0}>
                    <View style={styles.dashboardBarContainer}>
                        <Image style={styles.dashboardBar} source={require('../assets/images/defaultAvatar.png')} />

                        <View style={styles.infoContainer}>
                            <View>
                                <Text style={[styles.welcomeText, { color: colors.textSecondary }]}>Welcome,</Text>
                                <Text style={[styles.nameText, { color: colors.text }]}>Kenil Gorasiya</Text>
                            </View>

                            <View style={styles.btnContainer}>
                                <TouchableOpacity onPress={toggleTheme}>
                                    <View style={[styles.btnIcon, { backgroundColor: colors.surface }]}>
                                        {isDark ? (
                                            <SunIcon size={22} color={colors.text} />
                                        ) : (
                                            <MoonIcon size={22} color={colors.text} />
                                        )}
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <View style={[styles.btnIcon, { backgroundColor: colors.surface }]}>
                                        <BellIcon size={22} color={colors.text} />
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity>
                                    <View style={[styles.btnIcon, { backgroundColor: colors.surface }]}>
                                        <ShoppingCartIcon size={22} color={colors.text} />
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </AnimatedSection>

                {/* Categories Section */}
                <AnimatedSection delay={100}>
                    <HeadingTypo title="Categories" />
                    <FlatList
                        data={categories}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.slug}
                        contentContainerStyle={styles.horizontalList}
                        renderItem={({ item, index }) => (
                            <CategoryCard
                                category={item}
                                index={index}
                                onPress={() =>
                                    navigation.navigate('ProductListing', {
                                        slug: item.slug,
                                        name: item.name,
                                    })
                                }
                            />
                        )}
                    />
                </AnimatedSection>

                {/* Products Section */}
                <AnimatedSection delay={300}>
                    <HeadingTypo
                        title="Products"
                        actionText="View All"
                        onPress={() => navigation.navigate('Products')}
                    />
                    <FlatList
                        data={products}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => item.id.toString()}
                        contentContainerStyle={styles.horizontalList}
                        renderItem={({ item, index }) => (
                            <ProductCard
                                product={item}
                                index={index}
                                onPress={() =>
                                    navigation.navigate('ProductDetail', {
                                        productId: item.id,
                                    })
                                }
                            />
                        )}
                    />
                </AnimatedSection>

                {/* Recently Viewed Section */}
                {recentlyViewed.length > 0 && (
                    <AnimatedSection delay={200}>
                        <HeadingTypo title="Recently Viewed" />
                        <FlatList
                            data={recentlyViewed}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            keyExtractor={(item) => `recent-${item.id}`}
                            contentContainerStyle={styles.horizontalList}
                            renderItem={({ item, index }) => (
                                <ProductCard
                                    product={item}
                                    index={index}
                                    onPress={() =>
                                        navigation.navigate('ProductDetail', {
                                            productId: item.id,
                                        })
                                    }
                                />
                            )}
                        />
                    </AnimatedSection>
                )}


            </ScrollView>
        </ScreenWrapper>
    )
}

export default Home;

const styles = StyleSheet.create({
    container: {
        padding: 16,
        flexGrow: 1,
        gap: 16,
    },
    dashboardBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    dashboardBar: {
        width: 40,
        height: 40,
        borderRadius: 40,
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
    },
    welcomeText: {
        fontSize: 14,
    },
    nameText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    btnContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    btnIcon: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: 8,
        borderRadius: 24,
    },
    horizontalList: {
        paddingTop: 10,
        paddingBottom: 4,
    },
    categoriesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    categoryText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});
