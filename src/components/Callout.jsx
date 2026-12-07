// variant: insight | success | warning | danger | framework
export default function Callout({ variant = 'insight', children }) {
  return <div className={`${variant}-box`}>{children}</div>;
}
