import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  PlayCircle, 
  Search, 
  Filter, 
  Home as HomeIcon, 
  BookOpen, 
  Navigation,
  Menu,
  X
} from "lucide-react";

const VIDEOS = [
  {
    id: "cubxmK6O3VY",
    title: "Everything You Need To Know About RouteIQ",
    category: "Getting Started",
    duration: "12:45",
    description: "A comprehensive overview of RouteIQ features, installation, and basic configuration."
  },
  {
    id: "ACjjXpHZnxc",
    title: "Live Tracking in RouteIQ",
    category: "Advanced Features",
    duration: "08:20",
    description: "Learn how to use live tracking to monitor field team locations in real-time."
  },
  {
    id: "rPTjMY4NDKM",
    title: "RouteIQ for Zoho CRM - Overview",
    category: "Getting Started",
    duration: "02:15",
    description: "Quick introduction to the core capabilities of RouteIQ for sales teams."
  },
  {
    id: "z8O2GXSvBuk",
    title: "Sales Route Planning & Mapping",
    category: "Route Planning",
    duration: "03:30",
    description: "Deep dive into creating and optimizing sales routes for maximum efficiency."
  },
  {
    id: "tXjAH_H9KjI",
    title: "Introducing Live Location Tracking",
    category: "Advanced Features",
    duration: "01:50",
    description: "Feature spotlight on the new live location tracking capabilities."
  },
  {
    id: "1y7yeChfZkY",
    title: "Introduction to Zoho RouteIQ",
    category: "Getting Started",
    duration: "04:10",
    description: "Basics of visualizing CRM data on a map and planning your first route."
  }
];

const CATEGORIES = ["All", "Getting Started", "Route Planning", "Advanced Features"];

export default function VideoLibrary() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredVideos = VIDEOS.filter(video => {
    const matchesCategory = activeCategory === "All" || video.category === activeCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/20 bg-white/95 backdrop-blur shadow-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/trace-logo.svg" alt="Trace Restoration" className="h-8" />
            <span className="text-sm font-medium text-slate-600 hidden sm:inline">Video Library</span>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            <Button variant="ghost" size="sm" onClick={() => window.location.href = '/'} className="text-slate-700">
              <HomeIcon className="h-4 w-4 mr-2" /> Home
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.location.href = '/encyclopedia'} className="text-slate-700">
              <BookOpen className="h-4 w-4 mr-2" /> Encyclopedia
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.location.href = '/routeiq'} className="text-slate-700">
              <Navigation className="h-4 w-4 mr-2" /> RouteIQ Guide
            </Button>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-white pt-20 px-6">
          <nav className="flex flex-col gap-4">
            <Button variant="ghost" className="justify-start" onClick={() => window.location.href = '/'}>
              <HomeIcon className="h-5 w-5 mr-3" /> Home
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => window.location.href = '/encyclopedia'}>
              <BookOpen className="h-5 w-5 mr-3" /> Encyclopedia
            </Button>
            <Button variant="ghost" className="justify-start" onClick={() => window.location.href = '/routeiq'}>
              <Navigation className="h-5 w-5 mr-3" /> RouteIQ Guide
            </Button>
          </nav>
        </div>
      )}

      <main className="container py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Video Training Library</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Master Zoho CRM and RouteIQ with our curated collection of video tutorials.
            From basics to advanced workflows, learn at your own pace.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search videos..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category 
                    ? "bg-primary text-primary-foreground shadow-sm" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Video Grid */}
        {filteredVideos.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map(video => (
              <Card key={video.id} className="overflow-hidden hover:shadow-md transition-shadow border-slate-200">
                <div className="aspect-video relative group cursor-pointer bg-slate-100">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="absolute inset-0"
                  ></iframe>
                </div>
                <CardHeader className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                      {video.category}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center">
                      <PlayCircle className="w-3 h-3 mr-1" /> {video.duration}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-bold text-slate-900 line-clamp-2 mb-2">
                    {video.title}
                  </CardTitle>
                  <CardDescription className="text-sm text-slate-600 line-clamp-2">
                    {video.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-300">
            <div className="bg-slate-50 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No videos found</h3>
            <p className="text-slate-500">Try adjusting your search or filters.</p>
            <Button 
              variant="link" 
              onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
              className="mt-2"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
