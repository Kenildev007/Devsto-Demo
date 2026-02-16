import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import TabNav from './TabNav';
import ProductDetail from '../screens/ProductDetail';
import ProductListing from '../screens/ProductListing';

const Stack = createNativeStackNavigator();

const StackNav = () => {
  return (
    <Stack.Navigator
      initialRouteName="SplashScreen"
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="TabNav" component={TabNav} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetail}
        options={{ animation: 'slide_from_right' }}
      />
      <Stack.Screen
        name="ProductListing"
        component={ProductListing}
        options={{ animation: 'slide_from_right' }}
      />
    </Stack.Navigator>
  );
};

export default StackNav;