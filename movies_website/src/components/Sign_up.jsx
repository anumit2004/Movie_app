import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signupUser } from '../appwrite'
import avatar from '../assets/avatar.png'
import duck from '../assets/duck.png'
import gamer from '../assets/gamer.png'
import giraffe from '../assets/giraffe.png'
import lion from '../assets/lion.png'
import girl from '../assets/girl.png'
import man from '../assets/man.png'
import penguin from '../assets/penguin.png'
import woman_1 from '../assets/woman_1.png'
import woman from '../assets/woman.png'

const Sign_up = () => {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    avatar: '',
  })
  const [avatarSelection, setAvatarSelection] = useState(null)
  const [alert, setAlert] = useState({
    type: '',
    message: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const result = await signupUser(form.name, form.email, form.password, form.avatar)

      if (result && result.$id) {
        setAlert({
          type: 'success',
          message: 'Sign up successful! Redirecting...',
        })

        const userName = form.name
        const avatarUrl = avatarSelection || avatar
        localStorage.setItem('userAvatar', avatarUrl);
        setForm({ name: '', email: '', password: '', avatar: '' })
        

        setTimeout(() => {
          navigate('/', { replace: true, state: { name: userName ,avatar:avatarUrl} })
        }, 1000)
      } else {
        setAlert({
          type: 'error',
          message: 'Sign up failed. Please try again.',
        })
      }
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.message || 'An error occurred during sign up. Please try again.',
      })
    }
  }

  return (
    <main className='min-h-screen relative bg-primary'>
      <div className='pattern' />

      <section className='wrapper flex items-center justify-center'>
        <div className='w-full max-w-md rounded-2xl bg-dark-100/95 p-6 sm:p-8 shadow-inner shadow-light-100/10 border border-light-100/10'>
          <h2 className='text-center mb-2'>Create Account</h2>
          <p className='text-center text-light-200 mb-6'>
            Join Milena and start discovering movies.
          </p>

          {alert.message && (
            <div
              className={
                alert.type === 'success'
                  ? 'mb-4 rounded-lg border px-3 py-2 text-sm bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
                  : 'mb-4 rounded-lg border px-3 py-2 text-sm bg-red-500/15 text-red-300 border-red-400/40'
              }
            >
              {alert.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label htmlFor='name' className='block text-sm text-light-200 mb-1'>
                Full Name
              </label>
              <input
                id='name'
                name='name'
                type='text'
                value={form.name}
                onChange={handleChange}
                required
                className='w-full rounded-lg bg-light-100/5 border border-light-100/10 px-3 py-2 text-white placeholder-light-200 outline-none focus:ring-2 focus:ring-light-100/30'
                placeholder='John Doe'
              />
            </div>

            <div>
              <label htmlFor='email' className='block text-sm text-light-200 mb-1'>
                Email
              </label>
              <input
                id='email'
                name='email'
                type='email'
                value={form.email}
                onChange={handleChange}
                required
                className='w-full rounded-lg bg-light-100/5 border border-light-100/10 px-3 py-2 text-white placeholder-light-200 outline-none focus:ring-2 focus:ring-light-100/30'
                placeholder='you@example.com'
              />
            </div>

            <div>
              <label htmlFor='password' className='block text-sm text-light-200 mb-1'>
                Password
              </label>
              <input
                id='password'
                name='password'
                type='password'
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
                className='w-full rounded-lg bg-light-100/5 border border-light-100/10 px-3 py-2 text-white placeholder-light-200 outline-none focus:ring-2 focus:ring-light-100/30'
                placeholder='At least 6 characters'
              />
            </div>
            <div> 
              <p className='text-sm text-light-200 mb-1'>Choose an avatar (optional)</p>
              <div className='pl-2'>
                <div className='flex gap-4 overflow-x-auto py-1'>
                  {[avatar, duck, gamer, giraffe,girl].map((img, index)=>{
                  return (
                    <button type= 'button' onClick={()=> setAvatarSelection(img)}>
                      <img src ={img} alt = {`avatar-${index}`} key={index} className={`w-15 h-15 rounded-full cursor-pointer border-4 hover:border-light-100 transition ${avatarSelection === img ?'border-emerald-500': 'border-transparent'}`}  />
                    </button>
                    
                  )
                })
                }
                </div>
                <div className='flex gap-4 overflow-x-auto py-1'>
                  {[lion, man, penguin, woman_1,woman ].map((img, index)=>{
                  return (
                    <button type= 'button'  onClick={()=> setAvatarSelection(img)}>

                      <img src ={img} alt = {`avatar-${index}`} key={index} className={`w-15 h-15 rounded-full cursor-pointer border-4 hover:border-light-100/50 transition ${avatarSelection === img ? 'border-emerald-500':'border-transparent' }`} />
                    </button>
                    
                  )
                })
                }

                </div>
              

                </div>
            </div>
            <button
              type='submit'
              className='w-full rounded-lg bg-light-100 text-dark-100 font-semibold py-2.5 hover:opacity-90 transition'
            >
              Sign Up
            </button>
          </form>

          <p className='mt-4 text-center text-sm text-light-200'>
            Already have an account?{' '}
            <Link to='/' className='text-white underline underline-offset-4'>
              Back to Home
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}

export default Sign_up