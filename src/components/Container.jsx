import { cn } from '../lib/utils'

const Container = ({ children, className }) => {
  return (
    <div className={cn('mx-auto max-w-screen-2xl px-6 lg:px-20', className)}>
      {children}
    </div>
  )
}

export default Container
