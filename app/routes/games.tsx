import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Игры" },
    { name: "description", content: "Список игры тура" },
  ];
}

export default function Games() {
  return <p>Это игры тура</p>;
}
