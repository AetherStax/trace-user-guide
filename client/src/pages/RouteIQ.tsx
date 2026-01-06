import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { QuickAccessBox } from "@/components/QuickAccessBox";
import { TerritoryBlitzSimulator } from "@/components/TerritoryBlitzSimulator";
import { RouteIQFAQ } from "@/components/RouteIQFAQ";
import { RouteIQQuiz } from "@/components/RouteIQQuiz";
import { 
  ArrowLeft, 
  BookOpen, 
  MapPin, 
  Navigation,
  LayoutDashboard,
  Smartphone,
  HelpCircle,
  Menu,
  X,
  Home as HomeIcon,
  Settings,
  Award
} from "lucide-react";

export default function RouteIQ() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [content, setContent] = useState("");

  // Fetch markdown content
  useEffect(() => {
    fetch("/routeiq/content.md")
      .then((res) => res.text())
      .then((text) => setContent(text))
      .catch((err) => console.error("Error loading content:", err));
  }, []);

  const sections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "key-features", title: "Key Features", icon: Settings },
    { id: "map-visualization", title: "Map Visualization", icon: MapPin },
    { id: "route-planning", title: "Route Planning", icon: Navigation },
    { id: "best-practices-scenarios", title: "Best Practices", icon: HelpCircle },
    { id: "mobile-app", title: "Mobile App", icon: Smartphone },
    { id: "frequently-asked-questions", title: "FAQ", icon: HelpCircle },
    { id: "reports-dashboards", title: "Reports & Dashboards", icon: LayoutDashboard },
    { id: "quiz", title: "Certification Quiz", icon: Award },
    { id: "quick-reference", title: "Quick Reference", icon: HelpCircle },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Auto-hide header on mobile when scrolling down
      if (window.innerWidth < 768) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setHeaderVisible(false);
        } else if (currentScrollY < lastScrollY) {
          setHeaderVisible(true);
        }
      } else {
        setHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Active section detection
      const scrollPosition = currentScrollY + 150;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  // Custom renderers for markdown
  const components = {
    h1: ({ children, ...props }: any) => {
      const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return (
        <h1 id={id} className="text-4xl font-bold text-slate-900 mb-6 mt-8 scroll-mt-24 border-b-2 border-slate-200 pb-4" {...props}>
          {children}
        </h1>
      );
    },
    h2: ({ children, ...props }: any) => {
      const id = children?.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return (
        <h2 id={id} className="text-3xl font-bold text-slate-900 mb-4 mt-10 scroll-mt-24 border-b border-slate-200 pb-2" {...props}>
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }: any) => (
      <h3 className="text-2xl font-semibold text-slate-800 mb-3 mt-8" {...props}>
        {children}
      </h3>
    ),
    h4: ({ children, ...props }: any) => (
      <h4 className="text-xl font-semibold text-slate-800 mb-2 mt-6" {...props}>
        {children}
      </h4>
    ),
    p: ({ children, ...props }: any) => (
      <p className="text-slate-800 leading-relaxed mb-4 text-base" {...props}>
        {children}
      </p>
    ),
    ul: ({ children, ...props }: any) => (
      <ul className="list-disc list-inside space-y-2 mb-4 text-slate-800" {...props}>
        {children}
      </ul>
    ),
    ol: ({ children, ...props }: any) => (
      <ol className="list-decimal list-outside space-y-2 mb-4 ml-6 text-slate-800" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }: any) => (
      <li className="text-slate-800 leading-relaxed" {...props}>
        {children}
      </li>
    ),
    strong: ({ children, ...props }: any) => (
      <strong className="font-semibold text-slate-900" {...props}>
        {children}
      </strong>
    ),
    a: ({ children, href, ...props }: any) => (
      <a
        href={href}
        className="text-primary hover:text-primary/80 underline"
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    ),
    img: ({ src, alt, ...props }: any) => (
      <img
        src={src}
        alt={alt}
        className="rounded-lg shadow-md border border-slate-200 my-6 max-w-full h-auto"
        {...props}
      />
    ),
    table: ({ children, ...props }: any) => (
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full divide-y divide-slate-200 border border-slate-200" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }: any) => (
      <thead className="bg-slate-50" {...props}>
        {children}
      </thead>
    ),
    tbody: ({ children, ...props }: any) => (
      <tbody className="bg-white divide-y divide-slate-200" {...props}>
        {children}
      </tbody>
    ),
    th: ({ children, ...props }: any) => (
      <th className="px-4 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: any) => (
      <td className="px-4 py-3 text-sm text-slate-800" {...props}>
        {children}
      </td>
    ),
    hr: ({ ...props }: any) => (
      <hr className="my-8 border-slate-200" {...props} />
    ),
    blockquote: ({ children, ...props }: any) => (
      <blockquote className="border-l-4 border-primary pl-4 italic text-slate-600 my-4" {...props}>
        {children}
      </blockquote>
    ),
    code: ({ children, ...props }: any) => (
      <code className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
        {children}
      </code>
    ),
    // Custom renderer for the mobile app buttons placeholder
    div: ({ id, ...props }: any) => {
      if (id === "territory-blitz-simulator") {
        return (
          <div className="my-8 not-prose">
            <TerritoryBlitzSimulator />
          </div>
        );
      }
      if (id === "routeiq-faq") {
        return (
          <div className="my-8 not-prose">
            <RouteIQFAQ />
          </div>
        );
      }
      if (id === "routeiq-quiz") {
        return null; // Rendered manually below
      }
      if (id === "mobile-app-buttons") {
        return (
          <div className="flex gap-4 my-6 not-prose">
            <a href="https://play.google.com/store/apps/details?id=com.zoho.routeiq" target="_blank" className="hover:opacity-80 transition-opacity">
              <img src="/routeiq/images/google-play-badge.svg" alt="Get it on Google Play" className="h-12" />
            </a>
            <a href="https://apps.apple.com/us/app/zoho-routeiq/id1463931653" target="_blank" className="hover:opacity-80 transition-opacity">
              <img src="/routeiq/images/app-store-badge.svg" alt="Download on the App Store" className="h-12" />
            </a>
          </div>
        );
      }
      return <div id={id} {...props} />;
    },
    // Custom component for QuickAccessBox - this won't work in standard markdown
    // We'll handle this by rendering the Quick Reference section manually below the markdown
    quickaccess: ({ children, ...props }: any) => {
      return null; // Don't render anything from markdown
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className={`sticky top-0 z-40 w-full border-b border-border/20 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm transition-transform duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/trace-logo.svg" alt="Trace Restoration" className="h-8" />
            <span className="text-sm font-medium text-slate-600 hidden sm:inline">RouteIQ Guide</span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/'}
              className="text-slate-700 hover:text-slate-900"
            >
              <HomeIcon className="h-4 w-4 mr-2" />
              Home
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/encyclopedia'}
              className="text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Encyclopedia
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/google-integration'}
              className="text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google Setup
            </Button>
            <a
              href="https://gemini.google.com/gem/1lpEJWEdy1MGsTlew_m58YCiC4CopcCCe?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="default"
                size="sm"
                className="bg-primary text-white hover:bg-primary/90"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Get Support
              </Button>
            </a>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-background/95 backdrop-blur md:hidden overflow-y-auto">
          <nav className="container py-6 space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => window.location.href = '/'}
            >
              <HomeIcon className="h-4 w-4 mr-2" />
              Home
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => window.location.href = '/encyclopedia'}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Encyclopedia
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => window.location.href = '/google-integration'}
            >
              <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google Setup
            </Button>
            <a
              href="https://gemini.google.com/gem/1lpEJWEdy1MGsTlew_m58YCiC4CopcCCe?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button variant="default" className="w-full justify-start">
                <HelpCircle className="h-4 w-4 mr-2" />
                Get Support
              </Button>
            </a>
            <div className="border-t border-slate-200 my-4"></div>
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {section.title}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      <div className="container py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Navigation */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-24 space-y-1">
            <div className="mb-4 px-4 py-2 bg-blue-50 rounded-lg border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-1">RouteIQ Guide</h3>
              <p className="text-xs text-blue-700">
                Optimize your field visits with intelligent route planning and visualization.
              </p>
            </div>
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? "bg-white text-primary shadow-sm border border-slate-200"
                      : "text-slate-600 hover:bg-white/50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {section.title}
                </button>
              );
            })}
            
            <div className="pt-4 mt-4 border-t border-slate-200">
              <button
                onClick={() => window.location.href = '/video-library'}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white/50 hover:text-slate-900 transition-colors"
              >
                <div className="h-4 w-4 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="10 8 16 12 10 16 10 8" />
                  </svg>
                </div>
                Video Library
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <Card className="border-none shadow-sm bg-white">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-slate max-w-none">
                <ReactMarkdown 
                  remarkPlugins={[remarkGfm]} 
                  rehypePlugins={[rehypeRaw]}
                  components={components}
                >
                  {content}
                </ReactMarkdown>
                
                {/* Certification Quiz Section - Manually added to control order */}
                <div id="quiz" className="mt-12 pt-8 border-t border-slate-200 scroll-mt-24">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Certification Quiz</h2>
                  <div className="my-8 not-prose">
                    <RouteIQQuiz />
                  </div>
                </div>

                {/* Quick Reference Section - Manually added since custom components don't work well in markdown */}
                <div id="quick-reference" className="mt-12 pt-8 border-t border-slate-200 scroll-mt-24">
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Quick Reference</h2>
                  
                  <QuickAccessBox 
                    title="Official Documentation" 
                    links={[
                      {
                        text: "Visit Zoho Help",
                        url: "https://help.zoho.com/portal/en/kb/routeiq",
                        icon: "📚"
                      }
                    ]}
                  />
                  
                  <QuickAccessBox 
                    title="Mobile App Guide" 
                    links={[
                      {
                        text: "View Mobile Guide",
                        url: "https://help.zoho.com/portal/en/kb/routeiq/user-guide/mobile-app",
                        icon: "📱"
                      }
                    ]}
                  />
                  
                  <QuickAccessBox 
                    title="Route Planning FAQ" 
                    links={[
                      {
                        text: "Read FAQs",
                        url: "https://help.zoho.com/portal/en/kb/routeiq/faqs",
                        icon: "❓"
                      }
                    ]}
                  />

                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-slate-800 mb-4">Video Tutorials</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="aspect-video rounded-lg overflow-hidden shadow-sm border border-slate-200">
                        <iframe 
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/cubxmK6O3VY" 
                          title="Everything You Need To Know About RouteIQ" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                          allowFullScreen
                        ></iframe>
                      </div>
                      <div className="aspect-video rounded-lg overflow-hidden shadow-sm border border-slate-200">
                        <iframe 
                          width="100%" 
                          height="100%" 
                          src="https://www.youtube.com/embed/ACjjXpHZnxc" 
                          title="Live Tracking in RouteIQ" 
                          frameBorder="0" 
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
