// ─── Color Palette ───────────────────────────────────────────────────────────
export const COLORS = {
    // Backgrounds
    background: '#0F0F1A',
    surface: '#1A1A2E',
    card: '#16213E',
    cardHover: '#1E2A4A',

    // Brand
    primary: '#E94560',
    primaryLight: 'rgba(233,69,96,0.15)',
    primaryDark: '#C73652',

    // Accent
    accent: '#0F3460',
    accentLight: '#533483',

    // Text
    text: '#EAEAEA',
    textSecondary: '#8B8FA8',
    textMuted: '#555870',

    // Borders
    border: 'rgba(255,255,255,0.08)',
    borderStrong: 'rgba(255,255,255,0.15)',

    // Status colours
    statusDelivered: '#22C55E',
    statusDeliveredBg: 'rgba(34,197,94,0.12)',
    statusPending: '#F59E0B',
    statusPendingBg: 'rgba(245,158,11,0.12)',
    statusProcessing: '#3B82F6',
    statusProcessingBg: 'rgba(59,130,246,0.12)',
    statusCancelled: '#EF4444',
    statusCancelledBg: 'rgba(239,68,68,0.12)',

    // Utility
    white: '#FFFFFF',
    overlay: 'rgba(0,0,0,0.6)',
    separator: 'rgba(255,255,255,0.06)',
};

// ─── Typography ──────────────────────────────────────────────────────────────
export const FONTS = {
    // Headings
    h1: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, color: COLORS.text },
    h2: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3, color: COLORS.text },
    h3: { fontSize: 18, fontWeight: '700', letterSpacing: 0, color: COLORS.text },
    h4: { fontSize: 15, fontWeight: '600', letterSpacing: 0.1, color: COLORS.text },

    // Body
    body: { fontSize: 14, fontWeight: '400', lineHeight: 20, color: COLORS.text },
    bodySmall: { fontSize: 12, fontWeight: '400', lineHeight: 18, color: COLORS.textSecondary },
    bodyMuted: { fontSize: 13, fontWeight: '400', color: COLORS.textSecondary },

    // Labels
    label: { fontSize: 11, fontWeight: '600', letterSpacing: 1.2, textTransform: 'uppercase', color: COLORS.textMuted },
    badge: { fontSize: 11, fontWeight: '700', letterSpacing: 0.5 },
};

// ─── Spacing ─────────────────────────────────────────────────────────────────
export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

// ─── Shadows ─────────────────────────────────────────────────────────────────
export const SHADOWS = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    button: {
        shadowColor: '#E94560',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 5,
    },
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
export const getStatusTheme = (status) => {
    switch (status) {
        case 'Delivered':
            return { color: COLORS.statusDelivered, bg: COLORS.statusDeliveredBg, icon: '✓', label: 'Delivered' };
        case 'Processing':
            return { color: COLORS.statusProcessing, bg: COLORS.statusProcessingBg, icon: '↻', label: 'Processing' };
        case 'Pending':
            return { color: COLORS.statusPending, bg: COLORS.statusPendingBg, icon: '⏳', label: 'Pending' };
        case 'Cancelled':
            return { color: COLORS.statusCancelled, bg: COLORS.statusCancelledBg, icon: '✕', label: 'Cancelled' };
        default:
            return { color: COLORS.textSecondary, bg: COLORS.border, icon: '?', label: status };
    }
};
