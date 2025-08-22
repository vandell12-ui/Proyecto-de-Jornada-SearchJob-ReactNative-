import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import PostJobScreen from '../Screens/PostJobScreen';
import FindJobScreen from '../Screens/FindJobScreen';
import JobsFeed from '../componentes/jobsFeed';
import LoginScreen from '../Screens/LoginScreen';   

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator initialRouteName="Feeds">
      <Drawer.Screen name="Feeds" component={JobsFeed} />
      <Drawer.Screen name="Publicar Trabajo" component={PostJobScreen} />
      <Drawer.Screen name="Buscar Trabajo" component={FindJobScreen} />
      <Drawer.Screen name="Iniciar Sesión" component={LoginScreen} />   
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
