import { useQuery } from "@tanstack/react-query";
import { AlertCircle, BarChart3, CalendarDays, FileSignature, RefreshCw, TrendingUp, UsersRound } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import {
  COMMERCIAL_FUNNEL_STAGES,
  commercialFunnelConversion,
  commercialFunnelDateRange,
  validateCommercialFunnelDates,
  type CommercialFunnelRow,
} from "@/lib/commercialFunnel";

const numberFormatter = new Intl.NumberFormat("pt-BR");
const percentFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const updatedAtFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});

const AdminRelatorioFunil = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const start = searchParams.get("inicio") ?? "";
  const end = searchParams.get("fim") ?? "";
  const dateError = validateCommercialFunnelDates(start, end);
  const range = commercialFunnelDateRange(start, end);

  const reportQuery = useQuery({
    queryKey: ["commercial-funnel-report", start, end],
    enabled: !dateError,
    queryFn: async (): Promise<CommercialFunnelRow[]> => {
      const { data, error } = await supabase.rpc("get_commercial_funnel_report", {
        p_data_inicio: range.start ?? undefined,
        p_data_fim: range.endExclusive ?? undefined,
      });
      if (error) throw error;
      return data ?? [];
    },
  });

  const rows = COMMERCIAL_FUNNEL_STAGES.map((stage) => ({
    ...stage,
    total: Number(reportQuery.data?.find((row) => row.etapa === stage.value)?.total_cards ?? 0),
  }));
  const initialCount = rows[0].total;
  const signedCount = rows[rows.length - 1].total;
  const conversion = commercialFunnelConversion(
    rows.map((row) => ({ etapa: row.value, total_cards: row.total })),
  );
  const maxCount = Math.max(...rows.map((row) => row.total), 0);
  const hasEntries = rows.some((row) => row.total > 0);

  const updateDate = (key: "inicio" | "fim", value: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });
  };

  const clearDates = () => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous);
      next.delete("inicio");
      next.delete("fim");
      return next;
    }, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-display font-bold">Relatório do Funil</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Cards que entraram em cada etapa do Painel Comercial, de Lead (em contato) até Contrato Assinado.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => reportQuery.refetch()}
          disabled={reportQuery.isFetching || !!dateError}
        >
          <RefreshCw className={reportQuery.isFetching ? "animate-spin" : ""} />
          Atualizar relatório
        </Button>
      </div>

      <Card>
        <CardContent className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto_auto] lg:items-end">
          <div className="space-y-2">
            <Label htmlFor="funnel-start">Data inicial</Label>
            <Input
              id="funnel-start"
              type="date"
              value={start}
              max={end || undefined}
              onChange={(event) => updateDate("inicio", event.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="funnel-end">Data final</Label>
            <Input
              id="funnel-end"
              type="date"
              value={end}
              min={start || undefined}
              onChange={(event) => updateDate("fim", event.target.value)}
            />
          </div>
          <Button variant="ghost" onClick={clearDates} disabled={!start && !end}>
            Limpar período
          </Button>
          <p className="flex items-center gap-2 text-xs text-muted-foreground lg:max-w-[220px] lg:pb-3">
            <CalendarDays className="h-4 w-4 shrink-0" />
            O período considera a data de entrada em cada etapa.
          </p>
        </CardContent>
      </Card>

      {dateError && (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>Período inválido</AlertTitle>
          <AlertDescription>{dateError}</AlertDescription>
        </Alert>
      )}

      {reportQuery.isError && !dateError && (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertTitle>Não foi possível carregar o relatório</AlertTitle>
          <AlertDescription>
            Tente atualizar o relatório. Se o problema continuar, verifique sua permissão de acesso ao Painel Comercial.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <UsersRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Entraram em Lead (em contato)</p>
              {reportQuery.isLoading && !dateError ? <Skeleton className="mt-1 h-8 w-20" /> : (
                <p className="text-2xl font-display font-bold">{numberFormatter.format(initialCount)}</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
              <FileSignature className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Contratos assinados</p>
              {reportQuery.isLoading && !dateError ? <Skeleton className="mt-1 h-8 w-20" /> : (
                <p className="text-2xl font-display font-bold">{numberFormatter.format(signedCount)}</p>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/20 text-primary">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Conversão em contrato</p>
              {reportQuery.isLoading && !dateError ? <Skeleton className="mt-1 h-8 w-20" /> : (
                <p className="text-2xl font-display font-bold">{percentFormatter.format(conversion)}%</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-lg font-display">Entradas por etapa</CardTitle>
              <CardDescription className="mt-1">
                Quantidade de cards diferentes que passaram por cada coluna.
              </CardDescription>
            </div>
            {reportQuery.dataUpdatedAt > 0 && (
              <p className="text-xs text-muted-foreground">
                Atualizado em {updatedAtFormatter.format(reportQuery.dataUpdatedAt)}
              </p>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {reportQuery.isLoading && !dateError ? (
            <div className="space-y-4" aria-label="Carregando funil">
              {COMMERCIAL_FUNNEL_STAGES.map((stage) => (
                <Skeleton key={stage.value} className="h-12 w-full" />
              ))}
            </div>
          ) : !hasEntries || dateError || reportQuery.isError ? (
            <div className="rounded-lg border border-dashed border-border py-10 text-center">
              <BarChart3 className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <p className="text-sm font-medium">Nenhum dado para exibir</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {dateError
                  ? "Corrija o período informado."
                  : reportQuery.isError
                    ? "Atualize o relatório para tentar novamente."
                    : "Nenhum card entrou no funil neste período."}
              </p>
            </div>
          ) : (
            <ol className="space-y-5">
              {rows.map((row, index) => {
                const percentage = initialCount > 0 ? (row.total / initialCount) * 100 : 0;
                const barWidth = maxCount > 0 ? (row.total / maxCount) * 100 : 0;
                return (
                  <li
                    key={row.value}
                    data-testid={`funnel-stage-${row.value}`}
                    className="grid gap-3 md:grid-cols-[250px_minmax(0,1fr)] md:items-center"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                          {index + 1}
                        </span>
                        <span className="text-sm font-medium">{row.label}</span>
                      </div>
                      <div className="shrink-0 text-right">
                        <span className="text-lg font-display font-bold">{numberFormatter.format(row.total)}</span>
                        <span className="ml-1 text-xs text-muted-foreground">cards</span>
                        <p className="text-[11px] text-muted-foreground">{percentFormatter.format(percentage)}% do início</p>
                      </div>
                    </div>
                    <div className="h-9 overflow-hidden rounded-md bg-muted" aria-hidden="true">
                      <div
                        className="h-full rounded-md bg-gradient-to-r from-primary to-accent transition-all duration-500"
                        style={{ width: `${barWidth}%`, minWidth: row.total > 0 ? "8px" : "0" }}
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
          <div className="mt-6 rounded-lg bg-muted/60 p-3 text-xs leading-relaxed text-muted-foreground">
            Cada card conta uma única vez por etapa, mesmo que tenha retornado a ela. Cards que pularam colunas aparecem somente nas etapas em que realmente entraram.
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminRelatorioFunil;
