import React from 'react'
import { View, StyleSheet, StatusBar, ImageBackground } from 'react-native'
import GLOBALS from '../../Globals'


const LayoutTertiary = ({children}) => {
  return (
    <View style={styles.container}>
        <StatusBar backgroundColor={GLOBALS.COLOR.PRIMARY}/>
        <ImageBackground source={require('../../assets/wallpaper/ONE.png')} resizeMode="cover" style={styles.image}>
        { children }
        </ImageBackground>
    </View>
  )
}

const styles =  StyleSheet.create({ // creo  estyles dentro de esteobject que funciona como clases
    container: {
      flex:1,
      position: 'relative',
      alignItems: 'center',
    },
    image: {
      flex: 1,
      width: '100%',
      alignItems: 'center',
    },
})

export default LayoutTertiary