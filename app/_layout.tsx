import { Stack } from 'expo-router';
     import 'nativewind';

     export default function Layout() {
       return (
         <Stack
           screenOptions={{
             headerShown: false,
           }}
         />
       );
     }