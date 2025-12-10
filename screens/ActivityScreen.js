//Dependencies react Natigation && elemets
import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Animated,
  PermissionsAndroid,
} from 'react-native';

// // Required to save to cache
import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';

// // ExcelJS
// import ExcelJS from 'exceljs';
import * as XLSX from 'xlsx';
// // Share excel via share dialog
import * as Sharing from 'expo-sharing';
// // From @types/node/buffer
import { Buffer as NodeBuffer } from 'buffer';

// //Components
import LayoutTertiary from '../components/Layouts/LayoutTertiary';
import ActivityForm from '../components/ActivityScreen/ActivityForm';
import ActivityList from '../components/ActivityScreen/ActivityList';

// // Globas variables
import GLOBALS from '../Globals';

// //Styles
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Modal, IconButton, Snackbar } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import {
  setActivities,
  setDateShow,
  showActivities,
} from '../redux/dataActivitiesSlice';
import { getActivities, getData } from '../services/activities';
import { shortDate, timeDate } from '../custom/timeDate';
import Loader from '../components/custom/Loader';
import Loading from '../components/Loading';
import ModalMessage from '../components/custom/ModalMessage';
import { useIsFocused } from '@react-navigation/native';
import { responseCodes } from '../utils/responseCodes';

// import io from 'socket.io-client'
// const socket = io(`${GLOBALS.API}`)

