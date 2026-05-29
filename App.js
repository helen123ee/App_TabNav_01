import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import Home from './src/telas/Home';
import Portfolio from './src/telas/Portfolio';
import Contato from './src/telas/Contato';

function App() {
  const Tab = createBottomTabNavigator();

  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content"
        backgroundColor="darkblue"
      />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveBackgroundColor: 'green',
          tabBarActiveTintColor: 'black',
          tabBarLabelPosition: 'beside-icon',
          tabBarLabelStyle: {
            fontSize: 20,
          },
        }}
      >
<Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="home"
                size={20}
                color={'blue'}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Portfolio"
          component={Portfolio}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="work"
                size={20}
                color={'purple'}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Contato"
          component={Contato}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="person"
                size={20}
                color={'red'}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;