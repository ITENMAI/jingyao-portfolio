import { useInView } from '../hooks'

/** 通用滚动入场容器 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  style,
  children,
  ...rest
}) {
  const [ref, inView] = useInView()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`.trim()}
      style={{ ...style, '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** 遮罩式上浮文字：一行一个 mask，逐行错开 */
export function MaskLine({ as: Tag = 'span', delay = 0, className = '', children }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <Tag ref={ref} className={`mask ${inView ? 'is-in' : ''} ${className}`.trim()}>
      <span style={{ '--d': `${delay}ms` }}>{children}</span>
    </Tag>
  )
}
