import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import Card from '../components/ui/Card';

const CertificateValidationPage = () => {
  const { qrCode } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/certificates/verify/${qrCode}`).then((res) => setData(res.data)).catch((err) => setError(err.response?.data?.message || 'Validation failed'));
  }, [qrCode]);

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="container grid min-h-screen place-items-center px-4 py-16">
        <Card className="max-w-2xl text-center">
          <h1 className="text-3xl font-semibold">Certificate Verification</h1>
          {data ? (
            <div className="mt-6 space-y-4 text-left">
              <p className="text-slate-600 dark:text-slate-300">Status: <strong className="text-brand-500">Valid</strong></p>
              <p><strong>Student:</strong> {data.certificate.student.name}</p>
              <p><strong>Event:</strong> {data.certificate.event.title}</p>
              <p><strong>Issued:</strong> {new Date(data.certificate.issueDate).toLocaleDateString()}</p>
            </div>
          ) : (
            <p className="mt-6 text-slate-500 dark:text-slate-400">{error || 'Validating certificate...'}</p>
          )}
        </Card>
      </div>
    </main>
  );
};

export default CertificateValidationPage;
