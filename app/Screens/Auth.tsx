import React from "react";
import { View, Text, StyleSheet, Image } from 'react-native';

const Auth = () => {
   
    return(
<View style={style.container}>
    <Text>this is Auth component</Text>
</View>
    )
};

const style=StyleSheet.create({
    container: {
                alignItems: 'center',
                justifyContent: 'center',
                flex: 1
            },
   } );

export default Auth;