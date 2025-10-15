import { SignIn } from '@clerk/nextjs'
import { redirect } from 'next/navigation'
import { currentUser } from '@clerk/nextjs/server'

export default async function SignInPage() {
  const user = await currentUser()
  
  // Si el usuario ya está autenticado, redirigir al dashboard
  if (user) {
    redirect('/dashboard')
  }

  return (
    <SignIn 
      routing="path"
      path="/sign-in"
      redirectUrl="/dashboard"
      signUpUrl="/sign-up"
    />
  )
}