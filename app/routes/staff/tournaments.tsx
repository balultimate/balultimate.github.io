import { Link } from "react-router";
import type { Route } from "./+types/home";

export const tournamentData = { "zima_2024_2025": {name: "Зима 2024/2025", status: "progress"}};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Турниры" },
    { name: "description", content: "Список турниров" },
  ];
}

export async function clientLoader() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(tournamentData);
    }, 100)
  });
}

export default function Tournaments({
  loaderData,
}: Route.ComponentProps) {

  return (
  <ul className="flex flex-col max-w-md">
    {
      Object.entries(loaderData).map(([key, value]) => {
        return (
          <li key={key} className="px-[1rem] py-[.5rem]">
            <Link to={`/tournaments/${key}`}>{value.name} ({value.status})</Link>
          </li>
        );
      })
    }
  </ul>
  );
}
