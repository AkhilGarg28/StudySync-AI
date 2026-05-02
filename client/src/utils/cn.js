/**
 * Class name utility for merging conditional classes and resolving Tailwind CSS conflicts
 * Combines functionality of clsx (conditional classes) and tailwind-merge (conflict resolution)
 * 
 * @param {...(string|Object|Array|undefined|null|boolean)} inputs - Class names or conditional objects
 * @returns {string} Merged class names with conflicts resolved
 * 
 * @example
 * cn('px-2 py-1', 'px-4') // => 'py-1 px-4' (px-4 overrides px-2)
 * cn('text-red-500', condition && 'text-blue-500') // => 'text-blue-500' if condition is true
 * cn({ 'bg-blue-500': true, 'bg-red-500': false }) // => 'bg-blue-500'
 */

// Tailwind class prefixes that can conflict with each other
const TAILWIND_GROUPS = {
  // Spacing
  p: /^p-/,
  px: /^px-/,
  py: /^py-/,
  pt: /^pt-/,
  pr: /^pr-/,
  pb: /^pb-/,
  pl: /^pl-/,
  m: /^m-/,
  mx: /^mx-/,
  my: /^my-/,
  mt: /^mt-/,
  mr: /^mr-/,
  mb: /^mb-/,
  ml: /^ml-/,
  
  // Sizing
  w: /^w-/,
  h: /^h-/,
  'min-w': /^min-w-/,
  'min-h': /^min-h-/,
  'max-w': /^max-w-/,
  'max-h': /^max-h-/,
  
  // Typography
  text: /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/,
  'text-color': /^text-(?!xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)/,
  font: /^font-/,
  leading: /^leading-/,
  tracking: /^tracking-/,
  
  // Colors
  bg: /^bg-/,
  border: /^border-(?!t-|r-|b-|l-|x-|y-|solid|dashed|dotted|double|hidden|none|\d)/,
  'border-t': /^border-t-/,
  'border-r': /^border-r-/,
  'border-b': /^border-b-/,
  'border-l': /^border-l-/,
  'border-x': /^border-x-/,
  'border-y': /^border-y-/,
  'border-width': /^border-(\d|solid|dashed|dotted|double|hidden|none)$/,
  
  // Flexbox & Grid
  flex: /^flex-/,
  justify: /^justify-/,
  items: /^items-/,
  content: /^content-/,
  self: /^self-/,
  gap: /^gap-/,
  'gap-x': /^gap-x-/,
  'gap-y': /^gap-y-/,
  
  // Position
  position: /^(static|fixed|absolute|relative|sticky)$/,
  top: /^top-/,
  right: /^right-/,
  bottom: /^bottom-/,
  left: /^left-/,
  inset: /^inset-/,
  
  // Display
  display: /^(block|inline-block|inline|flex|inline-flex|grid|inline-grid|hidden)$/,
  
  // Border radius
  rounded: /^rounded(-t|-r|-b|-l|-tl|-tr|-br|-bl)?(-none|-sm|-md|-lg|-xl|-2xl|-3xl|-full)?$/,
  
  // Shadow
  shadow: /^shadow/,
  
  // Opacity
  opacity: /^opacity-/,
  
  // Z-index
  z: /^z-/,
  
  // Overflow
  overflow: /^overflow-/,
  'overflow-x': /^overflow-x-/,
  'overflow-y': /^overflow-y-/,
};

/**
 * Converts input to array of class names
 */
function toClassArray(input) {
  if (!input) return [];
  
  if (typeof input === 'string') {
    return input.split(' ').filter(Boolean);
  }
  
  if (Array.isArray(input)) {
    return input.flatMap(toClassArray);
  }
  
  if (typeof input === 'object') {
    return Object.entries(input)
      .filter(([, value]) => Boolean(value))
      .map(([key]) => key);
  }
  
  return [];
}

/**
 * Determines which group a class belongs to
 */
function getClassGroup(className) {
  for (const [group, pattern] of Object.entries(TAILWIND_GROUPS)) {
    if (pattern.test(className)) {
      return group;
    }
  }
  return null;
}

/**
 * Merges classes and resolves conflicts
 */
function mergeClasses(classes) {
  const classMap = new Map();
  const ungroupedClasses = [];
  
  // Process each class
  for (const className of classes) {
    const group = getClassGroup(className);
    
    if (group) {
      // If class belongs to a group, store it (later ones override earlier ones)
      classMap.set(group, className);
    } else {
      // If class doesn't belong to a group, keep it
      if (!ungroupedClasses.includes(className)) {
        ungroupedClasses.push(className);
      }
    }
  }
  
  // Combine grouped and ungrouped classes
  return [...classMap.values(), ...ungroupedClasses].join(' ');
}

/**
 * Main cn function - merges class names with conflict resolution
 */
export function cn(...inputs) {
  const classes = inputs.flatMap(toClassArray);
  return mergeClasses(classes);
}

export default cn;
