import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    RefreshControl,
    SafeAreaView,
    TouchableOpacity,
    Alert,
    StatusBar,
} from 'react-native';
import { orderAPI } from '../services/api';
import OrderCard from '../components/OrderCard';
import { COLORS, FONTS, SPACING } from '../theme';

const FILTERS = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Processing', value: 'Processing' },
    { label: 'Delivered', value: 'Delivered' },
    { label: 'Cancelled', value: 'Cancelled' },
];

const OrderHistoryScreen = ({ navigation }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [filter, setFilter] = useState('all');
    const [error, setError] = useState(null);

    useEffect(() => {
        loadOrders();
    }, [filter]);

    const loadOrders = async () => {
        try {
            setError(null);
            setLoading(true);

            const response = filter === 'all'
                ? await orderAPI.getAllOrders()
                : await orderAPI.getOrdersByStatus(filter);

            if (response.success) {
                setOrders(response.data);
            }
        } catch (err) {
            setError(err.message || 'Failed to load orders. Please check your connection.');
        } finally {
            setLoading(false);
        }
    };

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await loadOrders();
        setRefreshing(false);
    }, [filter]);

    const handleOrderPress = (order) => {
        navigation.navigate('OrderDetails', { orderId: order.order_id });
    };

    // ── Sub-components ────────────────────────────────────────────────────────

    const FilterPill = ({ label, value }) => {
        const active = filter === value;
        return (
            <TouchableOpacity
                style={[styles.pill, active && styles.pillActive]}
                onPress={() => setFilter(value)}
                activeOpacity={0.7}
            >
                <Text style={[styles.pillText, active && styles.pillTextActive]}>
                    {label}
                </Text>
            </TouchableOpacity>
        );
    };

    const EmptyState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🛵</Text>
            <Text style={styles.emptyTitle}>No Orders Found</Text>
            <Text style={styles.emptySubtitle}>
                {filter === 'all'
                    ? "You haven't placed any orders yet."
                    : `No ${filter.toLowerCase()} orders at the moment.`}
            </Text>
            <TouchableOpacity style={styles.refreshBtn} onPress={loadOrders}>
                <Text style={styles.refreshBtnText}>Refresh</Text>
            </TouchableOpacity>
        </View>
    );

    const ErrorState = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⚠️</Text>
            <Text style={styles.emptyTitle}>Connection Error</Text>
            <Text style={styles.emptySubtitle}>{error}</Text>
            <TouchableOpacity style={styles.refreshBtn} onPress={loadOrders}>
                <Text style={styles.refreshBtnText}>Try Again</Text>
            </TouchableOpacity>
        </View>
    );

    // ── Render ────────────────────────────────────────────────────────────────

    if (loading && !refreshing) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={styles.loadingText}>Loading orders…</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerEyebrow}>Welcome back 👋</Text>
                    <Text style={styles.headerTitle}>Order History</Text>
                </View>
                <View style={styles.countBadge}>
                    <Text style={styles.countText}>{orders.length}</Text>
                </View>
            </View>

            {/* Filter pills */}
            <FlatList
                data={FILTERS}
                keyExtractor={(item) => item.value}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillsContainer}
                renderItem={({ item }) => <FilterPill {...item} />}
                style={styles.pillsRow}
            />

            {/* Orders list */}
            {error ? (
                <ErrorState />
            ) : (
                <FlatList
                    data={orders}
                    // BUG FIX: was using item.id — should be item.order_id
                    keyExtractor={(item) => item.order_id.toString()}
                    renderItem={({ item }) => (
                        <OrderCard order={item} onPress={() => handleOrderPress(item)} />
                    )}
                    contentContainerStyle={[
                        styles.listContainer,
                        orders.length === 0 && styles.listContainerEmpty,
                    ]}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                            tintColor={COLORS.primary}
                            colors={[COLORS.primary]}
                        />
                    }
                    ListEmptyComponent={<EmptyState />}
                    showsVerticalScrollIndicator={false}
                />
            )}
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
    },
    loadingText: {
        marginTop: SPACING.sm,
        ...FONTS.bodyMuted,
    },

    // ── Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingTop: SPACING.md,
        paddingBottom: SPACING.md,
    },
    headerEyebrow: {
        ...FONTS.bodySmall,
        color: COLORS.textMuted,
        marginBottom: 2,
    },
    headerTitle: {
        ...FONTS.h1,
    },
    countBadge: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    countText: {
        color: COLORS.primary,
        fontWeight: '800',
        fontSize: 16,
    },

    // ── Filter pills
    pillsRow: {
        flexGrow: 0,
        marginBottom: SPACING.sm,
    },
    pillsContainer: {
        paddingHorizontal: SPACING.md,
        gap: SPACING.sm,
    },
    pill: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.xs + 2,
        borderRadius: 20,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    pillActive: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    pillText: {
        ...FONTS.badge,
        color: COLORS.textSecondary,
    },
    pillTextActive: {
        color: COLORS.white,
    },

    // ── List
    listContainer: {
        paddingTop: SPACING.xs,
        paddingBottom: SPACING.xl,
    },
    listContainerEmpty: {
        flexGrow: 1,
    },

    // ── Empty / Error
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SPACING.xl,
        gap: SPACING.sm,
    },
    emptyIcon: {
        fontSize: 56,
        marginBottom: SPACING.sm,
    },
    emptyTitle: {
        ...FONTS.h3,
        textAlign: 'center',
    },
    emptySubtitle: {
        ...FONTS.bodyMuted,
        textAlign: 'center',
        lineHeight: 22,
    },
    refreshBtn: {
        marginTop: SPACING.md,
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.sm + 2,
        backgroundColor: COLORS.primary,
        borderRadius: 24,
    },
    refreshBtnText: {
        color: COLORS.white,
        fontWeight: '700',
        fontSize: 14,
    },
});

export default OrderHistoryScreen;
