import { useCountUp, useInView } from '../hooks.js';

export default function CountUp({ to, suffix = '' }) {
  const [ref, seen] = useInView(0.4);
  const value = useCountUp(to, seen, 1300);
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
