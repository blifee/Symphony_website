import React, { useState, useEffect } from 'react';
import { Globe, MapPin, ChevronRight, Menu, X } from 'lucide-react';

export default function SymphonyWebsite() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      title: 'Household Air Coolers',
      image: 'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80',
      description: 'Energy-efficient air coolers designed for homes, providing sustainable cooling with minimal environmental impact.'
    },
    {
      title: 'Tower Fan',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      description: 'Sleek tower fans with advanced air circulation technology for modern living spaces.'
    },
    {
      title: 'Commercial Cooling',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
      description: 'Industrial-grade cooling solutions for businesses, warehouses, and commercial establishments.'
    },
    {
      title: 'Large Space Vent Cooling',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
      description: 'High-capacity ventilation systems designed for large spaces and industrial applications.'
    }
  ];

  const offices = [
    {
      location: 'Bengaluru, India',
      address: 'Symphony House, FP 2 & 3, Benagaluru',
      flag: '🇮🇳',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&q=80'
    },
    {
      location: 'Nagoya, Japan',
      address: 'Nagoya Manufacturing Facility',
      flag: '🇯🇵',
      image: 'https://images.unsplash.com/photo-1590767950092-42b8362368da?w=600&q=80'
    },
    {
      location: 'Guangzhou, China',
      address: 'Guangzhou R&D and Innovation Center',
      flag: '🇨🇳',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80'
    },
    {
      location: 'Bangkok, Thailand',
      address: 'Bangkok Distribution Hub',
      flag: '🇹🇭',
      image: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=600&q=80'
    },
    {
      location: 'Munich, Germany',
      address: 'European Sales and Marketing Center',
      flag: '🇩🇪',
      image: 'https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=600&q=80'
    },
    {
      location: 'Singapore',
      address: 'APAC Regional Headquarters',
      flag: '🇸🇬',
      image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="bg-gradient-to-r from-yellow-400 to-lime-400 px-4 py-2 transform -skew-x-12">
                <span className="text-blue-600 font-bold text-2xl transform skew-x-12 inline-block">Symphony</span>
              </div>
              <span className="ml-3 text-sm text-gray-600 italic">Thinking of Tomorrow</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition">ABOUT</a>
              <a href="#products" className="text-gray-700 hover:text-blue-600 transition">PRODUCTS</a>
              <a href="#investors" className="text-gray-700 hover:text-blue-600 transition">INVESTORS</a>
              <a href="#esg" className="text-gray-700 hover:text-blue-600 transition">ESG</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">CONTACT</a>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                E-SHOP
              </button>
              <button className="flex items-center space-x-1 text-gray-700">
                <Globe size={20} />
                <span>IN</span>
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <nav className="flex flex-col space-y-4 px-4 py-6">
              <a href="#about" className="text-gray-700">ABOUT</a>
              <a href="#products" className="text-gray-700">PRODUCTS</a>
              <a href="#investors" className="text-gray-700">INVESTORS</a>
              <a href="#esg" className="text-gray-700">ESG</a>
              <a href="#contact" className="text-gray-700">CONTACT</a>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full w-full">
                E-SHOP
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80)',
            filter: 'brightness(0.7)'
          }}
        />
        <div className="relative h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Across weather zones
            </h1>
          </div>
        </div>
      </section>

      {/* Sustainable Solutions Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Creating sustainable<br />cooling solutions
            </h2>
          </div>

          {/* Products Section */}
          <div id="products" className="mb-16">
            <h3 className="text-3xl font-bold text-blue-600 mb-8">
              Air Cooling Solutions for all your needs
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product, idx) => (
                <div key={idx} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-blue-600 mb-2">{product.title}</h4>
                  <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                  <a href="#" className="text-blue-600 font-semibold flex items-center hover:underline">
                    See more <ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-green-900 to-emerald-950 text-white relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-30">
          <Globe size={500} className="text-green-400" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-5xl font-bold mb-2">25 Million +</h3>
              <p className="text-green-300">Happy customers worldwide</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">144,153,143</h3>
              <p className="text-green-300">Units sold globally</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold mb-2">2,013,765,607</h3>
              <p className="text-green-300">CO₂ emissions saved (kg)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Thinking of Tomorrow Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-blue-600 text-white p-12 rounded-lg">
              <h2 className="text-4xl font-bold mb-6">Thinking of Tomorrow</h2>
              <p className="text-lg mb-6">
                At Symphony, we're not just cooling spaces - we're creating a sustainable future. Our innovative solutions combine cutting-edge technology with environmental responsibility.
              </p>
              <p className="text-lg mb-8">
                With a presence in over 60 countries, we're committed to delivering efficient, eco-friendly cooling solutions that make a difference.
              </p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                Learn More About Us
              </button>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pioneer Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
                alt="Modern interior with air cooler"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Pioneer of evaporative air coolers for households with a presence in 60+ countries
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                As the global leader in air cooling technology, Symphony has revolutionized the way millions of people experience comfort in their homes and workplaces.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our commitment to innovation and sustainability has made us the trusted choice across diverse weather zones and climates worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-950 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-2/3 h-full opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1200&q=80"
            alt="World map"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-bold mb-12">
            Across the world, we serve millions of customers across weather zones.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">60+ Countries</h3>
                <p className="text-blue-200">Global market presence</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Globe size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">6 Continents</h3>
                <p className="text-blue-200">Worldwide distribution network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our global offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, idx) => (
              <div key={idx} className="border rounded-lg overflow-hidden hover:shadow-lg transition">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={office.image}
                    alt={office.location}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className="text-2xl mr-2">{office.flag}</span>
                    <h3 className="text-xl font-bold text-gray-900">{office.location}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{office.address}</p>
                  <a href="#" className="text-blue-600 font-semibold flex items-center hover:underline">
                    Details <ChevronRight size={16} className="ml-1" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Symphony Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">Latest Symphony</h2>
              <p className="text-xl mb-8">
                Stay updated with our newest innovations, sustainability initiatives, and company news.
              </p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition">
                View All News
              </button>
            </div>
            <div className="rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="bg-gradient-to-r from-yellow-400 to-lime-400 px-4 py-2 transform -skew-x-12 inline-block mb-4">
                <span className="text-blue-600 font-bold text-xl transform skew-x-12 inline-block">Symphony</span>
              </div>
              <p className="text-gray-400 text-sm">Thinking of Tomorrow</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Press</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Household Coolers</a></li>
                <li><a href="#" className="hover:text-white transition">Commercial Solutions</a></li>
                <li><a href="#" className="hover:text-white transition">Industrial Systems</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Support</a></li>
                <li><a href="#" className="hover:text-white transition">Sales</a></li>
                <li><a href="#" className="hover:text-white transition">Locations</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Symphony Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
