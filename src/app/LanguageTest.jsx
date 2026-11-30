import { useTranslation } from "react-i18next";

function LanguageTest() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

  return (
    <div className="min-h-screen p-8">
      <h1 className="mb-4 text-3xl font-bold">{t("app.name")}</h1>

      <p className="mb-6 text-lg">{t("app.welcome")}</p>

      <div className="flex gap-3">
        <button
          onClick={() => changeLanguage("ar")}
          className="rounded-lg bg-[#B89455] px-5 py-3 text-white"
        >
          العربية
        </button>

        <button
          onClick={() => changeLanguage("en")}
          className="rounded-lg bg-[#B89455] px-5 py-3 text-white"
        >
          English
        </button>
      </div>

      <div className="mt-8 space-y-2">
        <p>{t("navigation.dashboard")}</p>
        <p>{t("navigation.products")}</p>
        <p>{t("navigation.employees")}</p>
      </div>

      <p className="mt-6">Current Language: {i18n.language}</p>
      <p>Direction: {document.documentElement.dir}</p>
    </div>
  );
}

export default LanguageTest;
