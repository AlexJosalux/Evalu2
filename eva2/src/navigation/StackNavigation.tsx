import { createStackNavigator } from '@react-navigation/stack';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { useEffect, useState } from 'react';
import { auth } from '../config/firebaseConfig';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { styles } from '../theme/appStyles';
import { onAuthStateChanged } from 'firebase/auth';
import { HomeScreen } from '../screens/HomeScreen';
import { DetailScreen } from '../screens/DetailScreen';

const Stack = createStackNavigator();

export const StackNavigator = () => {
    //hook useState verificar si está autenticado
    const [isAuth, setIsAuth] = useState<boolean>(false);

    //hook useState para controlar el estado de carga de iniciar sesión
    const [isLoading, setIsLoading] = useState<boolean>(true);

    //hook useEffect para verificar el estado de autenticación
    useEffect(() => {
        //setIsLoading(true);
        onAuthStateChanged(auth, (user) => {
            if (user) { //si existe un usuario autenticado
                //console.log(user);
                setIsAuth(true);
            }
            setIsLoading(false);
        })
    }, []) //si está vacío se ejecuta una sola vez
    return (
        <>
            {
                isLoading ? (
                    <View style={styles.containerActivity}>
                        <ActivityIndicator size={30} />
                    </View>
                )
                    : (
                        <Stack.Navigator initialRouteName={isAuth ? 'Home' : 'Login'}>
                            <Stack.Screen name="Login" options={{ headerShown: false }} component={LoginScreen} />
                            <Stack.Screen name="Register" options={{ headerShown: false }} component={RegisterScreen} />
                            <Stack.Screen name="Home" options={{ headerShown: false }} component={HomeScreen} />
                            <Stack.Screen name="Detail" options={{ title: "Detalle del comentario" }} component={DetailScreen} />
                        </Stack.Navigator>
                    )
            }
        </>
    );
}