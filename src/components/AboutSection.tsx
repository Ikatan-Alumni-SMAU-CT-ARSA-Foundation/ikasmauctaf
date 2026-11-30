import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MISSION_POINTS = [
  "Menjadi jembatan komunikasi dan silaturahmi berkelanjutan bagi alumni SMAU CT ARSA Foundation Deli Serdang dan Sukoharjo.",
  "Menyediakan informasi valid seputar beasiswa, lowongan kerja, pengembangan karir, dan kegiatan sosial almamater.",
  "Menyelenggarakan tata kelola organisasi yang transparan, partisipatif, dan akuntabel melalui sistem digital seperti Portal E-Voting resmi.",
  "Menggerakkan kontribusi nyata alumni untuk mendukung pendidikan generasi penerus di lingkungan CT ARSA Foundation.",
];

export function AboutSection() {
  return (
    <section id="tentang" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Authentic graduation photography */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl border border-border bg-card p-2 shadow-sm">
            <img
              src="/images/wisuda_smau.png"
              alt="Momen wisuda lulusan SMA Unggulan CT ARSA Foundation"
              className="aspect-[5/4] w-full rounded-lg object-cover"
            />
            <div className="flex items-center justify-between px-3 py-3 text-xs text-muted-foreground">
              <span>Wisuda SMA Unggulan CT ARSA Foundation</span>
              <span className="font-semibold text-primary">Deli Serdang & Sukoharjo</span>
            </div>
          </div>
        </div>

        {/* Right: Structured organizational narrative with shadcn Tabs */}
        <div className="lg:col-span-6">
          <Badge variant="gold" className="mb-4">
            Tentang Organisasi
          </Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Apa Itu IKA SMAU CT ARSA Foundation?
          </h2>

          <Tabs defaultValue="tentang" className="mt-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tentang">Profil</TabsTrigger>
              <TabsTrigger value="visi-misi">Visi & Misi</TabsTrigger>
              <TabsTrigger value="ekosistem">Ekosistem</TabsTrigger>
            </TabsList>

            <TabsContent value="tentang" className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-foreground">
                  Ikatan Alumni SMA Unggulan CT ARSA Foundation (IKA SMAUCTAF)
                </strong>{" "}
                adalah organisasi resmi yang menghubungkan seluruh lulusan SMA
                Unggulan CT ARSA Foundation lintas angkatan dan lintas kampus.
              </p>
              <p>
                Melalui portal resmi <code className="rounded bg-secondary px-1.5 py-0.5 text-sm font-medium text-foreground">ikasmauctaf.or.id</code>,
                para alumni dapat tetap terhubung, berbagi informasi akademik dan
                karir, menjaga kenangan kebersamaan selama masa pendidikan, serta
                berpartisipasi aktif dalam pengambilan keputusan organisasi.
              </p>
            </TabsContent>

            <TabsContent value="visi-misi" className="space-y-4">
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Visi Bersama
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
                  Mewujudkan jejaring alumni yang solid, berintegritas, dan
                  berdampak nyata bagi kemajuan almamater serta masyarakat Indonesia.
                </p>
              </div>
              <ul className="space-y-2.5">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="ekosistem" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-semibold text-foreground">Portal Informasi</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Kabar alumni, peluang lowongan kerja, info beasiswa, dan dokumentasi kegiatan lintas angkatan.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-semibold text-foreground">Portal E-Voting Resmi</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Pemilihan ketua & pengurus IKA secara daring melalui evoting.ikasmauctaf.or.id.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-semibold text-foreground">Komunikasi Terverifikasi</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Korespondensi resmi di admin@ikasmauctaf.or.id dan notifikasi akun melalui domain terotentikasi.
                </p>
              </div>
              <div className="rounded-lg border border-border bg-card p-4">
                <p className="text-sm font-semibold text-foreground">Sinergi Sosial</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Dukungan donasi pendidikan dan pembinaan adik-adik siswa CT ARSA Foundation.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
