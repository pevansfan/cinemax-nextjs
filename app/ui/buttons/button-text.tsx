// components/ButtonText.tsx
import BaseButton from "./base-button";

export default function ButtonText(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <BaseButton {...props} variant="text" />;
}