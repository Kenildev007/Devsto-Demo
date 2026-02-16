import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View, } from 'react-native';
import { ArrowLeftIcon, StarIcon } from 'phosphor-react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import { fetchProductById } from '../services/api';

const { width } = Dimensions.get('window');

const FadeInView = ({ children, delay = 0, style }) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 500,
                delay,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 500,
                delay,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <Animated.View style={[{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }, style]}>
            {children}
        </Animated.View>
    );
};

const ProductDetail = ({ navigation, route }) => {
    const { productId } = route.params;
    const { colors } = useTheme();
    const { addRecentlyViewed } = useRecentlyViewed();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const discountedPrice = (product?.price * (1 - product?.discountPercentage / 100)).toFixed(2);

    useEffect(() => {
        loadProduct();
    }, [productId]);

    const loadProduct = async () => {
        try {
            setLoading(true);
            const data = await fetchProductById(productId);
            setProduct(data);
            addRecentlyViewed({
                id: data.id,
                title: data.title,
                price: data.price,
                discountPercentage: data.discountPercentage,
                thumbnail: data.thumbnail,
            });
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <StarIcon
                    key={i}
                    size={16}
                    weight={i <= Math.round(rating) ? 'fill' : 'regular'}
                    color={i <= Math.round(rating) ? '#FFB800' : colors.textSecondary}
                />
            );
        }
        return stars;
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

    if (!product) return null;


    return (
        <ScreenWrapper>

            {/* Header */}
            <FadeInView delay={0} style={[styles.header, { borderBottomColor: colors.border }]}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={[styles.backBtn, { backgroundColor: colors.surface }]}
                >
                    <ArrowLeftIcon size={22} color={colors.text} />
                </TouchableOpacity>
                <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
                    {product.title}
                </Text>
                <View style={{ width: 40 }} />
            </FadeInView>

            <ScrollView
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >

                {/* Image */}
                <FadeInView delay={100}>
                    <ScrollView
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={(e) => {
                            const index = Math.round(e.nativeEvent.contentOffset.x / width);
                            setActiveImageIndex(index);
                        }}
                    >
                        {product.images.map((img, idx) => (
                            <Image
                                key={idx}
                                source={{ uri: img }}
                                style={[styles.productImage, { backgroundColor: colors.surface }]}
                                resizeMode="contain"
                            />
                        ))}
                    </ScrollView>

                    {/* Image Dots */}

                    {product.images?.length > 1 && (
                        <View style={styles.dotsContainer}>
                            {product.images.map((_, index) => {
                                const isActive = index === activeImageIndex;

                                return (
                                    <View
                                        key={index}
                                        style={[
                                            styles.dot,
                                            { backgroundColor: isActive ? colors.accent : colors.border }
                                        ]}
                                    />
                                );
                            })}
                        </View>
                    )}


                </FadeInView>

                {/* Product Info containre */}
                <FadeInView delay={200} style={[styles.infoSection, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.productTitle, { color: colors.text }]}>
                        {product.title}
                    </Text>

                    {product.brand && (
                        <Text style={[styles.brand, { color: colors.textSecondary }]}>
                            by {product.brand}
                        </Text>
                    )}

                    {/* Rating */}
                    <View style={styles.ratingRow}>
                        <View style={styles.starsRow}>{renderStars(product.rating)}</View>
                        <Text style={[styles.ratingText, { color: colors.textSecondary }]}>
                            {product.rating.toFixed(1)}
                        </Text>
                    </View>

                    {/* Price */}
                    <View style={styles.priceSection}>
                        <Text style={[styles.currentPrice, { color: colors.accent }]}>
                            ${discountedPrice}
                        </Text>

                        <>
                            <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                                ${product.price.toFixed(2)}
                            </Text>
                            <View style={[styles.discountBadge, { backgroundColor: colors.discount }]}>
                                <Text style={styles.discountBadgeText}>
                                    -{product.discountPercentage}%
                                </Text>
                            </View>
                        </>
                    </View>
                </FadeInView>

                {/* Description */}
                <FadeInView delay={300} style={[styles.section, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
                    <Text style={[styles.description, { color: colors.textSecondary }]}>
                        {product.description}
                    </Text>
                </FadeInView>

                {/* Details */}
                <FadeInView delay={400} style={[styles.section, { backgroundColor: colors.surface }]}>
                    <Text style={[styles.sectionTitle, { color: colors.text }]}>Details</Text>

                    <View style={styles.detailRow}>
                        <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Stock</Text>
                        <Text style={[styles.detailValue, { color: product.stock > 10 ? '#22C55E' : colors.discount }]}>
                            {product.availabilityStatus} ({product.stock})
                        </Text>
                    </View>

                    <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
                        <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Warranty</Text>
                        <Text style={[styles.detailValue, { color: colors.text }]}>
                            {product.warrantyInformation}
                        </Text>
                    </View>

                    <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
                        <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Shipping</Text>
                        <Text style={[styles.detailValue, { color: colors.text }]}>
                            {product.shippingInformation}
                        </Text>
                    </View>

                    <View style={[styles.detailRow, { borderTopWidth: 1, borderTopColor: colors.border }]}>
                        <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Return Policy</Text>
                        <Text style={[styles.detailValue, { color: colors.text }]}>
                            {product.returnPolicy}
                        </Text>
                    </View>
                </FadeInView>

                {/* Reviews */}
                {product.reviews && product.reviews.length > 0 && (
                    <FadeInView delay={500} style={[styles.section, { backgroundColor: colors.surface, marginBottom: 30 }]}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>
                            Reviews ({product.reviews.length})
                        </Text>

                        {product.reviews.map((review, idx) => (
                            <View
                                key={idx}
                                style={[
                                    styles.reviewCard,
                                    {
                                        backgroundColor: colors.background,
                                        borderColor: colors.border,
                                    },
                                ]}
                            >
                                <View style={styles.reviewHeader}>
                                    <Text style={[styles.reviewerName, { color: colors.text }]}>
                                        {review.reviewerName}
                                    </Text>
                                    <View style={styles.starsRow}>
                                        {renderStars(review.rating)}
                                    </View>
                                </View>
                                <Text style={[styles.reviewComment, { color: colors.textSecondary }]}>
                                    {review.comment}
                                </Text>
                            </View>
                        ))}
                    </FadeInView>
                )}
            </ScrollView>
        </ScreenWrapper>
    );
};

export default ProductDetail;

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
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
        fontSize: 16,
        fontWeight: '600',
        flex: 1,
        textAlign: 'center',
        marginHorizontal: 8,
    },
    productImage: {
        width: width,
        height: 300,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 12,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    infoSection: {
        padding: 16,
        marginHorizontal: 16,
        marginTop: 12,
        borderRadius: 16,
        gap: 8,
    },
    productTitle: {
        fontSize: 22,
        fontWeight: '700',
    },
    brand: {
        fontSize: 14,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    starsRow: {
        flexDirection: 'row',
        gap: 2,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '500',
    },
    priceSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 4,
    },
    currentPrice: {
        fontSize: 26,
        fontWeight: '800',
    },
    originalPrice: {
        fontSize: 16,
        textDecorationLine: 'line-through',
    },
    discountBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
    },
    discountBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
    },
    section: {
        padding: 16,
        marginHorizontal: 16,
        marginTop: 12,
        borderRadius: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 10,
    },
    description: {
        fontSize: 14,
        lineHeight: 22,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    detailLabel: {
        fontSize: 14,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '600',
    },
    reviewCard: {
        padding: 12,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    reviewerName: {
        fontSize: 14,
        fontWeight: '600',
    },
    reviewComment: {
        fontSize: 13,
        lineHeight: 19,
    },
});
