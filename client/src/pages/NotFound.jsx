import React from 'react';
import { Link } from 'react-router-dom';
export default function NotFound(){ return <div className='min-h-screen flex items-center justify-center'><div className='text-center'><div className='text-5xl'>404</div><Link to='/' className='text-brand-600'>Go home</Link></div></div>; }
