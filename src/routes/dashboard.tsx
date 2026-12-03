import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const dashboardSrc = "/demo/elba-dashboard.html";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "ELBA — демо панели врача" },
      {
        name: "description",
        content: "Демонстрация панели медработника ELBA: пациенты по приоритету и журнал измерений",
      },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="flex h-dvh flex-col bg-background">
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-border px-4 text-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> На главную
        </Link>
        <span className="hidden text-muted-foreground sm:inline">
          Демо панели врача · данные условные
        </span>
        <a
          href={dashboardSrc}
          target="_blank"
          rel="noopener"
          className="ml-auto inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
        >
          Открыть отдельно <ArrowUpRight className="size-4" />
        </a>
      </div>
      <iframe
        src={dashboardSrc}
        title="ELBA: панель врача (демо)"
        className="w-full flex-1 border-0"
      />
    </div>
  );
}
