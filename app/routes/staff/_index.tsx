import type { Route } from "./+types/staff";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Балтийская любительская лига Алтимата" },
    { name: "description", content: "Балтийская любительская лига Алтимата" },
  ];
}

export default function Staff() {

  return (
    <div>
      Staff главная
    </div>
  );
}
