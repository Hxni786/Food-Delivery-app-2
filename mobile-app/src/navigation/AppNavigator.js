import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import OrderDetailsScreen from '../screens/OrderDetailsScreen';
import { COLORS, FONTS } from '../theme';

const Stack = createStackNavigator();

const BackButton = ({ onPress }) => (
    <TouchableOpacity style={styles.backBtn} onPress={onPress} activeOpacity={0.7}>
        <Text style={styles.backArrow}>←</Text>
    </TouchableOpacity>
);

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="OrderHistory"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: COLORS.surface,
                        elevation: 0,
                        shadowOpacity: 0,
                        borderBottomWidth: 1,
                        borderBottomColor: COLORS.border,
                    },
                    headerTintColor: COLORS.text,
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: 18,
                        color: COLORS.text,
                        letterSpacing: 0.3,
                    },
                    cardStyle: { backgroundColor: COLORS.background },
                }}
            >
                <Stack.Screen
                    name="OrderHistory"
                    component={OrderHistoryScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="OrderDetails"
                    component={OrderDetailsScreen}
                    options={({ navigation }) => ({
                        title: 'Order Details',
                        headerLeft: () => (
                            <BackButton onPress={() => navigation.goBack()} />
                        ),
                    })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    backBtn: {
        marginLeft: 12,
        padding: 6,
    },
    backArrow: {
        fontSize: 22,
        color: COLORS.text,
        fontWeight: '600',
    },
});

export default AppNavigator;
