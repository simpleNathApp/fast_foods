import {SplashScreen, Stack} from "expo-router";
import "./globals.css"
import { useFonts}  from "expo-font";
import {useEffect} from "react";
import * as Sentry from '@sentry/react-native';
import useAuthSore from "@/store/auth.store";

Sentry.init({
  dsn: 'https://d10f50ab9c7af200c1f9c006c932857a@o4507800791678976.ingest.de.sentry.io/4511524607098960',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // Configure Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1,
  integrations: [Sentry.mobileReplayIntegration(), Sentry.feedbackIntegration()],

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__,
});

export default Sentry.wrap(function RootLayout() {

    const { isLoading, fetchAuthenticatedUser} = useAuthSore()

  const [fontLoaded,error] = useFonts({
        "Quicksand-Bold": require("../assets/fonts/Quicksand-Bold.ttf"),
        "Quicksand-Medium": require("../assets/fonts/Quicksand-Medium.ttf"),
        "Quicksand-Regular": require("../assets/fonts/Quicksand-Regular.ttf"),
        "Quicksand-SemiBold": require("../assets/fonts/Quicksand-SemiBold.ttf"),
        "Quicksand-Light": require("../assets/fonts/Quicksand-Light.ttf"),

      })

    useEffect(() =>{
        if (error) throw error;
        if (fontLoaded) SplashScreen.hideAsync();
},[fontLoaded,error])

useEffect(()=>{
    fetchAuthenticatedUser();
},[])
    if(!fontLoaded || isLoading) return null;

  return <Stack screenOptions={{ headerShown: false }}/>;
});


