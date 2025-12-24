import React from 'react'
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TodoList from "./TodoList/src/screens/TodoList";
import { NavigationContainer } from '@react-navigation/native';
import Home from './src/screens/Home';
import SplashScreen from './src/screens/SplashScreen';
import { View } from 'react-native';


const Stack = createNativeStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='SplashScreen' screenOptions={{headerShown:false}}>
        <Stack.Screen name='SplashScreen' component={SplashScreen}/>
        <Stack.Screen name='Home' component={Home}/>
      </Stack.Navigator>
    </NavigationContainer> 
  )
}

export default App;