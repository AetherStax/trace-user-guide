import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";
import { QuickAccessBox } from "@/components/QuickAccessBox";
import { 
  ArrowLeft, 
  BookOpen, 
  Users, 
  Calendar,
  Mail,
  Chrome,
  HelpCircle,
  Menu,
  X,
  Home as HomeIcon
} from "lucide-react";



export default function GoogleIntegration() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [content, setContent] = useState("");

  // Fetch markdown content
  useEffect(() => {
    fetch("/google-integration-content.md")
      .then((res) => res.text())
      .then((text) => setContent(text))
      .catch((err) => console.error("Error loading content:", err));
  }, []);

  const sections = [
    { id: "overview", title: "Overview", icon: BookOpen },
    { id: "google-contacts-sync", title: "Contacts Sync", icon: Users },
    { id: "google-calendar-sync", title: "Calendar Sync", icon: Calendar },
    { id: "gmail-chrome-extension", title: "Gmail Extension", icon: Chrome },
    { id: "troubleshooting--best-practices", title: "Troubleshooting", icon: HelpCircle },
    { id: "quick-reference", title: "Quick Reference", icon: BookOpen },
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
      <ol className="list-decimal list-inside space-y-2 mb-4 text-slate-800" {...props}>
        {children}
      </ol>
    ),
    li: ({ children, ...props }: any) => (
      <li className="text-slate-800 ml-4" {...props}>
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
            <span className="text-sm font-medium text-slate-600 hidden sm:inline">Google Integration</span>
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

      {/* Main Content */}
      <div className="container py-8 max-w-7xl mx-auto">
        <div className="flex gap-8">
          {/* Sidebar Navigation - Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-1">
              <h3 className="font-semibold text-sm text-slate-900 mb-3 px-3">On This Page</h3>
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      activeSection === section.id
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {section.title}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 max-w-5xl">
            <Card className="border-slate-200 shadow-sm bg-white">
              <CardContent className="p-8 md:p-12">
                <div className="prose prose-slate max-w-none">
                  {content ? (
                    <>
                      <ReactMarkdown components={components}>
                        {content.split('## Google Contacts Sync')[0]}
                      </ReactMarkdown>
                      
                      <h2 id="google-contacts-sync" className="text-3xl font-bold text-slate-900 mb-4 mt-10 scroll-mt-24 border-b border-slate-200 pb-2">
                        Google Contacts Sync
                      </h2>
                      
                      <QuickAccessBox
                        title="Quick Access Link"
                        links={[
                          {
                            text: "📖 View Official Zoho Help Documentation for Google Contacts Sync",
                            url: "https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-contacts-crm-integration"
                          }
                        ]}
                      />
                      
                      <p className="text-slate-800 leading-relaxed mb-4 text-base">
                        The Google Contacts synchronization feature allows you to keep contact information consistent between Zoho CRM and Google Contacts. You can configure automatic daily syncs with flexible options for one-way or two-way synchronization.
                      </p>
                      
                      <img src="/google_integration_screenshots/contacts_sync.webp" alt="Google Contacts Sync Interface" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <ReactMarkdown components={components}>
                        {content.split('## Google Contacts Sync')[1]?.split('## Google Calendar Sync')[0] || ''}
                      </ReactMarkdown>
                      
                      <img src="/google_integration_screenshots/contacts_help.webp" alt="Zoho CRM Contacts Help Page" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <h2 id="google-calendar-sync" className="text-3xl font-bold text-slate-900 mb-4 mt-10 scroll-mt-24 border-b border-slate-200 pb-2">
                        Google Calendar Sync
                      </h2>
                      
                      <QuickAccessBox
                        title="Quick Access Link"
                        links={[
                          {
                            text: "📖 View Official Zoho Help Documentation for Google Calendar Sync",
                            url: "https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-calendar-crm-integration"
                          }
                        ]}
                      />
                      
                      <p className="text-slate-800 leading-relaxed mb-4 text-base">
                        Google Calendar synchronization keeps your CRM meetings and events in sync with your Google Calendar. You can view and manage all your appointments from either platform, and changes are automatically reflected in both locations.
                      </p>
                      
                      <img src="/google_integration_screenshots/calendar_sync.webp" alt="Google Calendar Sync Interface" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <ReactMarkdown components={components}>
                        {content.split('## Google Calendar Sync')[1]?.split('## Gmail Chrome Extension')[0] || ''}
                      </ReactMarkdown>
                      
                      <img src="/google_integration_screenshots/calendar_help.webp" alt="Zoho CRM Calendar Help Page" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <h2 id="gmail-chrome-extension" className="text-3xl font-bold text-slate-900 mb-4 mt-10 scroll-mt-24 border-b border-slate-200 pb-2">
                        Gmail Chrome Extension
                      </h2>
                      
                      <QuickAccessBox
                        title="Quick Access Links"
                        links={[
                          {
                            text: "🔌 Install Zoho CRM for Gmail Chrome Extension",
                            url: "https://chromewebstore.google.com/detail/zoho-crm-for-gmail/ojhlgnehlajjgpneocngnphjellkjgch?hl=en"
                          },
                          {
                            text: "📖 View Official Zoho Help Documentation for Gmail Add-on",
                            url: "https://help.zoho.com/portal/en/kb/crm/integrations/google/google-workspace/articles/configure-zoho-crm-for-gmail-add-on"
                          }
                        ]}
                      />
                      
                      <p className="text-slate-800 leading-relaxed mb-4 text-base">
                        The Zoho CRM for Gmail Chrome Extension brings CRM functionality directly into your Gmail inbox. You can add leads and contacts, view CRM records, log activities, and associate emails with CRM records—all without leaving Gmail.
                      </p>
                      
                      <img src="/google_integration_screenshots/chrome_extension.webp" alt="Chrome Extension Store Page" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <ReactMarkdown components={components}>
                        {content.split('## Gmail Chrome Extension')[1]?.split('## Troubleshooting')[0] || ''}
                      </ReactMarkdown>
                      
                      <img src="/google_integration_screenshots/gmail_addon_help.webp" alt="Gmail Add-on Configuration Help" className="w-full rounded-lg border border-slate-200 shadow-sm my-6" />
                      
                      <ReactMarkdown components={components}>
                        {content.split('## Gmail Chrome Extension')[1]?.split('## Troubleshooting')[1] ? '## Troubleshooting' + content.split('## Troubleshooting')[1] : ''}
                      </ReactMarkdown>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                      <p className="text-slate-600 mt-4">Loading content...</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  );
}
