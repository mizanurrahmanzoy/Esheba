import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Image } from 'react-native';
import { icons } from '../../constants/icons';

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarLabel: 'Home',
            tabBarIcon: () => <Text>
            <Image source={icons.home} style={{ width: 20, height: 20 }} />
            </Text>,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          tabBarLabel: 'Settings',
            tabBarIcon: () => <Text>
            <Image source={icons.settings} style={{ width: 20, height: 20 }} />
          </Text>,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarLabel: 'Profile',
          title: 'User Profile',
          tabBarIcon: () => <Text>
            <Image source={icons.profile} style={{ width: 20, height: 20 }} />
          </Text>,
        }}
      />
    </Tabs>
  )
}

export default _layout