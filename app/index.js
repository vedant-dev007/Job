import { useState } from "react";

import { View, ScrollView, SafeAreaView } from "react-native-web";
import { Stack, useRouter } from "expo-router";
import { COLORS, icons, images, SIZES } from "../constants";

import { Nearbyjobs, Popularjobs, Tapjobs } from "../components";

const Home = () => {
    const router = useRouter();
   
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightGray4 }}>
            <Stack.Screen options={{ 
                headerStyle: {
                    backgroundColor: COLORS.primary,
                },
            }} />
            <ScrollView>
                <View style={{ padding: SIZES.padding }}>
                    <Nearbyjobs />
                    <Popularjobs />
                    <Tapjobs />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

export default Home;