import SeoAdminPanel from "@/components/SeoAdminPanel";
import seoConfig from "@/config/seo.config";

export const metadata = {
  title: "SEO Control Panel (Internal)",
  robots: { index: false, follow: false },
};

export default function AdminSeoPage() {
  return (
    <div className="min-h-screen bg-paper">
      <SeoAdminPanel pages={seoConfig.pages} organizationJsonLd={seoConfig.organizationJsonLd} />
    </div>
  );
}
