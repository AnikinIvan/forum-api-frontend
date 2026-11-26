import { useForm } from 'react-hook-form'
import type { AuthFormData } from '../types/authForm'
import { useRegisterMutation } from '../api/baseApi'


export function RegisterForm() {
    const { register, handleSubmit, setError, formState: { errors }} = useForm<AuthFormData>({ mode: "onChange" })
    const [registerUser] = useRegisterMutation()

    const onSubmit = async (data: AuthFormData) => {
        try {
            await registerUser(data).unwrap()
            alert('Registration successful!')
        } catch (error) {
            console.log(error)
            console.log(error.status)
            if (error.status === 409) {
                setError("email", {
                    message: "This email is already being used"
            })}else{
                alert("Registration failed!")
            }
        }
    }

    return (
        <form className = "reg-form" onSubmit={handleSubmit(onSubmit)}>
            <input type="email" placeholder="email" className="input" {...register('email', {required: "Email is required",
                    validate: (value) => {
                        if (!value.includes("@") || !value.includes(".")) {
                            return "Invalid email"
                        }
                        return true
                    }
                })}/>
                {errors.email && <p>{errors.email.message}</p>}
            <input className = "input" {...register('password')} type= "password" placeholder = "password" />
            <button className = "submit-register" type = "submit">Register</button>
        </form>
    )
}