export const ActivityScreen = () => {
  const [initialLoading, setInitialLoading] = useState(true);
  const [stateModal, setStateModal] = useState(null)
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('Todos');
  const [showMenu, setShowMenu] = useState(false);
  const [firstTouch, setFirstTouch] = useState(false);
  const [updatedActivity, setUpdatedActivity] = useState(false);
  const [visibleSnack, setVisibleSnack] = useState({state: false,message:''});
  const containerStyle = {
    width: '80%',
    marginHorizontal: '10%',
  };
  const [showMessage, setShowMessage] = useState({
    message: "",
    type : "",
    visible: false,
    onClose: null
  });
  const dispatch = useDispatch();
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);
  const isFocused = useIsFocused()

  const onDismissSnackBar = () => setVisible(false);

  // fadeAnim will be used as the value for opacity. Initial Value: 0
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const showBoxFunction = () => {
    // Will change fadeAnim value to 1 in 5 seconds
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const showBox = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: firstTouch
      ? (showMenu ? [0, 230] : [230, 0])
      : [0, 230],
  });

  const rotateValueHolder = useRef(new Animated.Value(0)).current;

  const startImageRotateFunction = () => {
    rotateValueHolder.setValue(0);
    Animated.timing(rotateValueHolder, {
      toValue: 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };
  
  const rotateData = rotateValueHolder.interpolate({
    inputRange: [0, 1],
    outputRange: firstTouch
      ? showMenu
        ? ['0deg', '90deg'] // Si es el primer toque y el menú se muestra
        : ['90deg', '0deg'] // Si es el primer toque pero el menú no se muestra
      : ['0deg', '90deg'],   // Si no es el primer toque
  });

  const { activities = [] } = useSelector((state) => state.activities);

  const structureData =(data)=> {
    data.reverse();

    data = data.map((element, index)=> {
      element.index = index;
      return element;
    });

    let dates = data.map(function (element, index) {
      let date = {
        date: shortDate(element.date),
        index: index,
      };
      return date;
    });

    let hash = {};
    dates = dates.filter(function (current) {
      let exists = !hash[current.date];
      hash[current.date] = true;
      return exists;
    });

    dispatch(setDateShow(dates));
    dispatch(setActivities(data));
  };

  const load = async () => {
    let {
      data: {
        responseCode,
        responseMessage: { message, data },
      },
    } = await getData("activities");
    switch (responseCode) {
      case responseCodes.COD_RESPONSE_SUCCESS:
        structureData(data)
        break;
        default:
        setShowMessage({type: 'error', message, visible: true, onClose})
        break;
    }
  };


  useEffect(() => {
    isFocused && loadFirst();
  }, [isFocused]);

  
  const loadFirst = async () => {
    await load()
    setInitialLoading(false)
  }


  const statusActivity = (done) => {
    if (done == null) {
      let dates = activities.map(function (element, index) {
        let date = {
          date: shortDate(element.date),
          index: index,
        };
        return date;
      });

      let hash = {};
      dates = dates.filter(function (current) {
        let exists = !hash[current.date];
        hash[current.date] = true;
        return exists;
      });

      dispatch(showActivities(activities));
      dispatch(setDateShow(dates));
      setTitle('Todos');
      return;
    }
    let status = activities.filter(
      (activity) => activity.done['data'][0] === done
    );

    status = status.map(function (element, index) {
      let object = {
        administrativo: element.administrativo,
        date: element.date,
        description: element.description,
        document_admin: element.document_admin,
        document_oper: element.document_oper,
        done: element.done,
        type: element.type,
        file_admin: element.file_admin,
        file_operativo: element.file_operativo,
        id: element.id,
        index: index,
        operativo: element.operativo,
      };

      return object;
    });

    let dates = status.map(function (element, index) {
      let date = {
        date: shortDate(element.date),
        index: index,
      };
      return date;
    });

    let hash = {};
    dates = dates.filter(function (current) {
      let exists = !hash[current.date];
      hash[current.date] = true;
      return exists;
    });

    dispatch(showActivities(status));
    dispatch(setDateShow(dates));
    done ? setTitle('Completado') : setTitle('Pendiente');
  };

  useEffect(() => {
    activities && statusActivity(stateModal)
  }, [activities]);

  // useEffect(() => {
  //   socket.on("socketRenderActivity", (renderAct) => {
  //     setRenderActivity(renderAct)
  //   });

  //   return () => {
  //     socket.off("socketRenderActivity", (renderAct) => {
  //       setRenderActivity(renderAct)
  //     });
  //   };
  // }, []);

  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };

  const hideDatePicker = () => {
    setDatePickerVisibility(false);
  };

  const handleConfirm = (date) => {
    let dateUtil = timeDate(date);
    let statusDate = activities.filter(
      (activity) => shortDate(activity.date) == dateUtil
    );

    dispatch(setDateShow([]));
    dispatch(showActivities(statusDate));
    setTitle(dateUtil);
    hideDatePicker();
  };

  
  const generateExcel = async () => {
  
    try {
      // Crear una nueva hoja de cálculo
      const wsData = activities.map(activity => ({
        id: activity.id,
        operativo: activity.operativo,
        description: activity.description,
        date: shortDate(activity.date),
        file_operativo: activity.file_operativo,
        document_oper: activity.document_oper,
        administrativo: activity.administrativo,
        file_admin: activity.file_admin,
        document_admin: activity.document_admin,
        done: activity.done.data[0] ? 'Realizado' : 'Pendiente',
      }));
  
      const ws = XLSX.utils.json_to_sheet(wsData, { header: [
        'id', 'operativo', 'description', 'date', 'file_operativo', 
        'document_oper', 'administrativo', 'file_admin', 
        'document_admin', 'done'
      ]});
  
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'My Sheet');
  
      // Escribir la hoja de cálculo en un archivo binario
      const excelBase64 = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
      return excelBase64
      
    } catch (error) {
      console.error('Error generating Excel file:', error);
    }
  };


  const generateShareableExcel = async () => {
    const fileName = 'Actividades.xlsx';
    const fileUri = `${FileSystem.cacheDirectory}${fileName}`;
  
    try {
      const wbout = await generateExcel()
      // Guardar el archivo en el sistema de archivos
      await FileSystem.writeAsStringAsync(fileUri, wbout, { encoding: FileSystem.EncodingType.Base64 });

      // Compartir el archivo usando la función de compartir de Expo
      await Sharing.shareAsync(fileUri);
    } catch (error) {
      console.error('Error generating Excel file:', error);
    }
  };

  const shareExcel = async () => {
    const shareableExcelUri = await generateShareableExcel();
    Sharing.shareAsync(shareableExcelUri, {
      mimeType:
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // Android
      dialogTitle: 'Your dialog title here', // Android and Web
      UTI: 'com.microsoft.excel.xlsx', // iOS
    })
      .catch((error) => {
        console.error('Error', error);
      })
      .then(() => {
        console.log('Return from sharing dialog');
      });
  };

  const onClose = () => {
    setShowMessage({visible: false})
  }

  if (initialLoading) {
    return (
      <LayoutTertiary>
        <Loading/>
      </LayoutTertiary>
    )
  }

  return (
    <LayoutTertiary>
      <View
        style={{
          position: 'absolute',
          zIndex: visible ? 2 : 1,
          height: '100%',
          width: '100%',
        }}
      >
        <View style={styles.containerTitle}>
          <Text style={styles.title}>{title}</Text>
          <TouchableOpacity
            mode="contained-tonal"
            onPress={showModal}
            activeOpacity={0.9}
            style={{
              marginTop: 5,
              height: 40,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: GLOBALS.COLOR.SECONDARY,
              borderRadius: 10,
              width: '45%',
              marginRight: '2.5%',
            }}
          >
            <Ionicons
              name="add"
              size={GLOBALS.SIZE.BIG}
              color={GLOBALS.COLOR.WHITE}
            />
            <Text style={styles.meniTitle}>Actividad</Text>
          </TouchableOpacity>
        </View>

        <Modal
          visible={visible}
          onDismiss={hideModal}
          contentContainerStyle={containerStyle}
        >
          <ActivityForm
            setVisibleSnack={setVisibleSnack}
            hideModal={hideModal}
            setUpdatedActivity={setUpdatedActivity}
            setTitle={setTitle}
            loadData={load}
          />
        </Modal>
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        />
      </View>
      <View
        style={{
          position: 'absolute',
          zIndex: 1,
          top: 55,
          height: '90%',
          width: '97%',
          marginHorizontal: '1.5%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityList
          loadData={load}
          setUpdatedActivity={setUpdatedActivity}
          setVisibleSnack={setVisibleSnack}
          setTitle={setTitle}
        />
      </View>

      <View
        style={{
          position: 'absolute',
          bottom: 70,
          right: 5,
          zIndex: 1,
          width: '50%',
        }}
      >
        <Animated.View
          style={[
            styles.fadingContainer,
            {
              // Bind opacity to animated value
              height: showBox,
            },
          ]}
        >
          {showMenu ? (
            <View>
              <TouchableOpacity
                mode="contained-tonal"
                onPress={() => {
                  statusActivity();
                  setStateModal(null)
                  setFirstTouch(true);
                  setShowMenu(!showMenu);
                  startImageRotateFunction();
                  showBoxFunction();
                }}
                activeOpacity={0.9}
                style={styles.boxTitle}
              >
                <MaterialCommunityIcons
                  style={styles.menuIcon}
                  name="clock"
                  size={GLOBALS.SIZE.BIG}
                  color={GLOBALS.COLOR.WHITE}
                />
                <Text style={styles.meniTitle}>Todos</Text>
              </TouchableOpacity>

              <TouchableOpacity
                mode="contained-tonal"
                onPress={() => {
                  statusActivity(0);
                  setStateModal(0)
                  setFirstTouch(true);
                  setShowMenu(!showMenu);
                  startImageRotateFunction();
                  showBoxFunction();
                }}
                activeOpacity={0.9}
                style={styles.boxTitle}
              >
                <MaterialCommunityIcons
                  style={styles.menuIcon}
                  name="clock-alert"
                  size={GLOBALS.SIZE.BIG}
                  color={GLOBALS.COLOR.YELLOW}
                />
                <Text style={styles.meniTitle}>Pendiente</Text>
              </TouchableOpacity>

              <TouchableOpacity
                mode="contained-tonal"
                onPress={() => {
                  statusActivity(1);
                  setStateModal(1)
                  setFirstTouch(true);
                  setShowMenu(!showMenu);
                  startImageRotateFunction();
                  showBoxFunction();
                }}
                activeOpacity={0.9}
                style={styles.boxTitle}
              >
                <MaterialCommunityIcons
                  style={styles.menuIcon}
                  name="clock-check"
                  size={GLOBALS.SIZE.BIG}
                  color={GLOBALS.COLOR.GREEN_LIGTH}
                />
                <Text style={styles.meniTitle}>Completado</Text>
              </TouchableOpacity>

              <TouchableOpacity
                mode="contained-tonal"
                onPress={() => {
                  showDatePicker();
                  setFirstTouch(true);
                  setShowMenu(!showMenu);
                  startImageRotateFunction();
                  showBoxFunction();
                }}
                activeOpacity={0.9}
                style={styles.boxTitle}
              >
                <MaterialCommunityIcons
                  style={styles.menuIcon}
                  name="calendar"
                  size={GLOBALS.SIZE.BIG}
                  color={GLOBALS.COLOR.WHITE}
                />
                <Text style={styles.meniTitle}>Fecha</Text>
              </TouchableOpacity>

              <TouchableOpacity
                mode="contained-tonal"
                onPress={() => {
                  shareExcel();
                  setFirstTouch(true);
                  setShowMenu(!showMenu);
                  startImageRotateFunction();
                  showBoxFunction();
                }}
                activeOpacity={0.9}
                style={styles.boxTitle}
              >
                <MaterialCommunityIcons
                  style={styles.menuIcon}
                  name="file-excel"
                  size={GLOBALS.SIZE.BIG}
                  color={GLOBALS.COLOR.GREEN}
                />
                <Text style={styles.meniTitle}>Exportar</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </Animated.View>
      </View>

      <View
        style={{
          position: 'absolute',
          bottom: 10,
          right: 5,
          zIndex: 1,
        }}
      >
        <Animated.View
          style={[
            {
              transform: [{ rotate: rotateData }],
            },
          ]}
        >
          <IconButton
            icon="arrow-left"
            size={GLOBALS.SIZE.EXTRA_BIG}
            containerColor={GLOBALS.COLOR.PRIMARY}
            iconColor={GLOBALS.COLOR.WHITE}
            mode="contained-tonal"
            onPress={() => {
              setFirstTouch(true);
              setShowMenu(!showMenu);
              startImageRotateFunction();
              showBoxFunction();
            }}
          />
        </Animated.View>
      </View>
      <Snackbar
        style={{
          position: 'absolute',
          bottom: 0,
          zIndex: 1,
        }}
        visible={visibleSnack.state}
        onDismiss={onDismissSnackBar}
      >
        {visibleSnack.message}
      </Snackbar>
      <Loader visible={updatedActivity} text="Actualizando..." />
      <ModalMessage {...showMessage}/>
    </LayoutTertiary>
  );
};

const styles = StyleSheet.create({
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: GLOBALS.FONT.BIG,
    fontWeight: GLOBALS.WEIGHT.MEDIUM,
    width: '45%',
    marginHorizontal: '2.5%',
    textAlign: 'center',
  },
  containerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  fadingContainer: {
    height: 20,
    backgroundColor: GLOBALS.COLOR.SECONDARY,
    borderRadius: 10,
  },
  boxTitle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    width: '90%',
    height: 40,
    marginHorizontal: '5%',
    marginTop: 5,
    borderRadius: 10,
  },
  menuIcon: {
    marginRight: 10,
  },
  meniTitle: {
    fontSize: GLOBALS.FONT.BIG,
    color: GLOBALS.COLOR.THETIARY,
  },
});

export default ActivityScreen;
