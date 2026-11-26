import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SIGNED_CONTRACT_EXTENSIONS, validateSignedContract } from "@/lib/commercialPanel";

interface Props {
  open: boolean;
  leadName: string;
  /** Retorna false quando não foi possível salvar; o diálogo continua aberto. */
  onConfirm: (date: string, file: File) => Promise<boolean>;
  onCancel: () => void;
}

const todayLocal = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
};

export const SignedContractDialog = ({ open, leadName, onConfirm, onCancel }: Props) => {
  const [date, setDate] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) { setDate(""); setFile(null); setError(""); }
  }, [open]);

  const confirm = async () => {
    const validationError = validateSignedContract({ date, file });
    if (validationError || !file) { setError(validationError || "Anexe o contrato assinado."); return; }
    setSaving(true);
    try {
      const ok = await onConfirm(date, file);
      if (!ok) setError("Não foi possível registrar o contrato. O card não foi movido. Tente novamente.");
    } catch {
      setError("Não foi possível registrar o contrato. O card não foi movido. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v && !saving) onCancel(); }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Registrar contrato assinado</DialogTitle>
          <DialogDescription>
            Para mover <strong>{leadName}</strong> para Contrato Assinado, informe a data de assinatura e anexe o contrato assinado.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="data-assinatura-contrato">Data de assinatura do contrato *</Label>
            <Input id="data-assinatura-contrato" type="date" max={todayLocal()} disabled={saving} value={date}
              onChange={(e) => { setDate(e.target.value); setError(""); }} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="arquivo-contrato-assinado">Contrato assinado *</Label>
            <Input id="arquivo-contrato-assinado" type="file" disabled={saving}
              accept={SIGNED_CONTRACT_EXTENSIONS.map((e) => `.${e}`).join(",")}
              onChange={(e) => { setFile(e.target.files?.[0] ?? null); setError(""); }} />
            <p className="text-xs text-muted-foreground">PDF, Word ou imagem (JPG/PNG), até 20 MB.</p>
          </div>
          {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onCancel} disabled={saving}>Cancelar</Button>
          <Button onClick={confirm} disabled={saving}>{saving ? "Enviando..." : "Registrar e mover"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
