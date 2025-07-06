import React, { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import type { Page } from '../../../data/pages';
import { sidebarPages } from '../../../data/pages';

// Функция для вычисления "расстояния" между строками (чем меньше, тем более релевантно)
const getRelevanceScore = (text: string, query: string): number => {
  const textLower = text.toLowerCase();
  const queryLower = query.toLowerCase();
  
  // Если строка начинается с запроса - самый высокий приоритет
  if (textLower.startsWith(queryLower)) return 0;
  
  // Если запрос содержится в строке - средний приоритет
  if (textLower.includes(queryLower)) return 1;
  
  // Если есть частичное совпадение - вычисляем "расстояние"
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
          className={`block py-2 px-3 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-2xl subtle-glow transition-colors duration-300 flex-1 ${depth > 0 ? 'text-sm ml-4' : ''}`}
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

const SearchResults: React.FC<{
  results: Page[];
  searchQuery: string;
  setActiveSection: (section: string) => void;
  onClose: () => void;
}> = ({ results, searchQuery, setActiveSection, onClose }) => {
  return (
    <div className="absolute z-10 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
      <div className="p-3 border-b border-gray-200 flex justify-between items-center">
        <h3 className="font-medium text-gray-700">Результаты поиска</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="p-2">
        {results.length > 0 ? (
          results.map((page) => (
            <PageItem
              key={page.name}
              page={page}
              setActiveSection={setActiveSection}
              searchQuery={searchQuery}
              closeSearchResults={onClose}
            />
          ))
        ) : (
          <div className="p-3 text-center text-gray-500">Ничего не найдено</div>
        )}
      </div>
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
    
    // Собираем все страницы в плоский массив с учетом вложенности
    const flattenPages = (pages: Page[], parentPath = ''): Page[] => {
      return pages.reduce<Page[]>((acc, page) => {
        const fullPath = parentPath ? `${parentPath} > ${page.name}` : page.name;
        const flattenedPage = {
          ...page,
          // Добавляем вычисляемый путь для лучшего отображения в результатах
          displayPath: fullPath,
          // Вычисляем релевантность для сортировки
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
    
    // Фильтруем только те страницы, которые содержат запрос
    const matchedPages = allPages.filter(page => 
      page.name.toLowerCase().includes(searchLower)
    );
    
    // Сортируем по релевантности (чем меньше score, тем выше в списке)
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
    <div className="w-full bg-neutral-200 md:bg-white md:w-64 text-[--neutral-darkgray] h-full md:fixed md:h-screen shadow-lg border-r border-gray-300 flex flex-col relative">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal]">Lory.co</h1>
        
        {/* Search Input */}
        <div className="mt-4 relative">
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
          
          {showSearchResults && (
            <SearchResults
              results={filteredPages.slice(0, 10)} // Показываем только топ-10 результатов
              searchQuery={searchQuery}
              setActiveSection={setActiveSection}
              onClose={closeSearchResults}
            />
          )}
        </div>
        
        {/* Regular sidebar navigation (hidden when search results are shown) */}
        {!showSearchResults && (
          <>
            <nav className="mt-6 flex flex-col gap-2">
              {sidebarPages.map((page) => (
                <PageItem 
                  key={page.name} 
                  page={page} 
                  setActiveSection={setActiveSection}
                />
              ))}
            </nav>
          </>
        )}
      </div>
      
      {!showSearchResults && (
        <div className="mt-auto p-6">
          {isAuthenticated ? (
            <button
              className="py-2 px-3 rounded-2xl text-[--neutral-darkgray] font-semibold font-inter hover:text-[--neutral-teal] subtle-glow transition-colors duration-300 w-full text-left"
              onClick={toggleProfile}
            >
              Привет, {userName}!
            </button>
          ) : (
            <Link
              to="/login"
              className="py-2 px-3 rounded-2xl w-full text-center block transition-all duration-300"
              onClick={() => setActiveSection('Вход')}
            >
              Авторизоваться
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Sidebar;