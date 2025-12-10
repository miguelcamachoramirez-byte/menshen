//Dependencies react Natigation && elemets
import React, { useEffect, useState } from 'react'
import { FlatList, RefreshControl, Text, View } from 'react-native'
import { useIsFocused } from '@react-navigation/native'

//Redux && context
import { useDispatch, useSelector } from 'react-redux'

//Components
import ActivityItem from './ActivityList/ActivityItem'

//Services
import { deleteActivity, getActivities } from '../../services/activities'
import { shortDate } from '../../custom/timeDate'
import NoFound from '../NoFound'
import Loading from '../Loading'

// import io from 'socket.io-client'
import GLOBALS from '../../Globals'
// const socket = io(`${GLOBALS.API}`)

const ActivityList = ({setUpdatedActivity, setVisibleSnack, setTitle, loadData }) => {

  // const [activities, setActivity] = useState(useSelector((state) => state.dataActivitiesSlice.all))
  const [refreshing, setRefreshing] = useState(false)
  const { activitiesShow } = useSelector((state) => state.activities)


  const onRefresh = React.useCallback(async() => { // esto solo es para poder usar aasync y await con ese mtodo nativo 
    setRefreshing(true)
    setTitle('Cargando...')
    await loadData()
    setTitle('Todos');
    setRefreshing(false)
  })
  
  const handleDelete = async (id) => {
    setUpdatedActivity(true)
    await deleteActivity(id)
    await loadData()
    setUpdatedActivity(false)
 
    // socket.emit("socketRenderActivity", !renderActivity);
  }

  const renderItem = ({ item }) => {
    return (
      <ActivityItem
        setVisibleSnack={setVisibleSnack}
        activity={item}
        handleDelete={handleDelete}
        setUpdatedActivity={setUpdatedActivity}
        loadData={loadData}
      />
    );
  };

  
  // if (!activitiesShow) {
  //   return (
  //     <View>
  //       <Loading/>
  //     </View>
  //   )
  // }
  
  // if (activitiesShow && activitiesShow.length == 0) {
  //   return (
  //     <View>
  //       <NoFound/>
  //     </View>
  //   )
  // }

  return (
    <FlatList
      style={{ width: '100%' }}
      data={activitiesShow}
      keyExtractor={(item) => `${item.id} `}
      renderItem={renderItem}
      refreshControl={
        <RefreshControl
          colors={['#78e08f']}
          refreshing={refreshing}
          onRefresh={onRefresh}
          progressBackgroundColor='gray'
        />}
  />
  )
}

export default ActivityList