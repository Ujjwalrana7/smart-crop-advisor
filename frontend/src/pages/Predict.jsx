import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import InputForm from '../components/InputForm';
import ResultsDashboard from '../components/ResultsDashboard';
import Charts from '../components/Charts';
import { RiLoader4Line, RiErrorWarningLine, RiPlantLine } from 'react-icons/ri';

const Predict = () => {
  const [formData, setFormData] = useState({
    crop_type: 'Rice',
    rainfall: 800,
    temperature: 28,
    N: 60,
    P: 40,
    K: 40,
    fertilizer: 150,
    market_price: 18000,
    use_rf: true
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [whatIfData, setWhatIfData] = useState([]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      const [predictRes, recommendRes] = await Promise.all([
        axios.post('http://localhost:5000/predict', formData),
        axios.post('http://localhost:5000/recommend', formData)
      ]);
      
      setResults(predictRes.data);
      setRecommendation(recommendRes.data);
      setWhatIfData(recommendRes.data.fertilizer_recommendation.whatif_data);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError("Failed to connect to AI server. Please ensure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Real-time What-if analysis
  useEffect(() => {
    const timer = setTimeout(async () => {
      // Small optimization: only fetch what-if data if we have initial results
      if (results) {
         try {
            const res = await axios.post('http://localhost:5000/whatif', formData);
            setWhatIfData(res.data.whatif_data);
         } catch (err) {
            console.error("What-if update failed", err);
         }
      }
    }, 500); // Debounce
    return () => clearTimeout(timer);
  }, [formData.fertilizer, formData.rainfall, formData.temperature, formData.N, formData.P, formData.K, formData.crop_type]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col gap-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold font-display">Crop Yield Prediction</h1>
        <p className="text-white/60">Fill in the soil and environmental conditions to get AI-powered insights.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Input Form */}
        <div className="lg:col-span-5">
          <InputForm 
            formData={formData} 
            onChange={handleInputChange} 
            onPredict={handlePredict} 
            loading={loading}
          />
        </div>

        {/* Right: Helpful Context or Placeholder */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-card flex-1 flex flex-col items-center justify-center min-h-[400px] gap-4"
              >
                <RiLoader4Line className="text-6xl text-leaf-400 animate-spin" />
                <p className="text-white/60 animate-pulse">Analyzing soil data and climate patterns...</p>
              </motion.div>
            ) : error ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card flex-1 flex flex-col items-center justify-center min-h-[400px] gap-4 border-red-500/20"
              >
                <RiErrorWarningLine className="text-6xl text-red-400" />
                <p className="text-red-300 font-medium">{error}</p>
                <button onClick={handlePredict} className="btn-secondary text-sm">Retry Connection</button>
              </motion.div>
            ) : results ? (
              <div id="results-section" className="flex flex-col gap-8">
                <ResultsDashboard 
                  results={results} 
                  recommendation={recommendation} 
                  formData={formData}
                />
                <Charts whatIfData={whatIfData} currentFert={formData.fertilizer} />
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-card flex-1 flex flex-col items-center justify-center min-h-[400px] text-center p-12 opacity-50 border-dashed"
              >
                <RiPlantLine className="text-8xl text-leaf-500 mb-6" />
                <h3 className="text-2xl font-bold font-display mb-2">Ready to Grow?</h3>
                <p className="max-w-sm">Adjust the parameters on the left and click "Predict" to see your agricultural future.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Predict;

