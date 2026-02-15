import React, { useState } from 'react';
import { optimizeListing } from './services/api';
import { Copy, Sparkles, Home, MapPin, DollarSign, Ruler, Bed, Bath, AlertCircle } from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    description: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    location: '',
    price: ''
  });

  const [optimizedText, setOptimizedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.description) return;

    setIsLoading(true);
    setError('');
    setOptimizedText('');

    try {
      const result = await optimizeListing(formData);
      setOptimizedText(result);
    } catch (err) {
      setError(err.message || "An error occurred while regenerating the listing.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (!optimizedText) return;
    navigator.clipboard.writeText(optimizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Header */}
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl shadow-lg mb-2">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Property Listing <span className="text-indigo-600">Optimizer</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transform basic property details into emotionally compelling, SEO-optimized descriptions that sell lifestyles, not just houses.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Input Section */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
            <div className="p-6 bg-slate-900 text-white">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Home className="w-5 h-5" /> Property Details
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">

              {/* Optional Fields Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Bedrooms</label>
                  <div className="relative">
                    <Bed className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text" name="bedrooms" placeholder="e.g. 4"
                      value={formData.bedrooms} onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Bathrooms</label>
                  <div className="relative">
                    <Bath className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text" name="bathrooms" placeholder="e.g. 3.5"
                      value={formData.bathrooms} onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Square Ft</label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text" name="sqft" placeholder="e.g. 2500"
                      value={formData.sqft} onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Price</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text" name="price" placeholder="e.g. $850k"
                      value={formData.price} onChange={handleInputChange}
                      className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text" name="location" placeholder="e.g. Coral Gables, FL"
                    value={formData.location} onChange={handleInputChange}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">Property Description</label>
                <textarea
                  name="description"
                  rows="6"
                  placeholder="Paste your basic notes here... (e.g. Large backyard, renovated kitchen, new roof, close to schools)"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none text-slate-700 placeholder-slate-400"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isLoading || !formData.description}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Optimizing Magic...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" /> Optimize Listing
                  </>
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}
            </form>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 flex flex-col h-full min-h-[500px]">
              <div className="p-6 bg-indigo-900 text-white flex justify-between items-center">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" /> Optimized Result
                </h2>
                {optimizedText && (
                  <button
                    onClick={copyToClipboard}
                    className="text-xs bg-indigo-800 hover:bg-indigo-700 text-indigo-100 py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    {copied ? "Copied!" : <> <Copy className="w-3.5 h-3.5" /> Copy Text </>}
                  </button>
                )}
              </div>

              <div className="flex-grow p-8 bg-slate-50 relative">
                {optimizedText ? (
                  <div className="prose prose-indigo max-w-none">
                    <div className="whitespace-pre-wrap text-slate-800 leading-relaxed text-lg">
                      {optimizedText}
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-lg font-medium text-slate-500">Ready to optimize</p>
                    <p className="text-sm">Fill out the details and click the button to see the magic happen.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Original Preview (Optional, collapsed or smaller) */}
            {formData.description && (
              <div className="bg-slate-100 rounded-xl p-4 border border-slate-200">
                <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Original Input</h3>
                <p className="text-sm text-slate-500 line-clamp-3">{formData.description}</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
