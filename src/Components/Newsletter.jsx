import React, { useState } from "react";
import { Mail, Check, Gift, Zap, Bell } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      alert("Please enter a valid email address");
      return;
    }
    setIsLoading(true);
    
    setTimeout(() => {
      setSubmitted(true);
      setIsLoading(false);
      setEmail("");
      
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }, 1000);
  };

  return (
    <div className="relative py-20 px-5 overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-3 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
            <Mail className="w-12 h-12 text-white" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Stay in the Game! 🎮
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-2">
            Get exclusive updates on new releases, special deals, and gaming tips
          </p>
          <p className="text-sm text-white/70">
            Join 50,000+ gamers already subscribed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="p-2 bg-white/20 rounded-lg">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Exclusive Deals</p>
              <p className="text-white/70 text-xs">Up to 70% off</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="p-2 bg-white/20 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Early Access</p>
              <p className="text-white/70 text-xs">Be the first to know</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="p-2 bg-white/20 rounded-lg">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Gaming Tips</p>
              <p className="text-white/70 text-xs">Pro strategies weekly</p>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 text-center transform transition-all duration-500">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              You're All Set! 🎉
            </h3>
            <p className="text-white/90">
              Check your inbox for a confirmation email. Welcome to the GameVerse family!
            </p>
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSubmit(e);
                    }
                  }}
                  className="w-full py-4 px-6 bg-white/90 backdrop-blur-sm rounded-xl border-2 border-transparent focus:border-white focus:outline-none text-gray-800 placeholder-gray-500 text-base transition-all"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="py-4 px-8 bg-white text-purple-600 font-bold rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    <span>Subscribe Now</span>
                  </>
                )}
              </button>
            </div>
            
            <p className="text-white/70 text-sm text-center mt-4">
              🔒 We respect your privacy. Unsubscribe anytime.
            </p>
          </div>
        )}

        <div className="flex flex-wrap justify-center items-center gap-6 mt-8 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>No spam, ever</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Weekly updates only</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Unsubscribe easily</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;