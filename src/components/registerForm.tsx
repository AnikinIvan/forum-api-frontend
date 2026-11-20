import { useForm } from 'react-hook-form'
import type { AuthFormData } from '../types/authForm'
import { useRegisterMutation } from '../api/baseApi'


export function RegisterForm() {
    const { register, handleSubmit } = useForm<AuthFormData>()
    const [registerUser] = useRegisterMutation()

    const onSubmit = async (data: AuthFormData) => {
        try {
            await registerUser(data)
            alert('Registration successful!')
        } catch (error) {
            alert('Registration failed!')
        }
    }

    return (
        <form className = "reg-form" onSubmit={handleSubmit(onSubmit)}>
            <input className = "input" {...register('email')} type="email" placeholder = "email"/>
            <input className = "input" {...register('password')} type= "password" placeholder = "password" />
            <button className = "submit-register" type = "submit">register</button>
        </form>
    )
}