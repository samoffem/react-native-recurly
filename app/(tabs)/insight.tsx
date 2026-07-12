import React from 'react';
import { Text } from 'react-native';

import { styled } from "nativewind";
import { SafeAreaView as RNView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNView)

const Insight = () => {
    return (
        <SafeAreaView className='flex-1 bg-background p-5'>
            <Text>Insight</Text>
        </SafeAreaView>
    )
}

export default Insight