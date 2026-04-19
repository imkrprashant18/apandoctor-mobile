import AuthLayout from '@/screens/auth/AuthLayout'
import SignUpScreen from '@/screens/auth/Register'
import React from 'react'

const SignUp = () => {
        return (
                <AuthLayout authentication={false}>
                        <SignUpScreen />
                </AuthLayout>
        )
}

export default SignUp
