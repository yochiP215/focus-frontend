import React, { Component } from 'react'
import { Text, StyleSheet, View } from 'react-native'

export default class TopReviewers extends Component {
  render() {
    return (
      <View>
         <Text style={styles.header}>Top Reviewers</Text>
      </View>
    )
  }
}

const styles = StyleSheet.create({
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
      },
})
