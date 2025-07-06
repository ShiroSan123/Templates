import React, { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import type { Page } from '../../../data/pages';
import { sidebarPages } from '../../../data/pages';

const getRelevanceScore = (text: string, query: string): number => {
  const textLower = text.toLowerCase();
  const queryLower = query.toLowerCase();
  
  if (textLower.startsWith(queryLower)) return 0;
  if (textLower.includes(queryLower)) return 1;
  
  let minDistance = Infinity;
  for (let i = 0; i <= textLower.length - queryLower.length; i++) {
    let distance = 0;
    for (let j = 0; j < queryLower.length; j++) {
      if (textLower[i + j] !== queryLower[j]) distance++;
    }
    if (distance < minDistance) minDistance = distance;
  }
  
  return 2 + minDistance / queryLower.length;
};

const PageItem: React.FC<{
  page: Page;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
  closeSearchResults?: () => void;
}> = ({ page, setActiveSection, depth = 0, searchQuery = '', closeSearchResults }) => {
  const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});

  const toggleSubMenu = (pageName: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [pageName]: !prev[pageName],
    }));
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text;
    
    const index = text.toLowerCase().indexOf(query.toLowerCase());
    if (index === -1) return text;
    
    return (
      <>
        {text.substring(0, index)}
        <span className="bg-yellow-200">
          {text.substring(index, index + query.length)}
        </span>
        {text.substring(index + query.length)}
      </>
    );
  };

  const handleClick = () => {
    setActiveSection(page.name);
    if (closeSearchResults) closeSearchResults();
  };

  return (
    <div key={page.name}>
      <div className="flex items-center justify-between">
        <Link
          to={page.pathSidebar || page.path}
          className={`block py-2 px-3 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-2xl subtle-glow transition-colors duration-300 flex-1 ${
            depth > 0 ? 'text-sm ml-4' : ''
          }`}
          onClick={handleClick}
        >
          {searchQuery ? highlightMatch(page.name, searchQuery) : page.name}
        </Link>
        {page.subPages && page.subPages.length > 0 && (
          <button
            className="px-2 py-2 text-[--neutral-darkgray] hover:text-[--neutral-teal] transition-colors duration-300"
            onClick={() => toggleSubMenu(page.name)}
          >
            {openSubMenus[page.name] ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : (
              <ChevronDownIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {page.subPages && (openSubMenus[page.name] || searchQuery) && (
        <div className="ml-4 mt-1 flex flex-col gap-2 animate-slide-down">
          {page.subPages.map((subPage) => (
            <PageItem
              key={subPage.name}
              page={subPage}
              setActiveSection={setActiveSection}
              depth={depth + 1}
              searchQuery={searchQuery}
              closeSearchResults={closeSearchResults}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection, toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const isAuthenticated = !!authContext?.user;
  const userName = authContext?.user?.name || '';
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const filteredPages = useMemo(() => {
    if (!searchQuery) return [];

    const searchLower = searchQuery.toLowerCase();
    
    const flattenPages = (pages: Page[], parentPath = ''): Page[] => {
      return pages.reduce<Page[]>((acc, page) => {
        const fullPath = parentPath ? `${parentPath} > ${page.name}` : page.name;
        const flattenedPage = {
          ...page,
          displayPath: fullPath,
          relevance: getRelevanceScore(page.name, searchLower)
        };
        
        return [
          ...acc,
          flattenedPage,
          ...(page.subPages ? flattenPages(page.subPages, fullPath) : [])
        ];
      }, []);
    };

    const allPages = flattenPages(sidebarPages);
    const matchedPages = allPages.filter(page => 
      page.name.toLowerCase().includes(searchLower)
    );
    
    return matchedPages.sort((a, b) => a.relevance - b.relevance);
  }, [searchQuery, sidebarPages]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowSearchResults(e.target.value.length > 0);
  };

  const closeSearchResults = () => {
    setShowSearchResults(false);
    setSearchQuery('');
  };

  return (
    <div className="w-full bg-neutral-200 md:bg-white md:w-64 text-[--neutral-darkgray] h-full md:fixed md:h-screen shadow-lg border-r border-gray-300 flex flex-col">
      <div className="p-6 flex flex-col h-full">
        <div className="flex-grow">
          <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal]">Lory.co</h1>
          
          {/* Поле поиска */}
          <div className="mt-4 relative z-20">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Поиск страниц..."
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--neutral-teal] focus:border-transparent"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.length > 0 && setShowSearchResults(true)}
            />
            {/* Кнопка очистки поиска */}
            {searchQuery && (
              <button
                onClick={closeSearchResults}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          
          {/* Результаты поиска под полем ввода */}
          {showSearchResults && (
            <div className="mt-2 bg-white rounded-lg shadow-md border border-gray-200 max-h-[calc(100vh-200px)] overflow-y-auto absolute z-10 left-6 right-6">
              <div className="p-2">
                {filteredPages.length > 0 ? (
                  filteredPages.slice(0, 10).map((page) => (
                    <PageItem
                      key={page.name}
                      page={page}
                      setActiveSection={setActiveSection}
                      searchQuery={searchQuery}
                      closeSearchResults={closeSearchResults}
                    />
                  ))
                ) : (
                  <div className="p-4 text-center text-gray-500">
                    <MagnifyingGlassIcon className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                    <p>Ничего не найдено</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Основное меню */}
          <nav className="mt-6 flex flex-col gap-2">
            {sidebarPages.map((page) => (
              <PageItem 
                key={page.name} 
                page={page} 
                setActiveSection={setActiveSection}
              />
            ))}
          </nav>
        </div>
        
        {/* Кнопка входа в аккаунт - закреплена внизу */}
        <div className="mt-auto pt-6 border-t border-gray-200">
          {isAuthenticated ? (
            <button
              className="w-full py-3 px-4 rounded-xl bg-[--neutral-teal] text-white font-medium hover:bg-[--neutral-teal-dark] transition-colors duration-300 flex items-center justify-between"
              onClick={toggleProfile}
            >
              <span>Аккаунт</span>
              <span className="text-sm">{userName}</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="py-3 px-4 rounded-xl bg-[--neutral-teal] text-black font-medium hover:bg-[--neutral-teal-dark] transition-colors duration-300 block text-center"
              onClick={() => setActiveSection('Вход')}
            >
              Войти
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;