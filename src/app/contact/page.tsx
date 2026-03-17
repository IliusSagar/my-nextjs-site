import Navbar from "../components/Navbar";


interface ContactData {
  title: string;
  address: string;
  email: string;
  phone: string;
}

export default function ContactPage() {
  const contactData: ContactData = {
    title: "Contact Us",
    address: "123 Web Street, Tech City, Country",
    email: "info@example.com",
    phone: "+123 456 7890"
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
        <Navbar />
      <h1 className="text-4xl font-bold mb-4">{contactData.title}</h1>
      <p className="mb-2"><strong>Address:</strong> {contactData.address}</p>
      <p className="mb-2"><strong>Email:</strong> {contactData.email}</p>
      <p className="mb-2"><strong>Phone:</strong> {contactData.phone}</p>
    </div>
  );
}
