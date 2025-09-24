import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const SearchBar = ({ 
  searchTerm, 
  onSearchChange, 
  suggestions, 
  onSuggestionSelect, 
  currentLanguage 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const searchRef = useRef(null);
  const suggestionRefs = useRef([]);

  const searchLabels = {
    fr: {
      placeholder: 'Rechercher dans le menu...',
      noResults: 'Aucun résultat trouvé',
      suggestions: 'Suggestions',
      recentSearches: 'Recherches récentes'
    },
    ar: {
      placeholder: 'البحث في القائمة...',
      noResults: 'لم يتم العثور على نتائج',
      suggestions: 'اقتراحات',
      recentSearches: 'عمليات البحث الأخيرة'
    },
    en: {
      placeholder: 'Search menu...',
      noResults: 'No results found',
      suggestions: 'Suggestions',
      recentSearches: 'Recent searches'
    }
  };

  const labels = searchLabels?.[currentLanguage];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef?.current && !searchRef?.current?.contains(event?.target)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchTerm && suggestions?.length > 0) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
    setHighlightedIndex(-1);
  }, [searchTerm, suggestions]);

  const handleKeyDown = (e) => {
    if (!isOpen || suggestions?.length === 0) return;

    switch (e?.key) {
      case 'ArrowDown':
        e?.preventDefault();
        setHighlightedIndex(prev => 
          prev < suggestions?.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e?.preventDefault();
        setHighlightedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions?.length - 1
        );
        break;
      case 'Enter':
        e?.preventDefault();
        if (highlightedIndex >= 0) {
          handleSuggestionClick(suggestions?.[highlightedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        searchRef?.current?.querySelector('input')?.blur();
        break;
    }
  };

  const handleSuggestionClick = (suggestion) => {
    onSuggestionSelect(suggestion);
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    onSearchChange(value);
    if (value?.trim()) {
      setIsOpen(true);
    }
  };

  const handleInputFocus = () => {
    if (searchTerm && suggestions?.length > 0) {
      setIsOpen(true);
    }
  };

  const clearSearch = () => {
    onSearchChange('');
    setIsOpen(false);
    setHighlightedIndex(-1);
    searchRef?.current?.querySelector('input')?.focus();
  };

  const highlightMatch = (text, searchTerm) => {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text?.split(regex);
    
    return parts?.map((part, index) => 
      regex?.test(part) ? (
        <mark key={index} className="bg-accent/30 text-accent-foreground rounded px-1">
          {part}
        </mark>
      ) : part
    );
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Input
          type="search"
          placeholder={labels?.placeholder}
          value={searchTerm}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          className="pl-10 pr-10"
        />
        
        {/* Search Icon */}
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
          <Icon name="Search" size={18} />
        </div>

        {/* Clear Button */}
        {searchTerm && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-foreground transition-colors duration-200 p-1 rounded-full hover:bg-muted"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {isOpen && suggestions?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto"
          >
            <div className="py-2">
              {suggestions?.map((suggestion, index) => (
                <button
                  key={`${suggestion?.type}-${suggestion?.id}-${index}`}
                  ref={el => suggestionRefs.current[index] = el}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-colors duration-200 ${
                    highlightedIndex === index ? 'bg-muted' : ''
                  }`}
                >
                  <div className="flex-shrink-0">
                    <Icon 
                      name={suggestion?.type === 'item' ? 'UtensilsCrossed' : 'Tag'} 
                      size={16} 
                      className="text-text-secondary" 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium font-body text-foreground truncate">
                      {highlightMatch(suggestion?.name?.[currentLanguage], searchTerm)}
                    </div>
                    {suggestion?.category && (
                      <div className="text-xs text-text-secondary font-caption">
                        {suggestion?.category?.[currentLanguage]}
                      </div>
                    )}
                    {suggestion?.description && (
                      <div className="text-xs text-text-secondary font-caption truncate mt-1">
                        {highlightMatch(suggestion?.description?.[currentLanguage], searchTerm)}
                      </div>
                    )}
                  </div>
                  {suggestion?.price && (
                    <div className="flex-shrink-0 text-sm font-medium font-body text-primary">
                      {new Intl.NumberFormat('fr-FR', {
                        style: 'currency',
                        currency: 'MAD',
                        minimumFractionDigits: 0,
                        maximumFractionDigits: 0
                      })?.format(suggestion?.price)?.replace('MAD', 'MAD')}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* No Results */}
      <AnimatePresence>
        {isOpen && searchTerm && suggestions?.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg z-50"
          >
            <div className="py-8 px-4 text-center">
              <Icon name="Search" size={24} className="text-text-secondary mx-auto mb-2" />
              <p className="text-sm text-text-secondary font-body">{labels?.noResults}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;