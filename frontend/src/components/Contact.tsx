import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import React from 'react';
import { API } from '../api';
import axios from 'axios';

export default function Contact() {
  const [service, setService] = useState('');
  // {form.service && serviceOptions[form.service].map(...)}


  const serviceOptions: Record<string, string[]> = {
    SteelIndustry: ['Structural Fabrication & Utility Piping',
      'Oxygen Plant & Compressor Installation', 'Pellet Plant, Bar Mill & Rolling Mill',
      'Blast Furnace & Ducting Systems', 'Sinter Plant & Coke Oven',
      'Bunker, Silo & Tank Fabrication'
    ],
    EnergyIndustry: ['Main Silo & Day Silo', 'Structural Fabrication',
      'Utility & Process Piping'

    ],
    CementIndustry: ['Structural Fabrication',
      'Cement Plant Silos', 'Material Handling Systems',
      'Kiln & Preheater Structures'
    ],
    SugarMillIndustry: ['Molasses Tank Fabrication & Erection', 'Molasses & Utility Piping Work'],
  }
  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedService = e.target.value;
    setService(selectedService);
    setSubService(''); // reset sub-service when service changes
  };


  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    subService: '',
    message: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  //   const handleSubmit = async (e: React.FormEvent) => {
  //     e.preventDefault();
  //     setError('');
  //     setSuccess('');

  //     // Frontend validation
  //     if (!/^\S+@\S+\.\S+$/.test(form.email)) {
  //       return setError('Invalid email address');
  //     }

  //     // if (!/^\+?[0-9]{10,15}$/.test(form.phone)) {
  //     //   return setError('Invalid phone number');
  //     // }
  // const phoneClean = form.phone.replace(/[^\d+]/g, '');
  //     const digits = phoneClean.replace(/\D/g, '');
  //     if (!phoneClean || !/^[6-9]\d{9}$/.test(digits)){
  //        setError('Phone must start with 6,7,8,9 and be 10 digits');}
  //     try {
  //       await API.post('/enquiry', form);
  //       setSuccess('Enquiry submitted successfully!');
  //       setForm({
  //         name: '',
  //         email: '',
  //         phone: '',
  //         service: '',
  //         subService: '',
  //         message: '',
  //       });
  //     } catch (err: any) {
  //       if (err.response?.status === 409) {
  //         setError('Email or phone already registered');
  //       } else {
  //         setError('Something went wrong. Try again.');
  //       }
  //     }
  //   };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.name || !form.email || !form.phone || !form.service || !form.subService) {
      return setError('All required fields must be filled');
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      return setError('Invalid email address');
    }

    // const phoneClean = form.phone.replace(/[^\d]/g, '');
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      return setError('Phone must start with 6,7,8,9 and be 10 digits');
    }

    try {
      await API.post('/enquiry', {
        ...form,

      });

      setSuccess('Enquiry submitted successfully!');
      setForm({
        name: '',
        email: '',
        phone: '',
        service: '',
        subService: '',
        message: '',
      });
    } catch (err: any) {
      if (err.response?.status === 409) {
        setError('Email or phone already registered');
      } else {
        setError('Server error. Please try again.');
      }
    }
  };


  return (
    <section id="contact" className="py-12 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your next project? Contact us today for a free
            consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Phone className="text-orange-600" size={24} />
                </div>
                <div><a href="tel:+9881783366" className="no-underline text-gray-900" aria-label="Call Sunita Engineering">
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                  <p className="text-gray-600">+91 6307239240</p>
                </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Phone className="text-orange-600" size={24} />
                </div>
                <div><a href="tel:+9695783366" className="no-underline text-gray-900" aria-label="Call Sunita Engineering">
                  <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>

                  <p className="text-gray-600">+91 6307239240</p></a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Mail className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                  <p className="text-gray-600">abhisheksingh19217@gmail.com</p>
                  <p className="text-gray-600">abhisheksingh19217@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MapPin className="text-orange-600" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                  <p className="text-gray-600">
                    123 Construction Avenue
                    <br />
                    Naini Prayagraj
                    <br />
                    India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">
                Business Hours
              </h4>
              <div className="space-y-2 text-gray-600">
                <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 2:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
            <div className="flex-1">
              <img
                src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Construction site"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all"
                  placeholder="Sunita Engineering"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Service
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  <option value="">Select a service</option>
                  <option value="SteelIndustry">Steel Industry</option>
                  <option value="EnergyIndustry">Energy Industry</option>
                  <option value="CementIndustry">Cement Industry</option>
                  <option value="SugarMillIndustry">Sugar Mill Industry</option>
                </select>

              </div>

              <div>
                <label
                  htmlFor="subService"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Sub Service
                </label>
                <select
                  id="subService"

                  value={form.subService}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Select a sub-service</option>
                  {form.service && serviceOptions[form.service].map((sub, index) => (
                    <option key={index} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              {error && <p className="text-red-600 text-sm">{error}</p>}
              {success && <p className="text-green-600 text-sm">{success}</p>}

              <button
                type="submit"
                className="w-full bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
