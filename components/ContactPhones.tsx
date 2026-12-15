const contacts = [
  {
    name: "Atención comercial",
    phone: "+34 643 57 76 25",
    tel: "+34643577625",
    whatsapp: "34643577625",
  },
  {
    name: "Atención comercial",
    phone: "+34 624 87 80 40",
    tel: "+34624878040",
    whatsapp: "34624878040",
  },
];

export default function ContactPhones() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {contacts.map((contact) => (
        <article
          key={contact.whatsapp}
          className="rounded-lg border border-current/15 bg-white/5 p-5"
        >
          <h3 className="text-xl font-semibold">{contact.name}</h3>
          <p className="mt-2 text-sm">{contact.phone}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`tel:${contact.tel}`}
              className="rounded bg-bosque px-4 py-2 text-sm font-semibold text-white hover:opacity-85"
            >
              <i className="fa-solid fa-phone mr-2" aria-hidden="true" />
              Llamar
            </a>

            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-[#25D366] px-4 py-2 text-sm font-semibold text-white hover:opacity-85"
            >
              <i className="fa-brands fa-whatsapp mr-2" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
