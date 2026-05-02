import React from 'react';
const Select=(props)=><select {...props} className={`w-full border border-gray-200 rounded-lg px-3 py-2 text-sm ${props.className||''}`}>{props.children}</select>;
export default Select;
