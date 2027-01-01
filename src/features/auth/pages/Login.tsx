import { loginSchema } from "../schema";

const Login = () => {

  console.log(loginSchema.safeParse({ email: 'abc', password: '' }))
  
  return (
    <div>Login</div>
  )
}

export default Login