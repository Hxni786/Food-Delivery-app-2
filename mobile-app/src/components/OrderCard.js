import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Platform,
} from 'react-native';
import { COLORS, FONTS, SPACING, SHADOWS, getStatusTheme } from '../theme';

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

const OrderCard = ({ order, onPress }) => {
    const statusTheme = getStatusTheme(order.status);

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.75}
        >
            {/* Top row: Order ID + Status badge */}
            <View style={styles.topRow}>
                <View style={styles.orderIdRow}>
                    <Text style={styles.orderIdLabel}>ORDER</Text>
                    <Text style={styles.orderId}>#{order.order_id}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: statusTheme.bg }]}>
                    <Text style={[styles.statusText, { color: statusTheme.color }]}>
                        {statusTheme.icon}  {statusTheme.label}
                    </Text>
                </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Middle info */}
            <View style={styles.middleRow}>
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Restaurant</Text>
                    <Text style={styles.infoValue} numberOfLines={1}>
                        {order.restaurant_name}
                    </Text>
                </View>
                <View style={styles.infoBlock}>
                    <Text style={styles.infoLabel}>Customer</Text>
                    <Text style={styles.infoValue} numberOfLines={1}>
                        {order.customer_name}
                    </Text>
                </View>
            </View>

            {/* Bottom row: date + price */}
            <View style={styles.bottomRow}>
                <Text style={styles.date}>{formatDate(order.order_date)}</Text>
                <Text style={styles.price}>
                    ${parseFloat(order.total_price).toFixed(2)}
                </Text>
            </View>

            {/* Tap indicator */}
            <View style={styles.tapRow}>
                <Text style={styles.tapText}>View Details</Text>
                <Text style={styles.tapArrow}>→</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.card,
        borderRadius: 16,
        marginHorizontal: SPACING.md,
        marginVertical: SPACING.sm - 2,
        padding: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...Platform.select({
            ios: SHADOWS.card,
            android: { elevation: 6 },
        }),
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    orderIdRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 6,
    },
    orderIdLabel: {
        ...FONTS.label,
        fontSize: 10,
        color: COLORS.textMuted,
    },
    orderId: {
        ...FONTS.h4,
        color: COLORS.text,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    statusText: {
        ...FONTS.badge,
        fontSize: 12,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.separator,
        marginBottom: SPACING.sm,
    },
    middleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    infoBlock: {
        flex: 1,
        paddingRight: SPACING.sm,
    },
    infoLabel: {
        ...FONTS.label,
        marginBottom: 2,
    },
    infoValue: {
        ...FONTS.h4,
        fontSize: 14,
        color: COLORS.text,
    },
    bottomRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    date: {
        ...FONTS.bodySmall,
        color: COLORS.textMuted,
    },
    price: {
        fontSize: 20,
        fontWeight: '800',
        color: COLORS.primary,
        letterSpacing: -0.5,
    },
    tapRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        gap: 4,
    },
    tapText: {
        ...FONTS.bodySmall,
        color: COLORS.primary,
        fontWeight: '600',
    },
    tapArrow: {
        color: COLORS.primary,
        fontSize: 13,
        fontWeight: '700',
    },
});

export default OrderCard;
