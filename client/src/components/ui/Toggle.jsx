import React from 'react';
const Toggle=({value,onChange})=><button onClick={()=>onChange?.(!value)} className={`w-10 h-6 rounded-full relative ${value?'bg-brand-600':'bg-gray-200'}`}><span className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value?'left-5':'left-1'}`}/></button>;
export default Toggle;
