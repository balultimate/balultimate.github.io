import type { Route } from "./+types/staff";

import {
  Outlet
} from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Балтийская любительская лига Алтимата" },
    { name: "description", content: "Балтийская любительская лига Алтимата" },
  ];
}

export default function StaffLayout() {

  return (
    <div>
      <div>
        Это Layout staff
      </div>
      <Outlet/>
    </div>
  );
}
