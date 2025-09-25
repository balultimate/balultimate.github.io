import type { Route } from "./+types/error404";
import Error404 from "app/components/Error404";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "404 - Страница не найдена" },
    { name: "description", content: "404 - Страница не найдена" },
  ];
}

export default function Error404Page() {
  return <Error404/>;
}
