export default function Button({ children, variant = 'primary', href, className = '', type, ...props }) {
  const classes = `button ${variant} ${className}`.trim()

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type ?? 'button'} className={classes} {...props}>
      {children}
    </button>
  )
}
