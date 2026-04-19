import AuthLayout from '@/screens/auth/AuthLayout'
import LoginScreen from '@/screens/auth/Login'
import React from 'react'

const Login = () => {
        return (
                <AuthLayout authentication={false}>
                        <LoginScreen />
                </AuthLayout>
        )
}

export default Login
