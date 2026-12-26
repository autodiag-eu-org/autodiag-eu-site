import { useTranslations } from "next-intl";
import { Link } from "@/lib/i18n";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1
          className="text-[8rem] sm:text-[10rem] font-extrabold leading-none mb-4"
          style={{
            background: "linear-gradient(135deg, #00e5ff, #00c853)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          404
        </h1>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          {t("title")}
        </h2>

        <p className="text-secondary text-lg mb-8">
          {t("text")}
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-bg transition-all duration-300 hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #00e5ff, #00c853)",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
