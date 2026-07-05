import { Link } from 'react-router-dom'

function Button({ to, children, variant = 'primary', className = '', ...props }) {
  const classes = `button button--${variant} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
