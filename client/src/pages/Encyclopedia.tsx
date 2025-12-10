import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  BookOpen,
  Search,
  Home as HomeIcon,
  Users,
  Building2,
  Target,
  FileText,
  Phone,
  Calendar,
  Package,
  TrendingUp,
  Megaphone,
  CheckSquare,
  Video,
  PhoneCall,
  Boxes,
  UserCheck,
  ChevronRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";

export default function Encyclopedia() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load encyclopedia content
    fetch("/encyclopedia/content.md")
      .then((res) => res.text())
      .then((text) => {
        setContent(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading encyclopedia:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("[data-section]");
      let current = "";

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 150) {
          current = section.getAttribute("data-section") || "";
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [content]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const sections = [
    { id: "introduction", title: "Introduction & Fundamentals", icon: BookOpen },
    { id: "home", title: "Home Dashboard", icon: HomeIcon },
    { id: "leads", title: "Leads", icon: Users },
    { id: "rfps", title: "RFPs", icon: FileText },
    { id: "accounts", title: "Accounts", icon: Building2 },
    { id: "contacts", title: "Account Contacts", icon: UserCheck },
    { id: "opportunities", title: "Opportunities", icon: Target },
    { id: "properties", title: "Properties", icon: Building2 },
    { id: "forecasts", title: "Forecasts", icon: TrendingUp },
    { id: "campaigns", title: "Campaigns", icon: Megaphone },
    { id: "tasks", title: "Tasks", icon: CheckSquare },
    { id: "meetings", title: "Meetings", icon: Video },
    { id: "calls", title: "Calls", icon: PhoneCall },
    { id: "service-products", title: "Service Products", icon: Package },
    { id: "vendors", title: "Vendors/Subs", icon: Boxes },
    { id: "workflows", title: "Common Workflows", icon: ChevronRight },
    { id: "tips", title: "Tips & Best Practices", icon: BookOpen },
  ];

  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter content based on search
  const displayContent = searchQuery
    ? content
        .split("\n")
        .filter((line) =>
          line.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .join("\n")
    : content;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => (window.location.href = "/")}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Guide
              </Button>
              <div className="flex items-center gap-3">
                <BookOpen className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    CRM Encyclopedia
                  </h1>
                  <p className="text-sm text-slate-600">
                    Complete Reference Guide
                  </p>
                </div>
              </div>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search encyclopedia..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20 max-h-[calc(100vh-120px)] overflow-y-auto">
              <h2 className="text-lg font-semibold text-white mb-4">
                Quick Navigation
              </h2>
              <nav className="space-y-1">
                {filteredSections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all ${
                        activeSection === section.id
                          ? "bg-primary text-white"
                          : "text-slate-300 hover:bg-white/10"
                      }`}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      <span className="text-sm">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardContent className="p-8">
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <span className="ml-3 text-slate-600">
                      Loading encyclopedia...
                    </span>
                  </div>
                ) : (
                  <div
                    className="prose prose-slate max-w-none 
                    prose-headings:scroll-mt-24
                    prose-h1:text-3xl prose-h1:font-bold prose-h1:text-slate-900 prose-h1:mb-4 prose-h1:mt-8 prose-h1:pb-3 prose-h1:border-b-2 prose-h1:border-primary
                    prose-h2:text-2xl prose-h2:font-semibold prose-h2:text-slate-800 prose-h2:mt-8 prose-h2:mb-3
                    prose-h3:text-xl prose-h3:font-semibold prose-h3:text-slate-700 prose-h3:mt-6 prose-h3:mb-2
                    prose-p:text-slate-700 prose-p:leading-relaxed prose-p:mb-4
                    prose-strong:text-slate-900 prose-strong:font-semibold
                    prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6
                    prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6
                    prose-li:text-slate-700 prose-li:my-2
                    prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                    prose-code:text-primary prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                    prose-pre:bg-slate-100 prose-pre:border prose-pre:border-slate-200
                    prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-slate-600
                    prose-table:border-collapse prose-table:w-full
                    prose-th:bg-slate-100 prose-th:p-3 prose-th:text-left prose-th:font-semibold
                    prose-td:p-3 prose-td:border-t prose-td:border-slate-200
                    "
                  >
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ node, ...props }) => {
                          const id = props.children
                            ?.toString()
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "");
                          return (
                            <h1
                              id={id}
                              data-section={id}
                              {...props}
                            />
                          );
                        },
                        h2: ({ node, ...props }) => {
                          const text = props.children?.toString() || "";
                          const parentId = activeSection;
                          const id = `${parentId}-${text
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/(^-|-$)/g, "")}`;
                          return <h2 id={id} {...props} />;
                        },
                      }}
                    >
                      {displayContent}
                    </ReactMarkdown>
                  </div>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg md:hidden z-40">
        <div className="flex justify-around items-center py-3 px-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => (window.location.href = "/")}
            className="flex flex-col items-center gap-1"
          >
            <HomeIcon className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => scrollToSection("introduction")}
            className="flex flex-col items-center gap-1"
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-xs">Start</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col items-center gap-1"
          >
            <Search className="h-5 w-5" />
            <span className="text-xs">Search</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
