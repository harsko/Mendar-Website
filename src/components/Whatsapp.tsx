import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function WhatsAppButton({
  phoneNumber,
}: {
  phoneNumber: string | undefined;
}) {
  const { t } = useTranslation();
  const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, "_blank");
  };

  return (
    <div className={`fixed left-4 bottom-8 transition-all duration-300`}>
      <button
        onClick={openWhatsApp}
        className="flex items-center bg-green-500 !rounded-3xl text-white p-3 shadow-lg hover:bg-green-600 transition-all group"
        aria-label="Contact us on WhatsApp"
      >
        <div className="flex items-center justify-center">
          <FaWhatsapp
            size={24}
            className="mr-0 group-hover:mr-2 transition-all"
          />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out">
            <span className="pl-1 whitespace-nowrap">{t("ContactUs")}</span>
          </span>
        </div>
      </button>
    </div>
  );
}
