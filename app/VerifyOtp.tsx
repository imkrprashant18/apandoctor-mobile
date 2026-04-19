import AuthLayout from '@/screens/auth/AuthLayout'
import VerifyScreen from '@/screens/auth/VerifyOTP'
import React from 'react'

const VerifyOtp = () => {
        return (
                <AuthLayout authentication={false}>
                        <VerifyScreen />
                </AuthLayout>
        )
}

export default VerifyOtp

