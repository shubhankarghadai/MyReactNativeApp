import { StyleSheet, Text, TextInput, View, Button } from 'react-native'
import React from 'react'

const App = () => {

    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');

    const [nameError, setNameError] = React.useState(false);
    const [emailError, setEmailError] = React.useState(false);

    const saveAPIData = async () => {

        if (!name) {
            setNameError(true);
        }else{
            setNameError(false);
        } 
  
        if (!email) {
            setEmailError(true);
        }else{
            setEmailError(false);
        }   
        if (!name || !email) {
            return false;
        }

    
    //API call
    console.warn('API call');
    const url = 'https://api.example.com/data';
    const result = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email })
    });

    };

    return (
        <View>
            <Text>hello,This is POST API with input field data </Text>
            <TextInput placeholder='Enter name' value={name} onChangeText={setName} />
            <TextInput placeholder='Enter email' value={email} onChangeText={setEmail}   />
            <Button title='Save Data' onPress={saveAPIData} />
            {nameError ? <Text style={{ color: 'red' }}>Name required</Text> : null}
            {emailError ? <Text style={{ color: 'red' }}>Email required</Text> : null}
        </View>
    )
}

export default App

const styles = StyleSheet.create({})

