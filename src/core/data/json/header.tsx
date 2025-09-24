import { Dropdown } from "primereact/dropdown";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const language = [
    { name: "English", value: "en" },
    { name: "Arabic", value: "ar" },
  ];

  useEffect(() => {
    setSelectedLanguage(i18n.language);
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    setSelectedLanguage(lng);
    i18n.changeLanguage(lng);
    localStorage.setItem("preferredLanguage", lng);
    window.location.reload();
  };

  const header = [
    { id: 1, title: t("ContactUs"), link: "/contact" },
    { id: 2, title: t("OurServices"), link: "/#service" },
    { id: 3, title: t("BusinessMendar"), link: "/#business" },
    { id: 4, title: t("Who"), link: "/about" },
    { id: 5, title: t("Home"), link: "/" },
  ];

  return (
    <ul
      className={`main-nav !text-[#00415f] align-items-lg-center flex gap-4 ${
        i18n.language === "en" ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {header.map((item, index) => (
        <li key={index} className="has-submenu !font-bold">
          <a href={item.link} onClick={() => navigate(item.link)}>
            {item.title}
          </a>
        </li>
      ))}

      <li className="has-submenu !font-bold md:!mb-0 !mb-4">
        <Dropdown
          value={selectedLanguage}
          onChange={(e) => changeLanguage(e.value)}
          options={language}
          optionLabel="name"
          placeholder="Select Language"
          className="select placeholder:!p-8 max-w-[200px]"
        />
      </li>
    </ul>
  );
};

export default Header;
