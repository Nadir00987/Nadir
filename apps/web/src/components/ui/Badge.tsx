export function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'soft' | 'danger' }) {
  const styles = {
    default: 'bg-primary/10 text-primary',
    soft: 'bg-accent-soft text-accent',
    danger: 'bg-danger/10 text-danger',
  };
  return <span className={`text-xs px-2 py-1 rounded-full font-medium ${styles[variant]}`}>{children}</span>;
}