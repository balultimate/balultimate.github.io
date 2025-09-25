import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Балтийская любительская лига Алтимата" },
    { name: "description", content: "Балтийская любительская лига Алтимата" },
  ];
}

export default function Home() {

  return (
    <h1>Dashboard</h1>
  );
}
