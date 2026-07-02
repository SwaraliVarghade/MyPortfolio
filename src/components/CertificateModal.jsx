function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">

      <div className="relative max-w-4xl w-full">

        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-3xl text-white hover:text-cyan-400"
        >
          ✕
        </button>

        <img
          src={certificate.image}
          alt={certificate.title}
          style={{"height": "80vh"}}
          className="w-full rounded-2xl"
        />

        <h3 className="text-center mt-4 text-2xl font-bold text-cyan-400">
          {certificate.title}
        </h3>

      </div>

    </div>
  );
}

export default CertificateModal;