import { useState } from "react";
import CertificateModal from "./CertificateModal";

// import amdocs from "../assets/certificates/amdocs.jpg";
// import javaCert from "../assets/certificates/java.jpg";
// import webDev from "../assets/certificates/webdev.jpg";

function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    {
      title: "Corporate Employability Program (CEP) - Amdocs",
      // image: amdocs,
    },
    {
      title: "Java Certification",
      // image: javaCert,
    },
    {
      title: "Web Development Certification",
      // image: webDev,
    },
  ];

  return (
    <section
      id="certificates"
      className="py-24 px-6"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        Certificates
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {certificates.map((certificate) => (
          <div
            key={certificate.title}
            onClick={() => setSelectedCertificate(certificate)}
            className="glass p-8 rounded-xl cursor-pointer hover:-translate-y-2 transition duration-300"
          >
            <h3 className="text-xl font-semibold">
              {certificate.title}
            </h3>

            <p className="mt-3 text-cyan-400">
              Click to View
            </p>
          </div>
        ))}

      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}

export default Certificates;