import React, { useState, useEffect } from 'react';
import { Camera, Zap, Users, Award, Mail, Play, Bot, User, Menu, X, Calendar, Trophy, Clock, Newspaper, Star, Globe, Timer, ExternalLink, Download, CheckCircle, ArrowRight } from 'lucide-react';

const FilmFestivalWebsite = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [currentPage, setCurrentPage] = useState('Home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2025-08-01T00:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = () => {
    if (email && name) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
      setName('');
    }
  };

  const menuItems = [
    { name: 'Home', icon: Camera },
    { name: 'Submissions', icon: Trophy },
    { name: 'Schedule', icon: Calendar },
    { name: 'Jury & Speakers', icon: Users },
    { name: 'Prompt Battles', icon: Zap },
    { name: '72 Hour Showdown', icon: Clock },
    { name: 'News & Blog', icon: Newspaper },
    { name: 'Sponsors', icon: Star }
  ];

  const NavigationBar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button 
              onClick={() => setCurrentPage('Home')}
              className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 transition-all"
            >
              Man VS Machine Film Fest
            </button>
          </div>

          <div className="hidden lg:flex space-x-1">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => setCurrentPage(item.name)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                    currentPage === item.name
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border border-cyan-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-800 py-4">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setCurrentPage(item.name);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center space-x-3 w-full px-4 py-3 text-left transition-all duration-300 ${
                    currentPage === item.name
                      ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-300 border-l-4 border-cyan-400'
                      : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );

  const CountdownTimer = () => (
    <div className="bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border border-cyan-500/30 rounded-2xl p-6 mb-8">
      <h3 className="text-2xl font-bold text-center mb-4 text-cyan-300">
        <CheckCircle className="inline-block w-6 h-6 mr-2" />
        Submissions Now Open
      </h3>
      <div className="text-center">
        <div className="bg-black/50 rounded-xl p-6">
          <div className="text-2xl font-bold text-white mb-2">Final Deadline</div>
          <div className="text-3xl font-bold text-cyan-400">September 7th, 2025</div>
        </div>
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>
        
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-8 h-full w-full">
            {[...Array(96)].map((_, i) => (
              <div key={i} className="border border-cyan-500/20 animate-pulse" style={{animationDelay: `${i * 0.1}s`}}></div>
            ))}
          </div>
        </div>
        
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1440404653325-ab127d49abc1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Cinematic film production"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-center mb-6">
            <Bot className="w-12 h-12 text-cyan-400 mr-4 animate-pulse" />
            <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">VS</span>
            <User className="w-12 h-12 text-purple-400 ml-4 animate-pulse" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
              MAN VS MACHINE
            </span>
            <br />
            <span className="text-white text-4xl md:text-6xl">FILM FEST</span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-light mb-8 text-gray-300">
            <span className="text-cyan-400 font-semibold">September 22–27, 2025</span>
          </div>
          
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto font-light leading-relaxed text-gray-200">
            The world's first competitive festival showcasing <span className="text-cyan-400 font-semibold">human creativity</span> vs <span className="text-purple-400 font-semibold">artificial intelligence</span>
          </p>
          
          <CountdownTimer />
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button 
              onClick={() => setCurrentPage('Submissions')}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105"
            >
              <Trophy className="inline-block w-5 h-5 mr-2" />
              View Categories
            </button>
            <button className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/50 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 hover:bg-purple-500/30">
              <Download className="inline-block w-5 h-5 mr-2" />
              Press Kit
            </button>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 text-sm text-center">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Globe className="w-4 h-4" />
              <span>Worldwide Virtual Events</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Award className="w-4 h-4" />
              <span>Cash Prizes</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <Users className="w-4 h-4" />
              <span>Industry Expert Jury</span>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"></div>
        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              What is Man VS Machine?
            </span>
          </h2>
          
          <div className="max-w-4xl mx-auto text-center mb-12">
            <p className="text-xl leading-relaxed text-gray-300 mb-8">
              The <span className="text-cyan-400 font-semibold">Man VS Machine Film Fest</span> is the world's first competitive film festival showcasing the creative power of <strong className="text-white">human filmmakers vs. AI-generated storytellers</strong>.
            </p>
            
            <p className="text-xl leading-relaxed text-gray-300 mb-12">
              This is where <span className="text-purple-400">innovation meets tradition</span>, <span className="text-cyan-400">art meets algorithm</span>, and storytelling is redefined.
            </p>

            <div className="relative mb-12">
              <div className="aspect-w-16 aspect-h-9 rounded-2xl overflow-hidden shadow-2xl shadow-purple-500/25 hover:shadow-cyan-500/25 transition-all duration-500 transform hover:scale-105">
                <iframe 
                  src="https://www.youtube.com/embed/T5u95PGjv3w" 
                  title="Man VS Machine Film Festival Trailer"
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                  className="w-full h-full rounded-2xl"
                  style={{minHeight: '400px'}}
                ></iframe>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg">
                🎬 Festival Trailer
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 px-4 py-2 rounded-full text-cyan-300">📍 Worldwide Virtual</span>
              <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 px-4 py-2 rounded-full text-purple-300">🎞️ Short Films</span>
              <span className="bg-gradient-to-r from-pink-500/20 to-cyan-500/20 border border-pink-500/30 px-4 py-2 rounded-full text-pink-300">🏆 Awards</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "2", label: "Iterations", subtitle: "Sept & Dec 2025" },
              { number: "10", label: "Categories", subtitle: "AI, Hybrid & Human tracks" },
              { number: "72", label: "Hour Challenge", subtitle: "Live competition" },
              { number: "3", label: "Creative Teams", subtitle: "Machine, Hybrid, Human" }
            ].map((stat, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 border border-gray-700/50 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-300">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">
                  {stat.number}
                </div>
                <div className="text-xl font-semibold text-white mb-1">{stat.label}</div>
                <div className="text-sm text-gray-400">{stat.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Join the Revolution
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            Be among the first filmmakers to compete in this historic festival.
          </p>
          
          {submitted ? (
            <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-2xl p-8 mb-8">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <p className="text-2xl text-green-400 font-semibold">Welcome to the future of film!</p>
              <p className="text-gray-300 mt-2">Check your email for exclusive updates.</p>
            </div>
          ) : (
            <div className="max-w-md mx-auto space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-6 py-4 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
              />
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
              >
                <Mail className="w-5 h-5 mr-2" />
                Get VIP Updates
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-gray-900/50 to-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Choose Your Creative Path
            </span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-3xl p-8 hover:border-cyan-400/50 transition-all duration-300">
              <div className="flex items-center mb-6">
                <Bot className="w-12 h-12 text-cyan-400 mr-4" />
                <h3 className="text-3xl font-bold text-cyan-300">Team Machine</h3>
              </div>
              <p className="text-lg text-gray-300 mb-6">
                Harness AI tools to create groundbreaking visuals and narratives.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 text-cyan-300">AI Films</div>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 text-cyan-300">Prompts</div>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 text-cyan-300">Full AI</div>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3 text-cyan-300">Gen Art</div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-3xl p-8 hover:border-green-400/50 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  <Bot className="w-8 h-8 text-green-400 mr-2" />
                  <User className="w-8 h-8 text-green-400 mr-4" />
                </div>
                <h3 className="text-3xl font-bold text-green-300">Team Hybrid</h3>
              </div>
              <p className="text-lg text-gray-300 mb-6">
                Blend human creativity with AI tools in perfect collaboration.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-300">AI + Human</div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-300">Best of Both</div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-300">Collaboration</div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-300">Innovation</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-3xl p-8 hover:border-purple-400/50 transition-all duration-300">
              <div className="flex items-center mb-6">
                <User className="w-12 h-12 text-purple-400 mr-4" />
                <h3 className="text-3xl font-bold text-purple-300">Team Human</h3>
              </div>
              <p className="text-lg text-gray-300 mb-6">
                Showcase the power of human creativity and authentic storytelling.
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-purple-300">Live Action</div>
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-purple-300">Animation</div>
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-purple-300">Documentary</div>
                <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-purple-300">Experimental</div>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <button 
              onClick={() => setCurrentPage('Submissions')}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center"
            >
              Explore All Categories
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  const SubmissionsPage = () => (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Submissions
            </span>
          </h1>
          <p className="text-2xl text-gray-300 mb-8">Submit your creative vision</p>
          <CountdownTimer />
          <button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
            <ExternalLink className="inline-block w-5 h-5 mr-2" />
            Submit via FilmFreeway (Coming Soon)
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-cyan-300 mb-6 flex items-center">
              <Bot className="w-8 h-8 mr-3" />
              Team Machine
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>• AI-generated films using latest tools (Runway, Sora, MidJourney)</li>
              <li>• Fully automated creative processes</li>
              <li>• Prompt-based storytelling and generative content</li>
              <li>• Must include technical documentation of AI tools used</li>
              <li>• Show prompts, iterations, and creative process</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-green-300 mb-6 flex items-center">
              <Bot className="w-6 h-6 mr-2" />
              <User className="w-6 h-6 mr-2" />
              Team Hybrid
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>• Blend AI tools with human creativity in collaboration</li>
              <li>• Collaborative human-AI workflows and processes</li>
              <li>• AI-assisted traditional filmmaking techniques</li>
              <li>• Must document both AI and human processes used</li>
              <li>• Balanced integration of both approaches (30-70% range)</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-3xl p-8">
            <h3 className="text-3xl font-bold text-purple-300 mb-6 flex items-center">
              <User className="w-8 h-8 mr-3" />
              Team Human
            </h3>
            <ul className="space-y-4 text-gray-300">
              <li>• Traditional filmmaking techniques and storytelling</li>
              <li>• Live-action, animation, documentary, experimental works</li>
              <li>• Minimal to zero AI assistance in creative process</li>
              <li>• Focus on human creativity, emotion, and craftsmanship</li>
              <li>• Showcase the irreplaceable human touch</li>
            </ul>
          </div>
        </div>

        {/* Main Categories */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              🎥 Main Competition Categories
            </span>
          </h2>
          
          <div className="text-center mb-12">
            <p className="text-xl text-gray-300 mb-4">
              All categories open to <span className="text-cyan-400 font-semibold">Team Machine</span>, <span className="text-green-400 font-semibold">Team Hybrid</span>, and <span className="text-purple-400 font-semibold">Team Human</span>
            </p>
            <p className="text-lg text-gray-400">
              Each entry must declare team affiliation upon submission
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Narrative Short",
                duration: "under 15 min",
                desc: "Original fiction storytelling — drama, sci-fi, comedy, thriller, etc. Focus on compelling characters and narrative structure.",
                fee: "$15",
                gradient: "from-blue-500/20 to-cyan-500/20",
                border: "border-cyan-500/30"
              },
              {
                title: "Documentary Short",
                duration: "under 20 min", 
                desc: "Real-world stories and non-fiction content. AI-related themes welcome but not required. Focus on authentic storytelling.",
                fee: "$15",
                gradient: "from-purple-500/20 to-pink-500/20",
                border: "border-purple-500/30"
              },
              {
                title: "Experimental/Avant-Garde",
                duration: "any length",
                desc: "Bold stylistic or conceptual work. Perfect for AI-driven visuals, hybrid approaches, or innovative sensory storytelling.",
                fee: "$15",
                gradient: "from-pink-500/20 to-red-500/20",
                border: "border-pink-500/30"
              },
              {
                title: "Animation / Motion Design",
                duration: "any length",
                desc: "2D, 3D, AI-generated, rotoscope, stop-motion, or mixed media. Showcase innovation in moving image creation.",
                fee: "$15",
                gradient: "from-green-500/20 to-cyan-500/20",
                border: "border-green-500/30"
              },
              {
                title: "Microfilms",
                duration: "under 2 min",
                desc: "Snackable cinema for the social media age. Fast-paced, idea-driven content perfect for TikTok/Instagram distribution.",
                fee: "$15",
                gradient: "from-yellow-500/20 to-orange-500/20",
                border: "border-yellow-500/30"
              },
              {
                title: "Music Video",
                duration: "under 8 min",
                desc: "Visual storytelling set to music. Showcase creative direction, cinematography, and artistic interpretation of musical works.",
                fee: "$15",
                gradient: "from-indigo-500/20 to-purple-500/20",
                border: "border-indigo-500/30"
              },
              {
                title: "Creators Ascend",
                duration: "any length",
                desc: "Art from the heart for planet earth. Films that focus on the love and beauty of planet earth and humanity. This is art from the soul. Not for profit but for healing.",
                fee: "$15",
                gradient: "from-emerald-500/20 to-teal-500/20",
                border: "border-emerald-500/30"
              },
              {
                title: "Feature Film",
                duration: "over 40 min",
                desc: "Full-length narrative, documentary, or experimental films. Showcase complete storytelling arcs and cinematic vision across extended runtime.",
                fee: "$33",
                gradient: "from-amber-500/20 to-orange-500/20",
                border: "border-amber-500/30"
              }
            ].map((category, index) => (
              <div key={index} className={`bg-gradient-to-br ${category.gradient} ${category.border} border rounded-2xl p-6 hover:border-opacity-70 transition-all duration-300 hover:shadow-xl`}>
                <h4 className="text-2xl font-bold text-white mb-2">{category.title}</h4>
                <p className="text-cyan-300 font-semibold mb-2">({category.duration})</p>
                <p className="text-2xl font-bold text-green-400 mb-4">{category.fee}</p>
                <p className="text-gray-300 leading-relaxed">{category.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Special Competitions */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              ⚔️ Special Competitions
            </span>
          </h2>
          <p className="text-center text-lg text-gray-400 mb-12">
            Live events with separate registration and prizes
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/40 rounded-3xl p-8 hover:border-purple-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10">
              <h4 className="text-3xl font-bold text-purple-300 mb-4">🧠 Prompt Battles</h4>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Format:</h5>
                <p className="text-gray-300 mb-4">
                  All three teams compete with identical creative prompts. Create 1–3 minute films in limited time.
                </p>
              </div>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Example Prompts:</h5>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start"><span className="text-purple-400 mr-2">•</span>"A love letter from a machine to a god"</li>
                  <li className="flex items-start"><span className="text-purple-400 mr-2">•</span>"The last artist on Earth"</li>
                  <li className="flex items-start"><span className="text-purple-400 mr-2">•</span>"What we lost when we won"</li>
                </ul>
              </div>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Schedule:</h5>
                <p className="text-gray-300">Tuesday 7PM (Qualifying) • Friday 12PM (Finals)</p>
              </div>
              
              <div>
                <h5 className="text-xl font-semibold text-white mb-3">Judging:</h5>
                <p className="text-gray-300">Expert panel + live audience voting</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/40 rounded-3xl p-8 hover:border-cyan-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10">
              <h4 className="text-3xl font-bold text-cyan-300 mb-4">🎬 72-Hour Film Throwdown</h4>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Timeline:</h5>
                <div className="space-y-2 text-gray-300">
                  <p><span className="text-cyan-400 font-semibold">Kickoff:</span> Friday 6 PM MST</p>
                  <p><span className="text-cyan-400 font-semibold">Deadline:</span> Monday 6 PM MST</p>
                  <p><span className="text-cyan-400 font-semibold">Weekend:</span> Sept 6–8 or 13–15</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Format:</h5>
                <p className="text-gray-300">
                  Teams of 1-5 people create short films using any approach: AI tools, traditional methods, or hybrid techniques.
                </p>
              </div>
              
              <div className="mb-6">
                <h5 className="text-xl font-semibold text-white mb-3">Entry Fee:</h5>
                <p className="text-gray-300">$50 per team</p>
              </div>
              
              <div>
                <h5 className="text-xl font-semibold text-white mb-3">Award Categories:</h5>
                <div className="flex flex-wrap gap-2">
                  {['Grand Champion', 'Best Use of AI', 'Best Performance', 'Best Writing', 'Crowd Favorite'].map((award, i) => (
                    <span key={i} className="bg-cyan-500/20 border border-cyan-500/30 px-3 py-1 rounded-full text-cyan-300 text-sm">
                      {award}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Requirements */}
        <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 border border-gray-600/30 rounded-3xl p-12 mb-16">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Submission Requirements</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-cyan-400 mb-4">📋 Required Materials</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• Completed submission form via FilmFreeway</li>
                <li>• Director's statement (500 words maximum)</li>
                <li>• High-resolution stills (3-5 images minimum)</li>
                <li>• Team Machine: AI process documentation</li>
                <li>• Team Hybrid: Both AI and human process docs</li>
                <li>• Optional: Behind-the-scenes content</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-purple-400 mb-4">⚙️ Technical Specifications</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• HD minimum (1920x1080), 4K preferred</li>
                <li>• MP4 or MOV format, H.264 codec</li>
                <li>• Maximum file size: 5GB per submission</li>
                <li>• Stereo audio minimum, 48kHz sample rate</li>
                <li>• English subtitles for non-English dialogue</li>
                <li>• Color grading and final output ready</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Submission Deadlines */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-500/40 rounded-3xl p-12">
            <h3 className="text-4xl font-bold text-white mb-6">⏰ Important Deadlines</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-black/30 rounded-xl p-6">
                <h4 className="text-xl font-bold text-green-400 mb-2">Early Bird</h4>
                <p className="text-lg text-white mb-2">Until August 16, 2025</p>
                <p className="text-2xl font-bold text-green-400">$10</p>
              </div>
              <div className="bg-black/30 rounded-xl p-6">
                <h4 className="text-xl font-bold text-red-400 mb-2">Final Deadline</h4>
                <p className="text-lg text-white mb-2">September 7, 2025</p>
                <p className="text-2xl font-bold text-red-400">$15</p>
              </div>
            </div>
            <p className="text-xl text-red-300 font-semibold">No submissions accepted after September 7th, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomePage />;
      case 'Submissions':
        return <SubmissionsPage />;
      default:
        return (
          <div className="min-h-screen bg-black text-white pt-20">
            <div className="max-w-6xl mx-auto px-4 py-12 text-center">
              <h1 className="text-6xl font-bold mb-8">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                  {currentPage}
                </span>
              </h1>
              <p className="text-2xl text-gray-300">Coming Soon</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <NavigationBar />
      {renderCurrentPage()}
    </div>
  );
};

export default FilmFestivalWebsite;
                