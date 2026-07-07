import { Link } from "expo-router";
import { Button, Image, StyleSheet, Text, View } from "react-native";
import { mainStyles } from "./styles/style";

export default function Index() {
  return (
    <View style={mainStyles.container}>
      <Text style={{fontSize: 30, color: 'blue', textAlign: 'center'}}>Stack Navigation</Text>
      <Text style={mainStyles.header}>Mobile App</Text>
      <Text style={{ fontSize: 30, color: 'red', textAlign: 'center', fontWeight: 'bold' }}>
        Mobile App
      </Text>
      <Text style={mainStyles.header}>
        Header
      </Text>
      <Text style={{ fontSize: 20, color: 'green', textAlign: 'center' }}>
        du bist gut genug …..
      </Text>
      <Image source={require('./image/download.jpg')} style={{ width: 200, height: 200}} />
      <Link href='/src/education'><Button title="Education" /></Link>
      <Link href='/src/contact'><Button title="Contact" /></Link>
    </View>
  );
}
const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    textAlign: 'center',
    fontSize: 24,
  }
})


