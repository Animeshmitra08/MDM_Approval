import React from 'react'
import PendingRequest from './PendingRequest'
import { StatusBar } from 'react-native'

function HomeScreen() {
  return (
    <>
    <PendingRequest/>
    <StatusBar barStyle="dark-content"/>
    </>
  )
}

export default HomeScreen