import { Building2, Mail, ShieldCheck, Send } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SocialLinks } from "@/components/SocialLinks";
import { PRIVACY_FAQS, SITE_LINKS } from "@/data/siteContent";

export function ContactPrivacySection() {
  return (
    <section
      id="kontak"
      className="border-t border-stone-800 bg-[#161412] py-20 text-stone-100 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Official organization identity & verified emails */}
          <div className="lg:col-span-5">
            <Badge variant="darkGold" className="mb-4">
              <ShieldCheck className="h-3.5 w-3.5" />
              Kontak & Kepatuhan Data
            </Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Hubungi Pengurus & Privasi Anggota
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-300">
              Ikatan Alumni SMAU CT ARSA Foundation mengelola komunikasi anggota
              secara transparan melalui domain resmi{" "}
              <strong className="font-semibold text-white">
                {SITE_LINKS.domain}
              </strong>
              .
            </p>

            <div className="mt-7 space-y-3.5">
              <Card className="border-stone-800 bg-[#1e1b18] text-stone-100 shadow-none">
                <CardContent className="flex items-start gap-3.5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#cb9224]/35 bg-[#cb9224]/15 text-[#e5be67]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Email Administrasi & Sekretariat
                    </p>
                    <a
                      href={`mailto:${SITE_LINKS.adminEmail}`}
                      className="mt-0.5 block truncate font-mono text-sm font-semibold text-[#e5be67] hover:underline"
                    >
                      {SITE_LINKS.adminEmail}
                    </a>
                    <p className="mt-1 text-xs leading-relaxed text-stone-400">
                      Untuk surat resmi, bantuan akses e-voting, pembaruan data,
                      dan permintaan berhenti notifikasi.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-stone-800 bg-[#1e1b18] text-stone-100 shadow-none">
                <CardContent className="flex items-start gap-3.5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-700 bg-stone-900 text-stone-200">
                    <Send className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Email Sistem / Notifikasi Otomatis
                    </p>
                    <p className="mt-0.5 truncate font-mono text-sm font-semibold text-stone-100">
                      {SITE_LINKS.noreplyEmail}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-400">
                      Pengirim resmi pemberitahuan akun e-voting dan pesan
                      transaksional terotentikasi SPF, DKIM, dan DMARC.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-stone-800 bg-[#1e1b18] text-stone-100 shadow-none">
                <CardContent className="flex items-start gap-3.5 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-700 bg-stone-900 text-stone-200">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Almamater & Jejaring Kampus
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      SMA Unggulan CT ARSA Foundation
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-stone-400">
                      Deli Serdang (Sumatera Utara) & Sukoharjo (Jawa Tengah),
                      Indonesia.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 border-t border-stone-800 pt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-stone-400">
                Kanal Resmi Kami
              </p>
              <SocialLinks theme="dark" />
            </div>
          </div>

          {/* Right: Privacy & Email Policy Accordion */}
          <div className="lg:col-span-7" id="privasi">
            <Card className="border-stone-800 bg-[#1e1b18] p-6 text-stone-100 shadow-xl sm:p-8">
              <h3 className="text-lg font-bold text-white">
                Kebijakan Privasi & Pemberitahuan Email Alumni
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-300">
                Kami berkomitmen melindungi data pribadi seluruh alumni terdaftar
                dan memastikan setiap komunikasi email bersifat transaksional,
                relevan, serta atas persetujuan anggota.
              </p>

              <Accordion
                type="single"
                collapsible
                defaultValue={PRIVACY_FAQS[0].id}
                className="mt-5"
              >
                {PRIVACY_FAQS.map((faq) => (
                  <AccordionItem
                    key={faq.id}
                    value={faq.id}
                    className="border-stone-800"
                  >
                    <AccordionTrigger className="text-stone-100 hover:text-[#e5be67] [&>svg]:text-stone-400">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-stone-300">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
