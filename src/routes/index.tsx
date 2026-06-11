import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

type Country = { code: string; name: string; dial: string };
const COUNTRIES: Country[] = [
  { code: "HU", name: "Hungary", dial: "+36" },
  { code: "AT", name: "Austria", dial: "+43" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "BE", name: "Belgium", dial: "+32" },
  { code: "BR", name: "Brazil", dial: "+55" },
  { code: "BG", name: "Bulgaria", dial: "+359" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "CN", name: "China", dial: "+86" },
  { code: "HR", name: "Croatia", dial: "+385" },
  { code: "CZ", name: "Czech Republic", dial: "+420" },
  { code: "DK", name: "Denmark", dial: "+45" },
  { code: "FI", name: "Finland", dial: "+358" },
  { code: "FR", name: "France", dial: "+33" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "GR", name: "Greece", dial: "+30" },
  { code: "HK", name: "Hong Kong", dial: "+852" },
  { code: "IS", name: "Iceland", dial: "+354" },
  { code: "IN", name: "India", dial: "+91" },
  { code: "ID", name: "Indonesia", dial: "+62" },
  { code: "IE", name: "Ireland", dial: "+353" },
  { code: "IL", name: "Israel", dial: "+972" },
  { code: "IT", name: "Italy", dial: "+39" },
  { code: "JP", name: "Japan", dial: "+81" },
  { code: "LU", name: "Luxembourg", dial: "+352" },
  { code: "MY", name: "Malaysia", dial: "+60" },
  { code: "MX", name: "Mexico", dial: "+52" },
  { code: "NL", name: "Netherlands", dial: "+31" },
  { code: "NZ", name: "New Zealand", dial: "+64" },
  { code: "NO", name: "Norway", dial: "+47" },
  { code: "PH", name: "Philippines", dial: "+63" },
  { code: "PL", name: "Poland", dial: "+48" },
  { code: "PT", name: "Portugal", dial: "+351" },
  { code: "RO", name: "Romania", dial: "+40" },
  { code: "RU", name: "Russia", dial: "+7" },
  { code: "SG", name: "Singapore", dial: "+65" },
  { code: "SK", name: "Slovakia", dial: "+421" },
  { code: "SI", name: "Slovenia", dial: "+386" },
  { code: "ZA", name: "South Africa", dial: "+27" },
  { code: "KR", name: "South Korea", dial: "+82" },
  { code: "ES", name: "Spain", dial: "+34" },
  { code: "SE", name: "Sweden", dial: "+46" },
  { code: "CH", name: "Switzerland", dial: "+41" },
  { code: "TW", name: "Taiwan", dial: "+886" },
  { code: "TH", name: "Thailand", dial: "+66" },
  { code: "TR", name: "Turkey", dial: "+90" },
  { code: "UA", name: "Ukraine", dial: "+380" },
  { code: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "VN", name: "Vietnam", dial: "+84" },
];

function GoldenLock({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="30%" stopColor="#FFD700" />
          <stop offset="60%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="goldShine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.3)" />
        </linearGradient>
      </defs>
      <path
        d="M7 11V7a5 5 0 0 1 10 0v4"
        stroke="#FDE047"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <rect x="4" y="11" width="16" height="12" rx="2" ry="2" fill="url(#goldBody)" stroke="#FDE047" strokeWidth="1.5" />
      <rect x="4" y="11" width="16" height="12" rx="2" ry="2" fill="url(#goldShine)" opacity="0.4" />
      <circle cx="12" cy="17" r="1.5" fill="black" />
      <path d="M12 18.5v2" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AIchmedia.com" },
      { name: "description", content: "AIchmedia.com — request an invite." },
      { property: "og:title", content: "AIchmedia.com" },
      { property: "og:description", content: "AIchmedia.com — request an invite." },
    ],
  }),
  component: Index,
});

type I18n = {
  cta: string;
  title: string;
  desc: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  birthYear: string;
  ok: string;
  cancel: string;
  sending: string;
  success: string;
  error: string;
  required: string;
};

const I18N: Record<string, I18n> = {
  en: { cta: "request an invite", title: "Request an invite", desc: "Fill out the form and we'll be in touch.", name: "Name", email: "Email", phone: "Phone", country: "Country", birthYear: "Birth year", ok: "OK", cancel: "Cancel", sending: "Sending…", success: "Request sent. Thank you!", error: "Could not send. Please try again.", required: "Please fill out all fields." },
  hu: { cta: "kérj meghívót", title: "Kérj meghívót", desc: "Töltsd ki az űrlapot, és felvesszük veled a kapcsolatot.", name: "Név", email: "E-mail", phone: "Telefonszám", country: "Ország", birthYear: "Születési év", ok: "OK", cancel: "Mégse", sending: "Küldés…", success: "Elküldve. Köszönjük!", error: "Nem sikerült elküldeni. Próbáld újra.", required: "Kérlek tölts ki minden mezőt." },
  de: { cta: "Einladung anfordern", title: "Einladung anfordern", desc: "Fülle das Formular aus, wir melden uns.", name: "Name", email: "E-Mail", phone: "Telefon", country: "Land", birthYear: "Geburtsjahr", ok: "OK", cancel: "Abbrechen", sending: "Senden…", success: "Anfrage gesendet. Danke!", error: "Senden fehlgeschlagen. Bitte erneut versuchen.", required: "Bitte alle Felder ausfüllen." },
  fr: { cta: "demander une invitation", title: "Demander une invitation", desc: "Remplissez le formulaire, nous vous contacterons.", name: "Nom", email: "E-mail", phone: "Téléphone", country: "Pays", birthYear: "Année de naissance", ok: "OK", cancel: "Annuler", sending: "Envoi…", success: "Demande envoyée. Merci !", error: "Échec de l'envoi. Réessayez.", required: "Veuillez remplir tous les champs." },
  es: { cta: "solicitar una invitación", title: "Solicitar una invitación", desc: "Rellena el formulario y te contactaremos.", name: "Nombre", email: "Correo", phone: "Teléfono", country: "País", birthYear: "Año de nacimiento", ok: "OK", cancel: "Cancelar", sending: "Enviando…", success: "Solicitud enviada. ¡Gracias!", error: "No se pudo enviar. Inténtalo de nuevo.", required: "Por favor, rellena todos los campos." },
  it: { cta: "richiedi un invito", title: "Richiedi un invito", desc: "Compila il modulo e ti contatteremo.", name: "Nome", email: "Email", phone: "Telefono", country: "Paese", birthYear: "Anno di nascita", ok: "OK", cancel: "Annulla", sending: "Invio…", success: "Richiesta inviata. Grazie!", error: "Invio non riuscito. Riprova.", required: "Compila tutti i campi." },
};

