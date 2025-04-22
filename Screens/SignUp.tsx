import React from "react";
import { View, Text, StyleSheet} from 'react-native';

const SignUp = () => {

    return (
        <View style={style.container}>
            <Text>This is SignUp component</Text>
        </View>
    )
};
const style = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1
    },
});

export default SignUp;;