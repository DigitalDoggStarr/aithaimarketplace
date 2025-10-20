import React, { useState, useEffect } from 'react';
import { Search, Star, BookmarkPlus, CheckCircle2, TrendingUp, Flame } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { aiTools, categories } from '../mockData';
import { useLanguage } from '../context/LanguageContext';

const AIToolsDirectory = ({ searchQuery }) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('popular');
  const [visibleCount, setVisibleCount] = useState(6);

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, searchQuery, activeTab]);

  // Filter tools based on search query and category
  const getFilteredTools = () => {
    let filtered = aiTools;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(tool => tool.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery && searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(tool => 
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.tags.some(tag => tag.toLowerCase().includes(query)) ||
        tool.category.toLowerCase().includes(query)
      );
    }

    // Sort by tab selection
    if (activeTab === 'recent') {
      // Reverse order for "recently added"
      filtered = [...filtered].reverse();
    }

    return filtered;
  };

  const filteredTools = getFilteredTools();
  const visibleTools = filteredTools.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTools.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
  };

  return (
    <section id="ai-tools-section" className="py-16 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Flame className="w-4 h-4 text-white" />
            <span className="text-sm font-medium text-white">{t('tools.badge')}</span>
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">{t('tools.title')}</h2>
          <p className="text-lg text-purple-100 max-w-2xl mx-auto">
            {t('tools.subtitle')}
          </p>
        </div>

        {/* Tabs for Popular / Recently Added */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
            <TabsTrigger value="popular" className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>{t('tools.popular')}</span>
            </TabsTrigger>
            <TabsTrigger value="recent" className="flex items-center space-x-2">
              <Star className="w-4 h-4" />
              <span>{t('tools.recent')}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-8">
            {/* Search Results Info */}
            {searchQuery && (
              <div className="mb-6 text-center">
                <p className="text-white">
                  {filteredTools.length} results for "<span className="font-bold">{searchQuery}</span>"
                  {selectedCategory !== 'all' && ` in ${selectedCategory}`}
                </p>
                {(searchQuery || selectedCategory !== 'all') && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleResetFilters}
                    className="mt-2 text-white hover:bg-white/20"
                  >
                    Clear Filters
                  </Button>
                )}
              </div>
            )}

            {/* Categories */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{t('tools.categories')}</h3>
                {selectedCategory !== 'all' && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setSelectedCategory('all')}
                    className="text-purple-200 hover:text-white hover:bg-white/20"
                  >
                    Show All
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.name)}
                    className={`p-4 rounded-lg border-2 transition-all text-left group ${
                      selectedCategory === category.name
                        ? 'bg-white/30 border-white/60'
                        : 'bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className={`w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center transition-transform ${
                        selectedCategory === category.name ? 'scale-110' : 'group-hover:scale-110'
                      }`}>
                        <span className="text-white text-xl">🤖</span>
                      </div>
                      <span className="text-sm font-medium text-purple-200">{category.count}</span>
                    </div>
                    <h4 className={`font-medium transition-colors ${
                      selectedCategory === category.name ? 'text-white' : 'text-white group-hover:text-purple-200'
                    }`}>{category.name}</h4>
                  </button>
                ))}
              </div>
            </div>

            {/* Tools Grid */}
            {visibleTools.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 gap-6">
                  {visibleTools.map((tool) => (
                    <Card key={tool.id} className="hover:shadow-lg transition-shadow border-2 hover:border-purple-200 group">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          {/* Tool Icon */}
                          <div className="flex-shrink-0">
                            <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-gray-200 group-hover:border-purple-400 transition-colors">
                              <img 
                                src={tool.icon} 
                                alt={tool.name} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>

                          {/* Tool Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                                  {tool.name}
                                </h3>
                                {tool.verified && (
                                  <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                                )}
                              </div>
                              <Button variant="ghost" size="sm" className="-mr-2">
                                <BookmarkPlus className="w-4 h-4" />
                              </Button>
                            </div>

                            <p className="text-gray-600 text-sm mb-3">{tool.description}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-3">
                              {tool.tags.map((tag, index) => (
                                <Badge key={index} variant="secondary" className="text-xs bg-purple-100 text-purple-700 hover:bg-purple-200">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                  <span className="text-sm font-medium text-gray-700">{tool.rating}</span>
                                  <span className="text-sm text-gray-500">({tool.reviews})</span>
                                </div>
                              </div>
                              <a href={tool.link} target="_blank" rel="noopener noreferrer">
                                <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white">
                                  {t('tools.visit')}
                                </Button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Load More Button */}
                {hasMore && (
                  <div className="text-center mt-8">
                    <Button 
                      size="lg" 
                      variant="outline" 
                      onClick={handleLoadMore}
                      className="border-2 border-white text-white hover:bg-white hover:text-purple-600"
                    >
                      {t('tools.loadmore')} ({filteredTools.length - visibleCount} more)
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-white text-lg">No tools found matching your criteria.</p>
                <Button 
                  variant="ghost" 
                  onClick={handleResetFilters}
                  className="mt-4 text-white hover:bg-white/20"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default AIToolsDirectory;
