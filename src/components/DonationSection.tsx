import { useState } from "react";
import { Check, Copy, HeartHandshake, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SITE_LINKS } from "@/data/siteContent";

const ACCOUNT_NUMBER_RAW = "324425266521234";
const ACCOUNT_NUMBER_DISPLAY = "3244 2526 6521 234";

const NOMINAL_PRESETS = [
  { label: "Rp 50.100", base: "Rp 50.000 + kode unik 100" },
  { label: "Rp 100.100", base: "Rp 100.000 + kode unik 100" },
  { label: "Rp 300.100", base: "Rp 300.000 + kode unik 100" },
  { label: "Rp 500.100", base: "Rp 500.000 + kode unik 100" },
];

export function DonationSection() {
  const [copied, setCopied] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(NOMINAL_PRESETS[0]);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(ACCOUNT_NUMBER_RAW);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = ACCOUNT_NUMBER_RAW;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="donasi"
      className="border-y border-border bg-[#f2efe9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Narrative & quick nominal selector */}
          <div className="lg:col-span-6">
            <Badge variant="gold" className="mb-4">
              <HeartHandshake className="h-3.5 w-3.5" />
              Donasi Pendidikan & Kegiatan
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Sisihkan untuk Dapat Lebih
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Kontribusi Anda membuka pintu harapan, pendidikan, dan perubahan
              positif bagi kegiatan alumni serta adik-adik penerus di lingkungan
              CT ARSA Foundation.
            </p>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Contoh Nominal dengan Kode Unik (+100 Rupiah)
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {NOMINAL_PRESETS.map((preset) => {
                  const isActive = preset.label === selectedPreset.label;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setSelectedPreset(preset)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-all cursor-pointer tabular-nums ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-xs"
                          : "border-border bg-card text-foreground hover:border-primary/50"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Info className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>
                  Nominal terpilih: <strong className="text-foreground">{selectedPreset.label}</strong>{" "}
                  ({selectedPreset.base}) agar memudahkan pencatatan donasi kegiatan.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Single clean official Bank Mega card */}
          <div className="lg:col-span-6">
            <Card className="overflow-hidden border-border shadow-md">
              <CardHeader className="flex flex-row items-center justify-between gap-4 bg-secondary/60 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Rekening Resmi Donasi Kegiatan
                  </p>
                  <CardTitle className="mt-1 text-lg">
                    CTARSA FOUNDATION
                  </CardTitle>
                </div>
                <div className="flex h-12 items-center rounded-lg border border-border bg-card px-3">
                  <img
                    src="/images/bank-mega.png"
                    alt="Logo Bank Mega"
                    className="h-8 w-auto object-contain"
                  />
                </div>
              </CardHeader>

              <CardContent className="space-y-5 pt-6">
                <div className="rounded-lg border border-border bg-background p-4">
                  <p className="text-xs font-medium text-muted-foreground">
                    Nomor Rekening Bank Mega
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-2xl font-bold tracking-wider text-foreground tabular-nums">
                      {ACCOUNT_NUMBER_DISPLAY}
                    </span>
                    <Button
                      type="button"
                      variant={copied ? "dark" : "default"}
                      size="sm"
                      onClick={handleCopyAccount}
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Tersalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Salin Nomor Rekening
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
                  <span>
                    Tambahkan <strong className="text-foreground">Rp 100</strong> di akhir nominal transfer.
                  </span>
                  <a
                    href={`mailto:${SITE_LINKS.adminEmail}?subject=Konfirmasi%20Donasi%20IKA%20SMAUCTAF`}
                    className="font-semibold text-primary hover:underline"
                  >
                    Konfirmasi via {SITE_LINKS.adminEmail}
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
