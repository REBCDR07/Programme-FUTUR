import { useState } from 'react';

export default function RealisationsFilter() {
  const [filterKey, setFilterKey] = useState('*');

  const filters = [
    { key: '*', label: 'Tout' },
    { key: '2021', label: '2021' },
    { key: '2022', label: '2022' },
    { key: '2023', label: '2023' },
  ];

  const realizations = [
    { src: '/images/rea/rea-2021-1.jpg', year: '2021' },
    { src: '/images/rea/rea-2021-2.jpg', year: '2021' },
    { src: '/images/rea/rea-2021-3.jpg', year: '2021' },
    { src: '/images/rea/rea-2021-4.jpg', year: '2021' },
    { src: '/images/realisation1.jpeg', year: '2022' },
    { src: '/images/2020.jpg', year: '2022' },
    { src: '/images/rea/rea-2023-1.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-2.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-3.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-4.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-5.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-6.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-7.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-8.jpg', year: '2023' },
    { src: '/images/rea/rea-2023-10.jpg', year: '2023' },
  ];

  const visibleRealisations = filterKey === '*'
    ? realizations
    : realizations.filter((realisation) => realisation.year === filterKey);

  const handleFilterChange = key => {
    setFilterKey(key);
  };

  return (
    <section className='p-5 lg:p-10 bg-gray-300'>
      <div className="filters text-center p-2">
        {filters.map((filter) => (
          <button
            key={filter.key}
            className={`mx-2 rounded-3xl border border-[#24324d] px-4 py-2 font-semibold ${filterKey === filter.key ? 'bg-[#24324d] text-white' : 'hover:scale-110'}`}
            onClick={() => handleFilterChange(filter.key)}
            type='button'
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 p-2">
        {visibleRealisations.map((realisation, index) => (
          <div key={`${realisation.year}-${index}`} className='grid-item'>
            <img className='h-80 w-full object-cover' src={realisation.src} alt={`Réalisation ${realisation.year} - ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
