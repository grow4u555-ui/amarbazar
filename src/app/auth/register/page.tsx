'use client';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { signIn } from 'next-auth/react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';

export default function RegisterPage() {
  const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[confirm,setConfirm]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setError('');
    if(password.length<8){setError('Password must be at least 8 characters.');return;}
    if(password!==confirm){setError('Passwords do not match.');return;}
    setBusy(true);
    try {
      const response=await fetch('/api/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})});
      const data=await response.json();
      if(!response.ok){setError(data.error||'Could not create your account.');setBusy(false);return;}
      const result=await signIn('credentials',{email,password,redirect:false});
      if(result?.error){setError('Your account was created. Please sign in.');setBusy(false);return;}
      window.location.href='/';
    } catch {setError('Unable to create your account right now. Please try again.');setBusy(false);}
  }
  return <main className="auth-shell">
    <section className="auth-visual"><div><p className="eyebrow">Make room for good finds</p><h1>Your next favourite<br/>thing is out there.</h1><p>Create an account and make your everyday shopping a little more thoughtful.</p></div></section>
    <section className="auth-panel"><div className="auth-card">
      <Link href="/" className="brand-mark"><span className="brand-icon"><ShoppingBag size={19}/></span><span>Amar<span>Bazar</span><small>THE EVERYDAY MARKETPLACE</small></span></Link>
      <h2>Join AmarBazar.</h2><p>Create your free customer account to get started.</p>
      {error&&<div className="auth-error" role="alert">{error}</div>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name" required minLength={2}/></label>
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters" autoComplete="new-password" required minLength={8}/></label>
        <label>Confirm password<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Enter password again" autoComplete="new-password" required minLength={8}/></label>
        <button className="button-primary auth-submit" type="submit" disabled={busy}>{busy?'Creating account...':'Create account'} <ArrowRight size={16}/></button>
      </form>
      <div className="auth-switch">Already have an account? <Link href="/auth/login">Sign in</Link></div>
      <Link href="/" className="auth-back"><ArrowLeft size={14}/> Back to home</Link>
    </div></section>
  </main>;
}