import React from 'react';
const ProgressBar=({value=0})=><div className='h-2 bg-gray-100 rounded-full overflow-hidden'><div className='h-full bg-brand-600 rounded-full' style={{width:`${Math.max(0,Math.min(100,value))}%`}}/></div>;
export default ProgressBar;
