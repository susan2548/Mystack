import { Stack } from "expo-router"

export default function RootLayout(){
  return( 
  <Stack screenOptions={{
    headerStyle: {backgroundColor: 'black'},
    headerTintColor: 'white',
    headerTitleStyle: {fontWeight: 'bold'},
  }}>

    <Stack.Screen name='index' options={{title:"Home"}}/>
    <Stack.Screen name='education' options={{title:"My Education"}}/>
    <Stack.Screen name='contact' options={{title:"Contact Us"}}/>
  </Stack>
  )
}
