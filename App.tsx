import { ActivityIndicator, Button, Image, Text, TouchableOpacity, View } from 'react-native';
import {styled} from 'styled-components/native';

const Card = styled.View`
  border-radius: 12px;
  margin: 5%;
  padding: 5%;
  background-color: #ffff00;
`

const App = () => {
  return (
    <View>
      <Text>Hello World!</Text>
      <Card>
        <Text style={{fontSize: 22}}>Title</Text>
        <Text>This is a description2</Text>
      </Card>
      <Image source={{uri: 'https://reactnative.dev/img/homepage/dissection.png'}}
             style={{width: '50%', height: '50%'}} />
      <Button title={'This is a simple Button'} />
      <TouchableOpacity onPress={() => console.log('absf')}>
        <Text>This is a Touchable.</Text>
      </TouchableOpacity>
      <ActivityIndicator size={'large'} color={'pink'} />
    </View>
  )
}

export default App;