import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import { Text, View, StyleSheet } from 'react-native'

const SplashScreen = () => {
    const navigation = useNavigation()
    const [animating, setAnimate] = useState(true)
    useEffect(() =>{setTimeout(() => {
        setAnimate(false);
        navigation.navigate('Home')
    }, 1000)
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                To Do List App
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'crimson',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
    },
});

export default SplashScreen;