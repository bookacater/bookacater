import { useState, useMemo } from 'react';
import { MapPin, Star, Search } from 'lucide-react';
import { caterers } from '../data/caterers';
import ChromaGrid from '../components/ChromaGrid';

export default function Caterers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [foodTypeFilter, setFoodTypeFilter] = useState('');

  const filteredCaterers = useMemo(() => {
    return caterers
      .filter(caterer => {
        const matchesSearch =
          caterer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          caterer.cuisines.some(c => c.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesLocation =
          locationFilter === '' ||
          caterer.location.toLowerCase().includes(locationFilter.toLowerCase());
        const matchesFood =
          foodTypeFilter === '' || caterer.foodType.includes(foodTypeFilter);

        return matchesSearch && matchesLocation && matchesFood;
      })
      // Pin high-paid / premium caterers to the top
      .sort((a, b) => Number(Boolean(b.isPremium)) - Number(Boolean(a.isPremium)));
  }, [searchTerm, locationFilter, foodTypeFilter]);

  const chromaItems = useMemo(() => {
    return filteredCaterers.map(caterer => {
      const isPremium = Boolean(caterer.isPremium);
      const isPureVeg = caterer.foodType === 'Veg';

      return {
        id: caterer.id,
        image: caterer.image,
        title: caterer.name,
        badge: caterer.foodType,
        premium: isPremium,
        premiumBadge: 'Premium',
        accent: isPremium ? '#d4af37' : isPureVeg ? '#16a34a' : '#8b1e3f',
        to: `/caterers/${caterer.id}`,
        rating: (
          <span
            className={`flex items-center text-sm font-semibold px-2 py-0.5 rounded ${
              isPremium
                ? 'text-amber-300 bg-amber-400/15 border border-amber-400/30'
                : 'text-brand-gold bg-amber-50'
            }`}
          >
            <Star size={14} className="fill-current mr-1" /> {caterer.rating}
          </span>
        ),
        subtitle: (
          <>
            <MapPin size={14} className="mr-1 flex-shrink-0" />
            <span className="truncate">{caterer.location}</span>
          </>
        ),
        tags: caterer.cuisines,
        footer: (
          <div className="flex justify-between items-center">
            <div>
              <p className={`text-xs ${isPremium ? 'text-amber-200/70' : 'text-gray-500'}`}>
                Starting from
              </p>
              <p className={`font-bold ${isPremium ? 'text-amber-300' : 'text-brand-wine'}`}>
                ₹{caterer.startingPriceVeg || caterer.startingPriceNonVeg}{' '}
                <span
                  className={`text-xs font-normal ${
                    isPremium ? 'text-amber-100/65' : 'text-gray-500'
                  }`}
                >
                  / plate
                </span>
              </p>
            </div>
            <span
              className={`px-4 py-2 rounded-md font-semibold text-sm transition-all ${
                isPremium
                  ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-stone-950 shadow-sm'
                  : 'bg-brand-wine text-white'
              }`}
            >
              View Profile
            </span>
          </div>
        )
      };
    });
  }, [filteredCaterers]);

  return (
    <div className="bg-brand-cream min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filters */}
        <div className="mb-10">
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-brand-charcoal mb-4">
            Find Catering Services in Hyderabad
          </h1>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Browse catering professionals based on your location, event type, cuisine and budget.
          </p>

          <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search caterers or cuisines..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-md outline-none focus:border-brand-wine"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex-1 flex gap-4">
              <select
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-md outline-none focus:border-brand-wine"
                value={locationFilter}
                onChange={e => setLocationFilter(e.target.value)}
              >
                <option value="">Where is your event?</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="secunderabad">Secunderabad</option>
                <option value="banjara-hills">Banjara Hills</option>
                <option value="jubilee-hills">Jubilee Hills</option>
                <option value="madhapur">Madhapur</option>
                <option value="hitec-city">HITEC City</option>
                <option value="gachibowli">Gachibowli</option>
                <option value="kondapur">Kondapur</option>
                <option value="kukatpally">Kukatpally</option>
                <option value="miyapur">Miyapur</option>
                <option value="bachupally">Bachupally</option>
                <option value="uppal">Uppal</option>
                <option value="lb-nagar">LB Nagar</option>
                <option value="dilsukhnagar">Dilsukhnagar</option>
                <option value="mehdipatnam">Mehdipatnam</option>
                <option value="tolichowki">Tolichowki</option>
                <option value="attapur">Attapur</option>
                <option value="kompally">Kompally</option>
                <option value="sainikpuri">Sainikpuri</option>
                <option value="shamshabad">Shamshabad</option>
              </select>

              <select
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-md outline-none focus:border-brand-wine"
                value={foodTypeFilter}
                onChange={e => setFoodTypeFilter(e.target.value)}
              >
                <option value="">All Food Types</option>
                <option value="Veg & Non-Veg">Veg & Non-Veg</option>
                <option value="Veg">Pure Veg</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="mb-6 flex justify-between items-center">
          <p className="font-medium text-gray-700">{filteredCaterers.length} caterers found</p>
        </div>

        {/* ChromaGrid */}
        {chromaItems.length > 0 ? (
          <ChromaGrid
            items={chromaItems}
            theme="light"
            columns={3}
            minCardWidth={280}
            gap={24}
            radius={280}
            grayscale={0}
            dim={0}
            glow={0.55}
            borderGlow={1}
            aspectRatio="16 / 10"
            cardRadius={16}
          />
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
            <h3 className="text-2xl font-bold text-brand-charcoal mb-2">No caterers found</h3>
            <p className="text-gray-500">Try changing your filters or search terms.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setLocationFilter('');
                setFoodTypeFilter('');
              }}
              className="mt-4 text-brand-wine font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}