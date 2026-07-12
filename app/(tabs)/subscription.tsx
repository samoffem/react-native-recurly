import { styled } from 'nativewind'
import React from 'react'
import { Text, View } from 'react-native'
import { SafeAreaView as RNView } from 'react-native-safe-area-context'

const SafeAreaView = styled(RNView)
const Subscription = () => {
    return (
        <SafeAreaView className='flex-1 bg-background p-5'>
            <View>
                <Text>Subscription</Text>
            </View>


        </SafeAreaView>
    )
}

export default Subscription