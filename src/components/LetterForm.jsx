import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const LetterForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    name: '', role: '', company: '', skills: '', experience: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 w-full max-w-2xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium dark:text-gray-200">Full Name</label>
          <input name="name" onChange={handleChange} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium dark:text-gray-200">Target Role</label>
          <input name="role" onChange={handleChange} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Software Engineer" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium dark:text-gray-200">Company Name</label>
          <input name="company" onChange={handleChange} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition" placeholder="Google" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium dark:text-gray-200">Key Skills</label>
          <textarea name="skills" onChange={handleChange} className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition h-24" placeholder="React, Node.js, Problem Solving..." />
        </div>
      </div>

      <button
        onClick={() => onSubmit(formData)}
        disabled={loading}
        className="mt-8 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg shadow-blue-500/20"
      >
        {loading ? <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" /> : <><Sparkles size={20} /> Generate AI Cover Letter</>}
      </button>
    </motion.div>
  );
};

export default LetterForm;