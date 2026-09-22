import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLegalSearch } from '../hooks/useLegalSearch';
import '../styles/pages.css';

const ALL_CARDS = [
  {
    id: 1,
    code: '302',
    act: 'IPC',
    title: 'Punishment for murder',
    tags: ['criminal', 'murder'],
    dotClass: '',
    subtitleClass: '',
    explainClass: '',
    strongClass: '',
    plainEnglish: 'Intentional killing is murder. It is the most serious crime against the human body. The punishment is either life imprisonment or the death penalty.',
    statute: '"Whoever commits murder shall be punished with death or imprisonment for life, and shall also be liable to fine."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: '',
    slug: 'section-302-ipc',
    readLinkClass: ''
  },
  {
    id: 2,
    code: '307',
    act: 'IPC',
    title: 'Attempt to murder',
    tags: ['criminal', 'attempt'],
    dotClass: '',
    subtitleClass: '',
    explainClass: '',
    strongClass: '',
    plainEnglish: 'Doing an act with the intention to kill, but failing to cause death. If hurt is caused, the penalty increases.',
    statute: '"Whoever does any act with such intention or knowledge... shall be punished with imprisonment... up to ten years..."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: '',
    slug: 'section-307-ipc',
    readLinkClass: ''
  },
  {
    id: 3,
    code: '376',
    act: 'IPC',
    title: 'Punishment for rape',
    tags: ['criminal', 'rape', 'sexual offences'],
    dotClass: 'red',
    subtitleClass: 'red-text',
    explainClass: 'red-border',
    strongClass: 'red-text',
    plainEnglish: 'Sexual intercourse without consent. The law is very strict, prescribing minimum 10 years rigorous imprisonment up to life.',
    statute: '"Whoever... commits rape, shall be punished with rigorous imprisonment... for a term which shall not be less than ten years..."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: 'red',
    slug: 'section-376-ipc',
    readLinkClass: 'red'
  },
  {
    id: 4,
    code: '304B',
    act: 'IPC',
    title: 'Dowry Death',
    tags: ['criminal', 'dowry'],
    dotClass: '',
    subtitleClass: '',
    explainClass: '',
    strongClass: '',
    plainEnglish: 'Where a woman dies unnaturally within 7 years of marriage, and it is shown she was harassed for dowry soon before death. Minimum punishment is 7 years imprisonment.',
    statute: '"Where the death of a woman is caused by burns or bodily injury or occurs otherwise than under normal circumstances within seven years of her marriage..."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: '',
    slug: 'section-304b-ipc',
    readLinkClass: ''
  },
  {
    id: 5,
    code: '420',
    act: 'IPC',
    title: 'Cheating & Fraud',
    tags: ['criminal', 'fraud'],
    dotClass: '',
    subtitleClass: '',
    explainClass: '',
    strongClass: '',
    plainEnglish: 'Deceiving someone to get them to hand over property. Commonly known as "420 fraud." Punishment up to 7 years.',
    statute: '"Whoever cheats and thereby dishonestly induces the person deceived to deliver any property..."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: '',
    slug: 'section-420-ipc',
    readLinkClass: ''
  },
  {
    id: 6,
    code: '125',
    act: 'CrPC',
    title: 'Maintenance',
    tags: ['civil', 'family'],
    dotClass: 'blue',
    subtitleClass: 'blue-text',
    explainClass: 'blue-border',
    strongClass: 'blue-text',
    plainEnglish: 'A magistrate can order a person to pay monthly allowance for the maintenance of their wife, children, or parents if they are neglected.',
    statute: '"If any person... neglects or refuses to maintain... his wife... minor child... or parents..."',
    sourceLink: 'https://www.indiacode.nic.in/handle/123456789/2256?view_type=browse',
    sourceClass: 'blue',
    slug: 'section-125-crpc',
    readLinkClass: 'blue'
  },
  {
    id: 7,
    code: '379',
    act: 'IPC',
    title: 'Theft',
    tags: ['criminal'],
    dotClass: '',
    subtitleClass: '',
    explainClass: '',
    strongClass: '',
    plainEnglish: 'Moving any movable property out of the possession of a person without their consent. The punishment for theft is imprisonment up to 3 years, a fine, or both.',
    statute: '"Whoever, intending to take dishonestly any movable property out of the possession of any person without that person\'s consent, moves that property, is said to commit theft."',
    sourceLink: 'https://www.indiacode.nic.in/repealedfileopen?rfilename=A1860-45.pdf',
    sourceClass: '',
    slug: 'section-379-ipc',
    readLinkClass: ''
  }
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [openCards, setOpenCards] = useState(new Set());
  const { searchProblemSolutions } = useLegalSearch();

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setSearchQuery('');
  };

  const toggleCard = (id) => {
    const newOpenCards = new Set(openCards);
    if (newOpenCards.has(id)) {
      newOpenCards.delete(id);
    } else {
      newOpenCards.add(id);
    }
    setOpenCards(newOpenCards);
  };

  const suggestions = searchProblemSolutions(searchQuery);
  const showSuggestions = searchQuery.trim().length >= 2 && suggestions.length > 0;

  const filteredCards = ALL_CARDS.filter(card => {
    const qLower = searchQuery.toLowerCase();
    const matchesSearch = card.title.toLowerCase().includes(qLower) || card.tags.join(' ').includes(qLower) || card.plainEnglish.toLowerCase().includes(qLower);
    const matchesFilter = activeFilter === 'all' || card.tags.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container">
      <section className="hero reveal visible">
        <div className="hero-glow"></div>
        <h1>
          Indian Penal Code<br/>
          <span className="accent-word">Simplified.</span>
        </h1>
        <p>A modern legal reference designed for clarity. Tap any section below to reveal its plain English explanation.</p>
        <div className="stats-row">
          <div className="stat">
            <div className="stat-num">500+</div>
            <div className="stat-label">Sections</div>
          </div>
          <div className="stat">
            <div className="stat-num">100%</div>
            <div className="stat-label">Free Access</div>
          </div>
          <div className="stat">
            <div className="stat-num">6</div>
            <div className="stat-label">Categories</div>
          </div>
        </div>
      </section>

      <div className="search-container reveal visible">
        <div className="search-wrap">
          <div className="search-box">
            <i className="bi bi-search"></i>
            <input 
              type="text" 
              placeholder="Describe your issue, e.g. 'someone cheated me online'..." 
              autoComplete="off"
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>
        </div>
        <div className="problem-chips">
          <span><i className="bi bi-lightbulb"></i> Try:</span>
          <button onClick={() => setSearchQuery('someone cheated me online')}>Online Fraud</button>
          <button onClick={() => setSearchQuery('husband not giving maintenance')}>Maintenance</button>
          <button onClick={() => setSearchQuery('demanding dowry after marriage')}>Dowry</button>
          <button onClick={() => setSearchQuery('someone stole my phone')}>Theft</button>
          <button onClick={() => setSearchQuery('sexual assault')}>Sexual Offences</button>
        </div>
        
        {showSuggestions && (
          <div className="suggestion-popup" style={{ display: 'block' }}>
            <div className="suggestion-popup-header">
              <i className="bi bi-lightbulb"></i> Suggested Solutions
            </div>
            {suggestions.slice(0, 4).map((item, idx) => {
              const baseSlug = item.link.replace('.html', '').toLowerCase().replace(/\s+/g, '-');
              return (
                <Link key={idx} className="suggestion-item" to={`/sections/${baseSlug}`}>
                  <div>
                    <span className="suggestion-section-badge"><span className="badge-dot"></span>{item.section}</span>
                    <span className="suggestion-title-text">— {item.title}</span>
                    <span className="suggestion-tag">Solution Available</span>
                  </div>
                  <div className="suggestion-solution">
                    <strong>Recommended:</strong> {item.solution}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <div className="filters reveal visible">
        {['all', 'criminal', 'murder', 'fraud', 'family', 'rape', 'attempt', 'dowry'].map(filter => (
          <button 
            key={filter} 
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => handleFilterClick(filter)}
          >
            {filter === 'rape' ? 'Sexual Offences' : filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>
        ))}
      </div>

      <div className="card-list">
        {filteredCards.map(card => {
          const isOpen = openCards.has(card.id);
          return (
            <article key={card.id} className={`section-card reveal visible ${isOpen ? 'open' : ''}`}>
              <div className="card-header" onClick={() => toggleCard(card.id)}>
                <div className="card-left">
                  <span className={`dot ${card.dotClass}`}></span>
                  <div>
                    <div className="card-title">Section {card.code}<span className="code-tag">{card.act}</span></div>
                    <div className={`card-subtitle ${card.subtitleClass}`}>{card.title}</div>
                  </div>
                </div>
                <i className="bi bi-chevron-down chevron"></i>
              </div>
              <div className="card-body">
                <div className="card-body-inner">
                  <div className={`explain-box ${card.explainClass}`}>
                    <strong className={card.strongClass}>Plain English:</strong><br/>
                    {card.plainEnglish}
                  </div>
                  <div className="statute-box clearfix">
                    {card.statute}<br/>
                    <a href={card.sourceLink} target="_blank" rel="noopener noreferrer" className={`source-badge ${card.sourceClass}`}>
                      Official Source <i className="bi bi-box-arrow-up-right"></i>
                    </a>
                  </div>
                  <div className="card-actions">
                    <Link to={`/sections/${card.slug}`} className={`read-link ${card.readLinkClass}`}>
                      Read Case Laws <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
