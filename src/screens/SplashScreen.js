import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import { Text, View } from 'react-native'

const SplashScreen = () => {
    const navigation = useNavigation()
    const [animating, setAnimate] = useState(true)
    useEffect(() =>{setTimeout(() => {
        setAnimate(false);
        navigation.navigate('Home')
    }, 1000)
    }, [])

    return (
        <View style={{
            flex:1,
            backgroundColor:'crimson',
            justifyContent:'center',
            alignItems:'center'
        }}>
            <Text style={{fontSize:18, fontWeight:'bold', color:'white'}}>
                To Do List App
            </Text>
        </View>
    )
}

export default SplashScreen;