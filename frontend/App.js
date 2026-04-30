
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      setIsLoggedIn(!!token);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#4CAF50' }, headerTintColor: '#fff' }}>
        {!isLoggedIn ? (
          <>
            <Stack.Screen name="Login" component={require('./src/screens/LoginScreen').default} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={require('./src/screens/RegisterScreen').default} options={{ headerShown: false }} />
          </>
        ) : (
          <>
            <Stack.Screen name="Home" component={require('./src/screens/HomeScreen').default} options={{ title: 'QuickCart' }} />
            <Stack.Screen name="ProductDetail" component={require('./src/screens/ProductDetailScreen').default} options={{ title: 'Detalle' }} />
            <Stack.Screen name="Cart" component={require('./src/screens/CartScreen').default} options={{ title: 'Mi Carrito' }} />
            <Stack.Screen name="Wishlist" component={require('./src/screens/WishlistScreen').default} options={{ title: 'Favoritos' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
