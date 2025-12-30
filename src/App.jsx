import akeemLogo from './assets/akeem-logo.svg';
import image1 from './assets/image1.png';
import Button from './components/Button';

function App() {
  const handleGetStarted = () => {
    console.log('Get Started clicked');
  };

  const handleContactUs = () => {
    console.log('Contact us clicked');
  };

  const handleCreateWallet = () => {
    console.log('Create Wallet clicked');
  };

  const handleLearnMore = () => {
    console.log('Learn More clicked');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sub-header */}
      <div className="bg-white px-4 shadow-b-sm sticky">
        <div className="max-w-7xl mx-auto flex">
          <button className="bg-[#6061F7] text-white px-4 py-2  font-medium">
            Individual
          </button>
          <button className="bg-white text-black px-4 py-2  font-medium">
            Business
          </button>
        </div>
      </div>





      {/* Main Header */}
      <header className="bg-white shadow-sm my-4 mx-6 rounded-[452px]">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <img src={akeemLogo} alt="akeem" className="h-8" />
            </div>

            {/* Navigation Links */}
            <nav className="flex items-center gap-6 bg-[#6061F714] px-6 py-2 rounded-[59.37px]">
              <a href="#" className="text-gray-900 hover:text-purple-600 font-medium">
                Home
              </a>
              <a href="#" className="text-gray-900 hover:text-purple-600 font-medium">
                Features
              </a>
              <a href="#" className="text-gray-900 hover:text-purple-600 font-medium">
                Regions
              </a>
              <a href="#" className="text-gray-900 hover:text-purple-600 font-medium">
                FAQs
              </a>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              <Button
                onClick={handleGetStarted}
                variant="primary"
              >
                Get Started
              </Button>
              <Button
                onClick={handleContactUs}
                variant="outline"
                icon={
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                }
                iconPosition="right"
              >
                Contact us
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-[#6061F7] py-16 px-4 m-4 rounded-[57px]">
        <div className="max-w-7xl mx-auto">
          {/* Top Banner */}
          <div className="flex justify-center mb-8">
            <div className="bg-white rounded-[59.37px] px-6 py-2 inline-block">
              <p className="text-black font-medium text-sm">
                Built for Speed. Trusted for Security
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            {/* Headline */}
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Send & Receive Money Instantly with{' '}
              <span className="font-extrabold">акеэт</span>
            </h1>

            {/* Description */}
            <p className="text-white text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Your secure, borderless wallet powered by the Akeem Coin. Fast. Simple. Global.
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 justify-center">
              <Button
                onClick={handleCreateWallet}
                className="bg-white text-black rounded-3xl px-8 py-3"
              >
                Create Wallet
              </Button>
              <Button
                onClick={handleLearnMore}
                className="bg-transparent border border-white text-white px-8 py-3 hover:bg-white/10"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Our Features
              {/* <div className="w-24 h-1 bg-green-500 mx-auto mt-2"></div> */}
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto">
              Built for Real Life. Trusted in Every Transaction. Your money, your terms, no friction, just precision.
            </p>
          </div>

          {/* Main Content Card */}

          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Section - Image with Overlays */}
            <div className="relative flex h-full">
              {/* Image */}
              <div className="relative rounded-xl overflow-hidden w-full h-full">
                <img 
                  src={image1} 
                  alt="Person with laptop and phone" 
                  className="w-full h-full object-cover"
                />

                {/* Capital advance Card Overlay */}
                <div className="absolute top-10 right-8 bg-white rounded-lg shadow-lg p-4 w-56">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Capital advance</h3>
                  <p className="text-2xl font-bold text-black mb-3">$75,000</p>
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-green-500 text-sm font-medium">Approved</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div>
                      <p className="text-gray-600">Settlement date</p>
                      <p className="text-black font-medium">12 Aug 2025</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Fixed fee</p>
                      <p className="text-black font-medium">$18,750 <span className="text-green-500">+3.00</span></p>
                    </div>
                  </div>
                </div>

                {/* Payment Volume Card Overlay */}
                <div className="absolute bottom-15 left-8 bg-white rounded-lg shadow-lg p-4 w-auto flex">
                  <div>

                  
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Payment Volume</h3>
                  <p className="text-2xl font-bold text-black mb-3">$20,450</p>
                  <div className="mb-3">
                    {/* Simple line graph */}
                    <svg className="w-full h-12" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <polyline
                        points="0,30 20,25 40,20 60,15 80,10 100,8"
                        fill="none"
                        stroke="#a78bfa"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 text-sm">• Increase</span>
                    <span className="text-purple-600 text-sm font-semibold">10%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Dashboard Cards */}
            <div className="flex flex-col gap-6 h-full">
              {/* Top Card - Global Personal Payout Dashboard */}
              <div className="bg-[#6061F714] border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-black mb-2">Global Personal Payout Dashboard</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Send money anywhere in seconds using our easy-to-use dashboard, built-in ID verification.
                </p>

                {/* Icons Row */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="border-2 border-gray-300 rounded-lg p-2">
                    <div className="w-8 h-8 border-2 border-gray-400 rounded flex items-center justify-center">
                      <span className="text-xs font-bold">101</span>
                    </div>
                  </div>
                  <div className="border-2 border-gray-300 rounded-lg p-2">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div className="border-2 border-gray-300 rounded-lg p-2">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                  </div>
                </div>

                {/* Donut Chart Section */}
                <div className="flex items-center gap-6 bg-white rounded-lg p-4">
                  <div className="relative w-32 h-32">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                      <circle cx="64" cy="64" r="56" fill="none" stroke="#e5e7eb" strokeWidth="12" />
                      {/* United States - 28.4% - Blue */}
                      <circle cx="64" cy="64" r="56" fill="none" stroke="#3b82f6" strokeWidth="12"
                        strokeDasharray="99.9 251.9" strokeDashoffset="0" />
                      {/* Canada - 16.7% - Green */}
                      <circle cx="64" cy="64" r="56" fill="none" stroke="#10b981" strokeWidth="12"
                        strokeDasharray="58.8 293" strokeDashoffset="-99.9" />
                      {/* Mexico - 37.9% - Gray */}
                      <circle cx="64" cy="64" r="56" fill="none" stroke="#9ca3af" strokeWidth="12"
                        strokeDasharray="133.4 218.4" strokeDashoffset="-158.7" />
                      {/* Other - 17.0% - Black */}
                      <circle cx="64" cy="64" r="56" fill="none" stroke="#000000" strokeWidth="12"
                        strokeDasharray="59.8 292" strokeDashoffset="-292.1" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                      <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Your Payments are Sent
                    </p>
                    <div className="space-y-1 text-sm">
                      <p className="text-gray-700">• United States 28.4%</p>
                      <p className="text-gray-700">• Canada 16.7%</p>
                      <p className="text-gray-700">• Mexico 37.9%</p>
                      <p className="text-gray-700">• Other 17.0%</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Verification & Stablecoin Exchange Card */}
              <div className="bg-[#6061F714] rounded-xl p-6 shadow-lg">
                {/* White Status Card */}
                <div className="bg-white rounded-lg shadow-md p-5 mb-6">
                  <div className="grid grid-cols-2 gap-6">
                    {/* Left Column */}
                    <div className="space-y-4">
                      {/* US Tax ID */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 bg-[#6061F7] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-xs text-gray-400">US Tax ID</p>
                        </div>
                        <p className="text-sm font-bold text-black ml-7">00+0000000</p>
                      </div>
                      
                      {/* Payouts */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 bg-[#6061F7] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-xs text-gray-400">Payouts</p>
                        </div>
                        <p className="text-sm font-bold text-black ml-7">Enabled</p>
                      </div>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-4">
                      {/* Payments */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 bg-[#6061F7] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-xs text-gray-400">Payments</p>
                        </div>
                        <p className="text-sm font-bold text-black ml-7">Enabled</p>
                      </div>
                      
                      {/* SSN */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-5 h-5 bg-[#6061F7] rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                          <p className="text-xs text-gray-400">SSN</p>
                        </div>
                        <p className="text-sm font-bold text-black ml-7">Verified</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Text Section */}
                <div>
                  <h3 className="text-xl font-bold text-black mb-3">Personal Stablecoin Exchange</h3>
                  <p className="text-black text-sm leading-relaxed">
                    Effortlessly swap USD-pegged tokens in seconds with sub-cent slippage and best-rate routing.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default App
