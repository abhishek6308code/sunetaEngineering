import { useEffect, useState } from 'react';
import { API } from '../api';
import { useNavigate } from 'react-router-dom'; 

export default function AdminDashboard() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate();
  useEffect(() => {
    API.get('/admin/enquiries')
      .then(res => setData(res.data || []))
      .catch(() => {
        localStorage.removeItem('admin_token');
        navigate('/admin/login');
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };


const downloadExcel = async () => {
  const res = await API.get('/admin/enquiries/export', {
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'leads.xlsx');
  document.body.appendChild(link);
  link.click();
  link.remove();
};

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="bg-white rounded-lg shadow px-6 py-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Enquiries</h1>
            <p className="text-sm text-gray-500">Manage incoming enquiries from the website</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600">{loading ? 'Loading...' : `${data.length} records`}</span>
            <button
              onClick={handleLogout}
              className="inline-flex items-center px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-md shadow-sm"
            >
              Logout
            </button>
            <button
  onClick={downloadExcel}
  className="mb-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
>
  Download Leads (Excel)
</button>

          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Table for md+ screens */}
        <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Name</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Phone</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Service</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Sub Service</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {data.map((e) => (
                  <tr key={e._id} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">{e.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{e.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{e.phone}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{e.service}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{e.subService}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{new Date(e.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile list view */}
        <div className="md:hidden space-y-3">
          {data.map((e) => (
            <div key={e._id} className="bg-white rounded-lg shadow p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">{e.name}</h3>
                  <p className="text-xs text-gray-500">{new Date(e.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-sm text-gray-600">{e.service}</div>
              </div>
              <div className="mt-2 text-sm text-gray-600 space-y-1">
                <div><span className="font-medium text-gray-700">Email: </span>{e.email}</div>
                <div><span className="font-medium text-gray-700">Phone: </span>{e.phone}</div>
                <div><span className="font-medium text-gray-700">Sub: </span>{e.subService}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {!loading && data.length === 0 && (
          <div className="bg-white rounded-lg shadow p-6 text-center text-gray-600">
            No enquiries found.
          </div>
        )}
      </div>
    </div>
  );
}
