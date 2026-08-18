import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {

  const [data, setData] = React.useState([])

  getAPIData = async () => {
    //API call
    console.warn('API call');
    const url = 'https://api.example.com/data';
    const result = await fetch(url);
    const data = await result.json();
    setData(data);
  }
  useEffect(() => {
    getAPIData()
  }, [])


  return (
    <View>
      <Text>hello everyone</Text>
      {
        data.length? <FlatList
          data={data}
          renderItem={({ item }) => <view style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
            
                <Text>{item.name}</Text>
                <Text>{item.email}</Text>
        </view>}
        /> : null
      }
    </View>
  )
}

export default App

const styles = StyleSheet.create({})
