'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { signIn } from 'next-auth/react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';

export default function LoginPage() {
  const [email,setEmail]=useState(''), [password,setPassword]=useState(''), [error,setError]=useState(''), [busy,setBusy]=useState(false);
  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const result=await signIn('credentials',{email,password,redirect:false});
      if(result?.error){setError('Email or password is incorrect, or your account is not active.');setBusy(false);return;}
      window.location.href='/';
    } catch {setError('Unable to sign in right now. Please try again.');setBusy(false);}
  }
  return <main className="auth-shell">
    <section className="auth-visual"><div><p className="eyebrow">Welcome back to AmarBazar</p><h1>Good finds are<br/>closer than you think.</h1><p>Sign in to continue discovering products and independent sellers picked for everyday life.</p></div></section>
    <section className="auth-panel"><div className="auth-card">
      <Link href="/" className="brand-mark"><span className="brand-icon"><ShoppingBag size={19}/></span><span>Amar<span>Bazar</span><small>THE EVERYDAY MARKETPLACE</small></span></Link>
      <h2>Welcome back.</h2><p>Enter your details to access your AmarBazar account.</p>
      {error&&<div className="auth-error" role="alert">{error}</div>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required/></label>
        <button className="button-primary auth-submit" type="submit" disabled={busy}>{busy?'Signing in...':'Sign in'} <ArrowRight size={16}/></button>
      </form>
      <div className="auth-divider">OR CONTINUE WITH</div>
      <div className="auth-social"><button type="button" onClick={()=>signIn('google',{callbackUrl:'/'})}>Continue with Google</button><button type="button" onClick={()=>signIn('github',{callbackUrl:'/'})}>Continue with GitHub</button></div>
      <div className="auth-switch">New to AmarBazar? <Link href="/auth/register">Create an account</Link></div>
      <Link href="/" className="auth-back"><ArrowLeft size={14}/> Back to home</Link>
    </div></section>
  </main>;
}