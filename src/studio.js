const env = import.meta.env;
export const {
  VITE_PHONE: phone,
  VITE_EMAIL: email,
  VITE_INSTAGRAM: instagram,
  VITE_FACEBOOK: facebook,
  VITE_ADDRESS: address,
  VITE_MAP: map,
} = env;
const number = env.VITE_WHATSAPP?.replace(/\D/g, "");
export const whatsapp =
  number &&
  "https://wa.me/" +
    number +
    "?text=" +
    encodeURIComponent(
      "Hello SPECTACLE FOCUZ Photography, I’d like to enquire about photography coverage. Could we discuss the details?",
    );
export const contacts = [
  [phone, "tel:" + phone],
  [email, "mailto:" + email],
  [instagram && "Instagram", instagram],
  [facebook && "Facebook", facebook],
  [whatsapp && "WhatsApp", whatsapp],
].filter(([label]) => label);
