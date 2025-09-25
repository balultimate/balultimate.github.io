import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Туры" },
    { name: "description", content: "Список туров" },
  ];
}

export default function Rounds() {
  return <p>Список туров турнира</p>;
}
