import { useNavigate  } from "react-router";

export const tournamentData = { "zima_2024_2025": {name: "Зима 2024/2025", status: "progress"}};

export default function Tournament() {
  const tournament = tournamentData;
  let navigate = useNavigate();
  return (
  <div className="flex flex-col max-w-md justify-between grow-1">
    <div className="flex justify-between gap-2 grow-1">
      <div className="grow flex flex-col">
        <h1>{tournament.name}</h1>
        <p className="text-sm text-sky-300">{tournament.id}</p>
      </div>
      <div>{tournament.status}</div>
    </div>

    <button
      type="button"
      className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 cursor-pointer self-end"
      onClick={() => {
        navigate(-1);
      }}
    >Назад</button>
  </div>
  );
}
