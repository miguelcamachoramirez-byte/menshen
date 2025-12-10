import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import Globals from '../../Globals';

const Loader = ({ visible = false, text = 'Cargando...' }) => {
  if (!visible) return null;

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={Globals.COLOR.PRIMARY} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      ...StyleSheet.absoluteFillObject, // Covers the entire screen
      backgroundColor: 'rgba(0, 0, 0, 0.7)', // Darker semi-transparent background
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000, 
    },
    loaderContainer: {
      padding: 20,
      borderRadius: 10,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 5, // For Android shadow effect
    },
    text: {
      marginTop: 12,
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });

export default Loader;
