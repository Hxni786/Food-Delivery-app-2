import axios from 'axios';
import Constants from 'expo-constants';

/**
 * Dynamically resolves the backend base URL.
 *
 * Priority order:
 *  1. Expo manifest extra (set in app.json → expo.extra.apiBaseUrl)
 *  2. LAN IP detected from Expo's debuggerHost (works for Expo Go on a real device)
 *  3. Android emulator loopback (10.0.2.2)
 *  4. Localhost fallback (iOS simulator / web)
 */
const getBaseUrl = () => {
    // 1. Allow override via app.json extra
    const override = Constants.expoConfig?.extra?.apiBaseUrl
        || Constants.manifest?.extra?.apiBaseUrl;
    if (override) return override;

    // 2. Derive host from Expo's debuggerHost (e.g. "192.168.1.42:8081")
    const debuggerHost =
        Constants.expoConfig?.hostUri          // SDK 46+
        || Constants.manifest2?.extra?.expoClient?.hostUri
        || Constants.manifest?.debuggerHost;   // SDK ≤ 45

    if (debuggerHost) {
        const host = debuggerHost.split(':')[0]; // strip port
        return `http://${host}:5000/api`;
    }

    // 3. Android emulator
    if (Constants.platform?.android) {
        return 'http://10.0.2.2:5000/api';
    }

    // 4. iOS simulator / web
    return 'http://localhost:5000/api';
};

const api = axios.create({
    baseURL: getBaseUrl(),
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor — log outgoing calls
api.interceptors.request.use(
    (config) => {
        console.log(`[API] ${config.method.toUpperCase()} ${config.baseURL}${config.url}`);
        return config;
    },
    (error) => Promise.reject(error),
);

// Response interceptor — unwrap data or surface a clean error
api.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message =
            error.response?.data?.message
            || error.message
            || 'Network error occurred';
        console.error('[API Error]', message);
        throw { message };
    },
);

// ─── API Methods ────────────────────────────────────────────────────────────

export const orderAPI = {
    /** Fetch all orders */
    getAllOrders: () => api.get('/orders'),

    /** Fetch a single order by ID */
    getOrderById: (orderId) => api.get(`/orders/${orderId}`),

    /** Fetch orders filtered by status */
    getOrdersByStatus: (status) => api.get(`/orders/status/${status}`),

    /** Update the status of an order */
    updateOrderStatus: (orderId, status) =>
        api.put(`/orders/${orderId}/status`, { status }),
};

export default api;
