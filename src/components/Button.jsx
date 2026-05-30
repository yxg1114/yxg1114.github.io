import React from 'react'
import './Button.css'

function Button({ 
  children, 
  variant = 'filled', 
  size = 'medium',
  type = 'button',
  onClick,
  href,
  className = '',
  ...props 
}) {
  const baseClass = 'btn'
  const variantClass = `btn-${variant}`
  const sizeClass = `btn-${size}`
  const classes = `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim()

  // If href is provided, render as link
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  // Otherwise render as button
  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  )
}

export default Button
