import {View, Text, Button, Alert} from 'react-native'
import React, {useState} from 'react'
import {Link, router} from "expo-router";
import CustomInput from "@/components/CustomInput";
import CustomButton from "@/components/CustomButton";
//import {createUser} from "@/lib/appwrite";

const SignUp = () => {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({name: '', email: '', password: ''});

    const submit = async () => {
        /* const {name, email, password} = form;

         if (!name || !email || !password) return Alert.alert('Error', 'Please enter a valid name, email & password');

         setIsSubmitting(true);

         try {
             //Call Appwrite Sign Up function

             await createUser({name, email, password});

             router.replace('/')
         } catch (error: any) {
             Alert.alert('Error', error.message);
         } finally {
             setIsSubmitting(false);
         }
     }*/
        return (
            <View className="gap-8 bg-white rounded-lg p-5 mt-5">
                <CustomInput
                    placeholder='Enter Your full name'
                    value={form.name}
                    onChangeText={(text) => setForm((prev) => ({...prev, name: text}))}
                    label='Full Name'
                />
                <CustomInput
                    placeholder='Enter Your Email'
                    value={form.email}
                    onChangeText={(text) => setForm((prev) => ({...prev, email: text}))}
                    label='Email'
                    keyboardType='email-address'
                />
                <CustomInput
                    placeholder='Enter Your Password'
                    value={form.password}
                    onChangeText={(text) => setForm((prev) => ({...prev, password: text}))}
                    label='Password'
                    secureTextEntry={true}
                />
                <CustomButton
                    title='Sign up'
                    isLoading={isSubmitting}
                    onPress={submit}
                />
                <View className='flex justify-center -mt-2 flex-row gap-2'>
                    <Text className='base-regular text-gray-100'>
                        Already have have an account?
                    </Text>
                    <Link href='/sign-in' className='base-bold text-primary'>Sign In</Link>
                </View>
            </View>
        )
    }
}
export default SignUp