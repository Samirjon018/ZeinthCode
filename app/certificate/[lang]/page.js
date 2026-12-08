import CertificateView from "../../../components/CertificateView";
import { languages } from "../../../data/languages";

export const instant = false;

export function generateStaticParams() {
  return languages.map((l) => ({ lang: l.slug }));
}

export const metadata = { title: "Sertifikat | Zeinth Code" };

export default async function CertificatePage({ params }) {
  const { lang } = await params;
  return <CertificateView langSlug={lang} />;
}