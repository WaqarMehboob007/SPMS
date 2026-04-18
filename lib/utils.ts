/**
 * Utility Functions
 * 
 * Purpose: Provide common helper functions used throughout the application
 */

import { clsx, type ClassValue } from 'clsx'
import { twMerge} from 'tailwind-merge'

/**
 * cn - Combine and merge Tailwind CSS class names
 * 
 * Purpose: 
 * 1. Merges multiple class name inputs using clsx
 * 2. Resolves Tailwind CSS conflicts (e.g., if a later class overrides an earlier one)
 * 3. Provides type-safe class name concatenation
 * 
 * This pattern is commonly used in shadcn/ui and modern React component libraries
 * to handle dynamic styling without class conflicts
 * 
 * Usage Examples:
 * cn('px-2 py-1', isActive && 'bg-blue-500', 'px-4') // 'py-1 bg-blue-500 px-4'
 * cn('w-10 h-10', isLarge && 'w-20 h-20') // Properly merges size classes
 * 
 * @param {...ClassValue[]} inputs - Variable number of class name inputs
 * @returns {string} Merged and deduplicated Tailwind class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
