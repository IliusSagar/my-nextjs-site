import Navbar from "../components/Navbar";

interface AboutData {
  title: string;
  description: string;
  mission: string;
}

export default function AboutPage() {
  const aboutData: AboutData = {
    title: "About Us",
    description: "We are a leading company in web development, providing high-quality solutions to clients worldwide.",
    mission: "Our mission is to deliver efficient and scalable software solutions."
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
        <Navbar />
      <h1 className="text-4xl font-bold mb-4">{aboutData.title}</h1>
      <p className="text-lg mb-4">{aboutData.description}</p>
      <h2 className="text-2xl font-semibold mb-2">Our Mission</h2>
      <p className="text-md">{aboutData.mission}</p>
    </div>
  );
}
