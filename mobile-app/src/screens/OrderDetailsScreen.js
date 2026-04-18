import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    SafeAreaView,
    TouchableOpacity,
    Alert,
    Linking,
    Platform,
} from 'react-native';
import { orderAPI } from '../services/api';
import { COLORS, FONTS, SPACING, SHADOWS, getStatusTheme } from '../theme';

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

// ─── Small reusable pieces ────────────────────────────────────────────────────

const InfoRow = ({ label, value }) => (
    <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
    </View>
);

const SectionCard = ({ title, children }) => (
    <View style={styles.card}>
        <Text style={styles.cardTitle}>{title}</Text>
        {children}
    </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

const OrderDetailsScreen = ({ route, navigation }) => {
    const { orderId } = route.params;
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadOrderDetails();
    }, [orderId]);

    const loadOrderDetails = async () => {
        try {
            setError(null);
            setLoading(true);
            const response = await orderAPI.getOrderById(orderId);
            if (response.success) {
                setOrder(response.data);
            }
        } catch (err) {
            setError(err.message || 'Failed to load order details.');
        } finally {
            setLoading(false);
        }
    };

    const handleCallSupport = () => {
        if (!order?.customer_phone) return;
        Linking.openURL(`tel:${order.customer_phone}`).catch(() =>
            Alert.alert('Error', 'Unable to open the phone dialer.')
        );
    };

    const handleReorder = () => {
        Alert.alert(
            'Reorder',
            'Would you like to place this order again?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Place Order',
                    onPress: () => Alert.alert('Success 🎉', 'Your order has been placed!'),
                },
            ]
        );
    };

    // ── Loading ───────────────────────────────────────────────────────────────
    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Fetching order…</Text>
            </View>
        );
    }

    // ── Error ─────────────────────────────────────────────────────────────────
    if (error || !order) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorIcon}>⚠️</Text>
                <Text style={styles.errorTitle}>
                    {error || 'Order not found'}
                </Text>
                <TouchableOpacity style={styles.retryBtn} onPress={loadOrderDetails}>
                    <Text style={styles.retryBtnText}>Try Again</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const statusTheme = getStatusTheme(order.status);
    const subtotal = parseFloat(order.total_price) * 0.85;
    const deliveryFee = parseFloat(order.total_price) * 0.10;
    const tax = parseFloat(order.total_price) * 0.05;
    const total = parseFloat(order.total_price);

    // ── Render ────────────────────────────────────────────────────────────────
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* ── Hero header ── */}
                <View style={styles.hero}>
                    <View style={styles.heroLeft}>
                        <Text style={styles.heroEyebrow}>ORDER</Text>
                        <Text style={styles.heroOrderId}>#{order.order_id}</Text>
                        <Text style={styles.heroDate}>{formatDate(order.order_date)}</Text>
                    </View>
                    <View style={[styles.statusPill, { backgroundColor: statusTheme.bg }]}>
                        <Text style={[styles.statusPillText, { color: statusTheme.color }]}>
                            {statusTheme.icon}  {statusTheme.label}
                        </Text>
                    </View>
                </View>

                {/* ── Customer info ── */}
                <SectionCard title="Customer">
                    <InfoRow label="Name" value={order.customer_name} />
                    <InfoRow label="Phone" value={order.customer_phone} />
                    <InfoRow label="Payment" value={order.payment_method} />
                </SectionCard>

                {/* ── Order items ── */}
                <SectionCard title="Items Ordered">
                    {order.items && order.items.length > 0 ? (
                        order.items.map((item, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.itemRow,
                                    index < order.items.length - 1 && styles.itemRowBorder,
                                ]}
                            >
                                <View style={styles.itemLeft}>
                                    <Text style={styles.itemQty}>×{item.quantity}</Text>
                                    <Text style={styles.itemName}>{item.item_name}</Text>
                                </View>
                                <Text style={styles.itemPrice}>
                                    ${parseFloat(item.subtotal).toFixed(2)}
                                </Text>
                            </View>
                        ))
                    ) : (
                        <Text style={styles.noItemsText}>No items available.</Text>
                    )}
                </SectionCard>

                {/* ── Delivery info ── */}
                <SectionCard title="Delivery">
                    <InfoRow label="Restaurant" value={order.restaurant_name} />
                    <InfoRow label="Address" value={order.delivery_address} />
                </SectionCard>

                {/* ── Price breakdown ── */}
                <SectionCard title="Price Breakdown">
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Subtotal</Text>
                        <Text style={styles.priceValue}>${subtotal.toFixed(2)}</Text>
                    </View>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Delivery Fee</Text>
                        <Text style={styles.priceValue}>${deliveryFee.toFixed(2)}</Text>
                    </View>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Tax</Text>
                        <Text style={styles.priceValue}>${tax.toFixed(2)}</Text>
                    </View>
                    <View style={styles.totalDivider} />
                    <View style={styles.priceRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
                    </View>
                </SectionCard>

                {/* ── Action buttons ── */}
                <View style={styles.actions}>
                    <TouchableOpacity
                        style={styles.btnPrimary}
                        onPress={handleReorder}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.btnPrimaryText}>🔁  Reorder</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.btnSecondary}
                        onPress={handleCallSupport}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.btnSecondaryText}>📞  Support</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        gap: SPACING.sm,
    },
    loadingText: {
        ...FONTS.bodyMuted,
        marginTop: SPACING.sm,
    },
    errorIcon: {
        fontSize: 48,
    },
    errorTitle: {
        ...FONTS.h4,
        color: COLORS.statusCancelled,
        textAlign: 'center',
        paddingHorizontal: SPACING.lg,
    },
    retryBtn: {
        marginTop: SPACING.md,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm + 2,
        backgroundColor: COLORS.primary,
        borderRadius: 24,
    },
    retryBtnText: {
        color: COLORS.white,
        fontWeight: '700',
    },

    // ── Scroll
    scrollContent: {
        padding: SPACING.md,
        paddingBottom: SPACING.xxl,
    },

    // ── Hero
    hero: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    heroLeft: {
        flex: 1,
    },
    heroEyebrow: {
        ...FONTS.label,
        marginBottom: 2,
    },
    heroOrderId: {
        ...FONTS.h1,
        marginBottom: 4,
    },
    heroDate: {
        ...FONTS.bodySmall,
        color: COLORS.textMuted,
    },
    statusPill: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
    },
    statusPillText: {
        fontWeight: '700',
        fontSize: 13,
        letterSpacing: 0.2,
    },

    // ── Card
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...Platform.select({
            ios: SHADOWS.card,
            android: { elevation: 4 },
        }),
    },
    cardTitle: {
        ...FONTS.label,
        marginBottom: SPACING.sm + 4,
        color: COLORS.primary,
    },

    // ── Info rows
    infoRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: SPACING.sm,
    },
    infoLabel: {
        width: 90,
        ...FONTS.bodyMuted,
        flexShrink: 0,
    },
    infoValue: {
        flex: 1,
        ...FONTS.body,
        fontWeight: '500',
    },

    // ── Items
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SPACING.sm + 2,
    },
    itemRowBorder: {
        borderBottomWidth: 1,
        borderBottomColor: COLORS.separator,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: SPACING.sm,
    },
    itemQty: {
        ...FONTS.badge,
        color: COLORS.primary,
        fontSize: 13,
        minWidth: 28,
        textAlign: 'center',
        backgroundColor: COLORS.primaryLight,
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },
    itemName: {
        ...FONTS.body,
        fontWeight: '500',
        flex: 1,
    },
    itemPrice: {
        ...FONTS.h4,
        color: COLORS.primary,
    },
    noItemsText: {
        ...FONTS.bodyMuted,
        textAlign: 'center',
        paddingVertical: SPACING.md,
    },

    // ── Price breakdown
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    priceLabel: {
        ...FONTS.bodyMuted,
    },
    priceValue: {
        ...FONTS.body,
        fontWeight: '500',
    },
    totalDivider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.sm,
    },
    totalLabel: {
        ...FONTS.h3,
    },
    totalValue: {
        fontSize: 22,
        fontWeight: '800',
        color: COLORS.primary,
        letterSpacing: -0.5,
    },

    // ── Action buttons
    actions: {
        flexDirection: 'row',
        gap: SPACING.sm,
        marginTop: SPACING.xs,
    },
    btnPrimary: {
        flex: 1,
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.md - 2,
        borderRadius: 12,
        alignItems: 'center',
        ...Platform.select({
            ios: SHADOWS.button,
            android: { elevation: 5 },
        }),
    },
    btnPrimaryText: {
        color: COLORS.white,
        fontWeight: '700',
        fontSize: 15,
    },
    btnSecondary: {
        flex: 1,
        backgroundColor: 'transparent',
        paddingVertical: SPACING.md - 2,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    btnSecondaryText: {
        color: COLORS.primary,
        fontWeight: '700',
        fontSize: 15,
    },
});

export default OrderDetailsScreen;
