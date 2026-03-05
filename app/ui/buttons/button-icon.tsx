// components/ButtonIcon.tsx
import BaseButton from "./base-button";

export default function ButtonIcon(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <BaseButton {...props} variant="icon" />;
}