const COUNTRY_TO_LANG: Record<string, string> = {
  HU: "hu", US: "en", GB: "en", IE: "en", AU: "en", NZ: "en", CA: "en",
  DE: "de", AT: "de", CH: "de", FR: "fr", BE: "fr", LU: "fr",
  ES: "es", MX: "es", AR: "es", CO: "es", CL: "es", PE: "es",
  IT: "it", PT: "en", BR: "en", NL: "en", PL: "en", RO: "en",
};

function Index() {
  const [lang, setLang] = useState<string>("hu");
  const t = I18N[lang] ?? I18N.en;
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "", birthYear: "" });
  const selectedCountry = COUNTRIES.find((c) => c.code === form.country);
  const dial = selectedCountry?.dial ?? "";

  useEffect(() => {
    let cancelled = false;
    const pick = (l: string) => {
      const k = l.toLowerCase().split("-")[0];
      if (I18N[k] && !cancelled) setLang(k);
    };
    fetch("https://ipapi.co/json/")
      .then((r) => r.json())
      .then((d: { country_code?: string; languages?: string }) => {
        if (cancelled) return;
        if (d.country_code && COUNTRIES.some((c) => c.code === d.country_code)) {
          setForm((f) => (f.country ? f : { ...f, country: d.country_code! }));
        }
        const l = d.country_code && COUNTRY_TO_LANG[d.country_code];
        if (l && I18N[l]) setLang(l);
        else if (d.languages) pick(d.languages.split(",")[0]);
        else pick(navigator.language);
      })
      .catch(() => pick(navigator.language));
    return () => { cancelled = true; };
  }, []);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.country || !form.birthYear) {
      toast.error(t.required);
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/krisztian.bendik@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "AIchmedia.com — new invite request",
          _template: "table",
          _captcha: "false",
          Name: form.name,
          Email: form.email,
          Country: selectedCountry ? `${selectedCountry.name} (${selectedCountry.code})` : form.country,
          Phone: `${dial} ${form.phone}`.trim(),
          "Birth year": form.birthYear,
        }),
      });
      if (!res.ok) throw new Error("send failed");
      toast.success(t.success);
      setForm({ name: "", email: "", phone: "", country: "", birthYear: "" });
      setOpen(false);
    } catch {
      toast.error(t.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6 overflow-hidden">
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ x: -200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <h1 className="text-white text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-center self-stretch">
            AIchmedia.com
          </h1>
          <p className="mt-2 text-white/80 text-sm sm:text-base md:text-lg tracking-wide">
            The world's first audio-native studio
          </p>
        </motion.div>
        <motion.button
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          type="button"
          onClick={() => setOpen(true)}
          className="mt-6 inline-flex items-center gap-2 self-start text-white hover:text-white/80 transition-colors text-base sm:text-lg"
        >
          <GoldenLock className="h-5 w-5" />
          <span>{t.cta}</span>
        </motion.button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t.title}</DialogTitle>
            <DialogDescription>{t.desc}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="name">{t.name}</Label>
              <Input id="name" value={form.name} onChange={update("name")} autoComplete="name" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">{t.email}</Label>
              <Input id="email" type="email" value={form.email} onChange={update("email")} autoComplete="email" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="country">{t.country}</Label>
              <Select value={form.country} onValueChange={(v) => setForm((f) => ({ ...f, country: v }))}>
                <SelectTrigger id="country">
                  <SelectValue placeholder={t.country} />
                </SelectTrigger>
                <SelectContent className="max-h-72">
                  {COUNTRIES.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.name} ({c.dial})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">{t.phone}</Label>
              <div className="flex">
                <span className="inline-flex items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground select-none min-w-[3.5rem] justify-center">
                  {dial || "+"}
                </span>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  autoComplete="tel-national"
                  className="rounded-l-none"
                  disabled={!form.country}
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="birthYear">{t.birthYear}</Label>
              <Input id="birthYear" type="number" inputMode="numeric" min={1900} max={new Date().getFullYear()} value={form.birthYear} onChange={update("birthYear")} required />
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={submitting}>
                {t.cancel}
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting ? t.sending : t.ok}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Toaster />
    </div>
  );
}
