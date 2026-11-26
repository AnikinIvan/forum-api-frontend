import { useForm } from 'react-hook-form'
import type { AuthFormData } from '../types/authForm'
import { useAuthMutation } from '../api/baseApi'


export function AuthForm() {
    const { register, handleSubmit, setError, formState: { errors }} = useForm<AuthFormData>({mode: "onChange"})
    const [authUser] = useAuthMutation()

    const onSubmit = async (data: AuthFormData) => {
        try {
            await authUser(data).unwrap()
            alert('Authorization successful!')
        } catch (error: any) {
            if (error.status === 401) {
                setError("root", {
                    message: "Wrong email or password"
                })
            }
        }
    }

    return (
        <form className = "auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <input type="email" placeholder="email" className="input" {...register('email', {required: "Email is required",
            validate: (value) => {
                if (!value.includes("@") || !value.includes(".")) {
                    return "Введіть email користувача."
                }
                return true
            }})} />
            {errors.email && <p>{errors.email.message}</p>}
            <input className = "input" {...register('password', {required: "Password is required"})} type= "password" placeholder = "password" />
            {errors.password && <p>{errors.password.message}</p>}
            {errors.root && <p>{errors.root.message}</p>}
            <button className = "submit-auth" type = "submit">Login</button>
        </form>
    )
}