import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import GLOBALS from '../../Globals';

const ModalMessage = ({ message, children, type, visible, onClose }) => {
  const getIconName = () => {
    switch (type) {
      case 'error':
        return 'close-circle';
      case 'warning':
        return 'warning';
      case 'info':
        return 'information-circle';
      case 'success':
        return 'checkmark-circle';
      default:
        return "";
    }
  };

  const getIconColor = () => {
    switch (type) {
      case 'error':
        return GLOBALS.COLOR.ERROR; // Rojo suave para errores
      case 'warning':
        return GLOBALS.COLOR.WARNING; // Naranja suave para advertencias
      case 'info':
        return GLOBALS.COLOR.INFO; // Azul suave para información
      case 'success':
        return GLOBALS.COLOR.SUCCESS; // Verde suave para éxito
      default:
        return ""
    }
  };
  

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.modalBackground}
        activeOpacity={1}
        onPressOut={onClose}
      >
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Icon name="close-circle" size={30} color={GLOBALS.COLOR.BLACK} />
          </TouchableOpacity>
          <Text style={styles.text}>{message}</Text>
          {children}
          {type && (
            <Icon
              name={getIconName()}
              size={50}
              color={getIconColor()}
              style={styles.bottomIcon}
            />
          )}
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    margin: 20,
    width: '80%',
  },
  text: {
    fontSize: 18,
    color: GLOBALS.COLOR.BLACK,
    textAlign: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  bottomIcon: {
    marginTop: 10,
  },
});

export default ModalMessage;
