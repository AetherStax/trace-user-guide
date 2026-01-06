import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BookOpen, 
  Users, 
  Building2, 
  Target, 
  Home as HomeIcon, 
  FileText, 
  Phone, 
  Calendar,
  Package,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  MapPin,
  HelpCircle,
  PlayCircle
} from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("intro");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const sections = [
    { id: "intro", title: "CRM Guide", icon: HomeIcon },
    { id: "overview", title: "Sales Journey", icon: Target },
    { id: "leads", title: "Leads", icon: Users },
    { id: "accounts", title: "Accounts & Contacts", icon: Building2 },
    { id: "opportunities", title: "Opportunities", icon: Target },
    { id: "properties", title: "Properties", icon: Building2 },
    { id: "rfps", title: "RFPs", icon: FileText },
    { id: "activities", title: "Activities", icon: Phone },
    { id: "services", title: "Service Products", icon: Package },
    { id: "scenario", title: "Real-World Scenario", icon: BookOpen },
    { id: "coming-soon-routeiq", title: "Coming Soon: RouteIQ", icon: MapPin },
    { id: "best-practices", title: "Best Practices", icon: ChevronRight },
  ];

  const journeySteps = [
    { 
      num: 1, 
      title: "Leads", 
      desc: "New prospects and potential clients start here",
      icon: Users,
      color: "from-blue-500 to-blue-600"
    },
    { 
      num: 2, 
      title: "Accounts & Contacts", 
      desc: "Companies and people you work with",
      icon: Building2,
      color: "from-teal-500 to-teal-600"
    },
    { 
      num: 3, 
      title: "Opportunities", 
      desc: "Track deals from qualification to close",
      icon: Target,
      color: "from-orange-500 to-orange-600"
    },
    { 
      num: 4, 
      title: "Properties", 
      desc: "Manage physical properties you service",
      icon: HomeIcon,
      color: "from-purple-500 to-purple-600"
    },
    { 
      num: 5, 
      title: "Activities", 
      desc: "Log calls and meetings with clients",
      icon: Phone,
      color: "from-pink-500 to-pink-600"
    },
    { 
      num: 6, 
      title: "Service Products", 
      desc: "Your catalog of restoration services",
      icon: Package,
      color: "from-indigo-500 to-indigo-600"
    },
    { 
      num: 7, 
      title: "RFPs", 
      desc: "Track requests for proposals",
      icon: FileText,
      color: "from-cyan-500 to-cyan-600"
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Auto-hide header on mobile when scrolling down
      if (window.innerWidth < 768) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down
          setHeaderVisible(false);
        } else if (currentScrollY < lastScrollY) {
          // Scrolling up
          setHeaderVisible(true);
        }
      } else {
        setHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);

      // Active section detection
      const scrollPosition = currentScrollY + 100;
      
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
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  // PDF export function removed



  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className={`sticky top-0 z-40 w-full border-b border-border/20 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 shadow-sm transition-transform duration-300 ${
        headerVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/trace-logo.svg" alt="Trace Restoration" className="h-8" />
          </div>
          <div className="hidden md:flex items-center gap-1">
            {sections.slice(0, 7).map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeSection === section.id
                    ? "text-primary bg-primary/10"
                    : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = "/encyclopedia"}
              className="hidden md:flex items-center gap-2 text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <BookOpen className="h-4 w-4" />
              Encyclopedia
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = "/google-integration"}
              className="hidden md:flex items-center gap-2 text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google Setup
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = "/routeiq"}
              className="hidden md:flex items-center gap-2 text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <MapPin className="h-4 w-4" />
              RouteIQ
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = "/video-library"}
              className="hidden md:flex items-center gap-2 text-slate-700 hover:text-slate-900 border-slate-300"
            >
              <PlayCircle className="h-4 w-4" />
              Videos
            </Button>
            <a
              href="https://gemini.google.com/gem/1lpEJWEdy1MGsTlew_m58YCiC4CopcCCe?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-block"
            >
              <Button
                variant="default"
                size="sm"
                className="bg-primary text-white hover:bg-primary/90 flex items-center gap-2"
              >
                <HelpCircle className="h-4 w-4" />
                Get Support
              </Button>
            </a>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-background/95 backdrop-blur md:hidden overflow-y-auto pb-20">
          <nav className="container py-6 space-y-2">
            <Button
              variant="outline"
              className="w-full text-slate-700 border-slate-300 hover:bg-slate-50 flex items-center justify-start gap-2"
              onClick={() => window.location.href = '/encyclopedia'}
            >
              <BookOpen className="h-4 w-4" />
              Encyclopedia
            </Button>
            <Button
              variant="outline"
              className="w-full text-slate-700 border-slate-300 hover:bg-slate-50 flex items-center justify-start gap-2"
              onClick={() => window.location.href = '/google-integration'}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google Setup
            </Button>
            <Button
              variant="outline"
              className="w-full text-slate-700 border-slate-300 hover:bg-slate-50 flex items-center justify-start gap-2"
              onClick={() => window.location.href = '/routeiq'}
            >
              <MapPin className="h-4 w-4" />
              RouteIQ
            </Button>
            <Button
              variant="outline"
              className="w-full text-slate-700 border-slate-300 hover:bg-slate-50 flex items-center justify-start gap-2"
              onClick={() => window.location.href = '/video-library'}
            >
              <PlayCircle className="h-4 w-4" />
              Video Library
            </Button>
            <a
              href="https://gemini.google.com/gem/1lpEJWEdy1MGsTlew_m58YCiC4CopcCCe?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full"
            >
              <Button
                variant="default"
                className="w-full bg-primary text-white hover:bg-primary/90 flex items-center justify-start gap-2"
              >
                <HelpCircle className="h-4 w-4" />
                Get Support
              </Button>
            </a>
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

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border/20 shadow-lg md:hidden">
        <div className="flex items-center justify-around px-2 py-3">
          <button
            onClick={() => scrollToSection('intro')}
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-colors ${
              activeSection === 'intro' ? 'text-primary' : 'text-slate-600'
            }`}
          >
            <HomeIcon className="h-5 w-5" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button
            onClick={() => scrollToSection('overview')}
            className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-colors ${
              activeSection === 'overview' ? 'text-primary' : 'text-slate-600'
            }`}
          >
            <Target className="h-5 w-5" />
            <span className="text-xs font-medium">Journey</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-colors text-slate-600"
          >
            <Menu className="h-5 w-5" />
            <span className="text-xs font-medium">Menu</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="intro" className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card/50" />
        <div className="container relative z-10 text-center py-20">
          <div className="relative inline-block mb-8">
            {/* Glow effect behind logo */}
            <div className="absolute inset-0 blur-[100px] opacity-80 bg-white rounded-full scale-[2.5]" />
            <div className="absolute inset-0 blur-[80px] opacity-60 bg-primary rounded-full scale-[2]" />
            <div className="absolute inset-0 blur-[60px] opacity-40 bg-white rounded-full scale-[1.5]" />
            <img 
              src="/trace-logo-white.svg" 
              alt="Trace Restoration" 
              className="w-80 relative z-10 drop-shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Your New
            <br />
            <span className="text-primary">Zoho CRM</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Your trusted sidekick for managing the complete sales journey—from lead to loyal customer.
          </p>
          <p className="text-sm text-muted-foreground mb-12">
            BDM User Guide
          </p>
          <Button 
            size="lg" 
            onClick={() => scrollToSection('overview')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full"
          >
            Explore the Journey
            <ChevronDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </section>

      {/* Sales Journey Overview */}
      <section id="overview" className="py-20 bg-card/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">The Sales Journey</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Your CRM is the map. Here's the path from prospect to loyal customer.
            </p>
            <div className="w-24 h-1 bg-primary mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {journeySteps.map((step) => {
              const Icon = step.icon;
              // Map step titles to actual section IDs
              const sectionIdMap: Record<string, string> = {
                'Leads': 'leads',
                'Accounts & Contacts': 'accounts',
                'Opportunities': 'opportunities',
                'Properties': 'properties',
                'Activities': 'activities',
                'Service Products': 'services',
                'RFPs': 'rfps'
              };
              const sectionId = sectionIdMap[step.title] || step.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
              
              return (
                <Card 
                  key={step.num}
                  className="relative overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group cursor-pointer"
                  onClick={() => scrollToSection(sectionId)}
                >
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">{step.num}</span>
                  </div>
                  <CardContent className="pt-6 pb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="max-w-4xl mx-auto mt-12 bg-card/50 border-primary/20">
            <CardContent className="pt-8 pb-8 text-center">
              <h3 className="text-2xl font-semibold mb-4">Ready to Start the Journey?</h3>
              <p className="text-muted-foreground mb-6">
                Each step builds on the last, creating a seamless flow from first contact to long-term relationship.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <div className="container flex gap-8 py-8">
        {/* Sidebar Navigation */}
        <aside
          className="hidden md:block sticky top-16 h-[calc(100vh-4rem)] w-64 overflow-y-auto border-r bg-background p-4"
        >
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                    activeSection === section.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {section.title}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main id="pdf-content" className="flex-1 max-w-4xl">

          {/* Leads Section */}
          <section id="leads" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">1. Leads: Where it All Begins</h2>
            <p className="mb-6 text-muted-foreground">
              Every new prospect, whether from a cold call, a referral, or a marketing campaign, starts as a <strong>Lead</strong>. 
              Your goal with a lead is to qualify them and see if there's a real opportunity to work together.
            </p>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">The Leads List View</h3>
              <p className="mb-4 text-muted-foreground">
                When you click on the "Leads" module, you'll see a list of all your leads. You can easily see the lead's name, company, email, phone number, and lead source.
              </p>
              <img 
                src="/screenshots/02_leads_list.webp" 
                alt="Leads List View" 
                className="w-full rounded-lg border shadow-sm mb-8"
              />
            </div>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">A Closer Look at a Lead</h3>
              <p className="mb-4 text-muted-foreground">
                Let's take a look at a sample lead, <strong>Karen Jaimes</strong> from <strong>Riviera Property Management</strong>.
              </p>
              <img 
                src="/screenshots/03_lead_detail.webp" 
                alt="Lead Detail Page" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-3">Custom Fields for Leads: Opportunity Potential</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  We've added a special section called <strong>"Opportunity Potential"</strong> to help us quickly identify the types of services a lead might be interested in. This is a key part of our qualification process.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Remediation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Mitigation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Reconstruction
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Emergency
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Environmental
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-accent">
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-2">What's Next?</h4>
                <p className="text-sm">
                  Once you've made contact with a lead and determined that they are a good fit for our services, it's time to <strong>convert</strong> them. 
                  This is a crucial step in the sales journey, and it's where the magic happens! Converting a lead will automatically create an Account, a Contact, and an Opportunity.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Accounts & Contacts Section */}
          <section id="accounts" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">2. Accounts & Contacts: Building Relationships</h2>
            <p className="mb-6 text-muted-foreground">
              Once a lead is converted, they become an <strong>Account</strong> (the company) and a <strong>Contact</strong> (the person). 
              This is where we manage our ongoing relationships with clients.
            </p>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">Accounts: The Companies We Work With</h3>
              <p className="mb-4 text-muted-foreground">
                An Account represents a company we do business with, like a property management firm, an HOA, or an insurance company.
              </p>
              <img 
                src="/screenshots/04_accounts_list.webp" 
                alt="Accounts List View" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card className="mb-8">
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-3">Custom Fields for Accounts: Client Status</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  We've added custom fields to our Accounts to track their current status with us:
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Current Emergency Client
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Current Environmental Client
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    Current Mitigation Client
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">Contacts: The People We Know</h3>
              <p className="mb-4 text-muted-foreground">
                A Contact is an individual person associated with an Account. We've renamed the "Contacts" module to <strong>"Account Contacts"</strong> to make it clear that every contact should be linked to an account.
              </p>
              <img 
                src="/screenshots/08_account_contacts_list.webp" 
                alt="Account Contacts List View" 
                className="w-full rounded-lg border shadow-sm"
              />
            </div>
          </section>

          {/* Opportunities Section */}
          <section id="opportunities" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">3. Opportunities: Tracking Your Deals</h2>
            <p className="mb-6 text-muted-foreground">
              An <strong>Opportunity</strong> represents a potential sale. This is where you track the progress of a deal from the initial conversation to the final handshake.
            </p>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">The Opportunities List View</h3>
              <img 
                src="/screenshots/05_opportunities_list.webp" 
                alt="Opportunities List View" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card>
              <CardContent className="pt-6">
                <h4 className="font-semibold mb-3">The Sales Pipeline: Stages of an Opportunity</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Each opportunity moves through a series of stages, which make up our sales pipeline. These stages help us understand where each deal is in the process and what we need to do to move it forward.
                </p>
                <ol className="space-y-3 text-sm">
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">1.</span>
                    <div>
                      <strong>Qualification:</strong> We're gathering information and determining if this is a real opportunity.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">2.</span>
                    <div>
                      <strong>Needs Analysis:</strong> We're digging deeper to understand the client's specific needs.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">3.</span>
                    <div>
                      <strong>Proposal/Price Quote:</strong> We've sent a proposal or price quote to the client.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">4.</span>
                    <div>
                      <strong>Negotiation/Review:</strong> We're in discussions with the client about the terms of the deal.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">5.</span>
                    <div>
                      <strong>Closed Won:</strong> We've won the deal!
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-primary">6.</span>
                    <div>
                      <strong>Closed Lost:</strong> We've lost the deal.
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </section>

          {/* Properties Section */}
          <section id="properties" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">4. Properties: Our Custom-Built Module</h2>
            <p className="mb-6 text-muted-foreground">
              We've created a brand new, custom module called <strong>Properties</strong> to help us manage the physical properties we service. 
              This is a key part of our business, and this module is designed to make it easy to track all the important details.
            </p>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">The Properties List View</h3>
              <img 
                src="/screenshots/06_properties_list.webp" 
                alt="Properties List View" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-3">
                  In this module, you can track everything you need to know about a property, including:
                </p>
                <ul className="grid grid-cols-2 gap-2 text-sm">
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Property Name
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Property Owner
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Managing Account
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Number of Units
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Maintenance History
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-primary" />
                    Geographic Location
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* RFPs Section */}
          <section id="rfps" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">5. RFPs: Tracking Requests for Proposals</h2>
            <p className="mb-6 text-muted-foreground">
              We've repurposed the standard "Cases" module and renamed it to <strong>RFPs</strong> to track all our Requests for Proposals. 
              This is a great way to manage the RFP process from start to finish.
            </p>

            <div className="screenshot-section">
              <img 
                src="/screenshots/07_rfps_empty.webp" 
                alt="RFPs Module" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm">
                  When you receive an RFP, you can create a new RFP record in the CRM. This will allow you to track the status of the RFP, 
                  assign tasks to team members, and store all related documents in one place.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Activities Section */}
          <section id="activities" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">6. Activities: Logging Your Calls & Meetings</h2>
            <p className="mb-6 text-muted-foreground">
              Logging your activities is one of the most important things you can do in the CRM. It creates a record of all your interactions with clients and prospects, 
              which is essential for staying organized and providing great service.
            </p>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">Calls: Tracking Your Phone Conversations</h3>
              <p className="mb-4 text-muted-foreground">
                Whenever you have a phone call with a lead, contact, or account, you should log it in the Calls module.
              </p>
              <img 
                src="/screenshots/11_calls_list.webp" 
                alt="Calls List View" 
                className="w-full rounded-lg border shadow-sm mb-8"
              />
            </div>

            <div className="screenshot-section">
              <h3 className="text-2xl font-semibold mb-4">Meetings: Tracking Your Appointments</h3>
              <p className="mb-4 text-muted-foreground">
                When you schedule a meeting with a client or prospect, you should create it in the Meetings module.
              </p>
              <img 
                src="/screenshots/12_meetings_list.webp" 
                alt="Meetings List View" 
                className="w-full rounded-lg border shadow-sm"
              />
            </div>
          </section>

          {/* Service Products Section */}
          <section id="services" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">7. Service Products: Our Restoration Service Catalog</h2>
            <p className="mb-6 text-muted-foreground">
              We've created a comprehensive catalog of all our restoration services in the <strong>Service Products</strong> module. 
              This makes it easy to add specific services to an opportunity, so we can track exactly what the client is interested in.
            </p>

            <div className="screenshot-section">
              <img 
                src="/screenshots/10_service_products_list.webp" 
                alt="Service Products List View" 
                className="w-full rounded-lg border shadow-sm mb-6"
              />
            </div>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm">
                  We have a wide range of services, from emergency services like water testing and storm damage cleanup, 
                  to reconstruction services like build back and commercial reconstruction. By using this service catalog, 
                  we can ensure that our proposals are accurate and that we're tracking our sales with a high level of detail.
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Real-World Scenario */}
          <section id="scenario" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">A Real-World Scenario: From Lead to Happy Customer</h2>
            <p className="mb-6 text-muted-foreground">
              Let's walk through a complete sales cycle from start to finish, using a fictional example to bring everything together.
            </p>

            <Card className="mb-6 bg-primary/5 border-primary/20">
              <CardContent className="pt-6">
                <h3 className="text-xl font-semibold mb-3">Meet Sarah Chen: Our New Lead</h3>
                <p className="text-sm">
                  You receive a phone call from <strong>Sarah Chen</strong>, the Property Manager at <strong>Oceanview HOA</strong>. 
                  She mentions that they recently had water damage in one of their buildings and they need help with mitigation and reconstruction.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {[
                {
                  step: "1",
                  title: "Create a Lead",
                  desc: "You create a new lead in the CRM for Sarah Chen. You fill in her contact information, the company name (Oceanview HOA), and select \"Cold Call\" as the lead source. You also check the boxes for \"Mitigation\" and \"Emergency\" in the \"Opportunity Potential\" section."
                },
                {
                  step: "2",
                  title: "Log the Call",
                  desc: "Right after the call, you log it in the Calls module. You note that it was an inbound call, and you add a brief description of what was discussed."
                },
                {
                  step: "3",
                  title: "Schedule a Meeting",
                  desc: "Sarah is interested in learning more, so you schedule a meeting with her for next week. You create the meeting in the Meetings module, invite Sarah, and add the location (Oceanview HOA office)."
                },
                {
                  step: "4",
                  title: "Convert the Lead",
                  desc: "After the meeting, you determine that Oceanview HOA is a great fit for our services. You convert the lead, which automatically creates an Account for Oceanview HOA, a Contact for Sarah Chen, and an Opportunity for the water damage mitigation and reconstruction project."
                },
                {
                  step: "5",
                  title: "Create a Property Record",
                  desc: "Since this is a property-based project, you create a new Property record for the Oceanview HOA building. You link it to the Oceanview HOA account and add all the relevant details about the property."
                },
                {
                  step: "6",
                  title: "Add Service Products to the Opportunity",
                  desc: "You open the opportunity and add the specific services that Oceanview HOA needs: \"Water Testing,\" \"Power Washing,\" \"Duct Cleaning,\" and \"Reconstruction.\""
                },
                {
                  step: "7",
                  title: "Move the Opportunity Through the Pipeline",
                  desc: "Over the next few weeks, you work with Sarah to develop a proposal. You move the opportunity through the stages: Qualification → Needs Analysis → Proposal/Price Quote → Negotiation/Review → Closed Won!"
                },
                {
                  step: "8",
                  title: "Deliver Great Service",
                  desc: "Now that you've won the deal, your operations team takes over to deliver the services. Throughout the project, you continue to log your calls and meetings with Sarah."
                },
                {
                  step: "9",
                  title: "Build a Long-Term Relationship",
                  desc: "After the project is complete, Sarah is thrilled with the work. You update the Oceanview HOA account to mark them as a \"Current Mitigation Client\" and a \"Current Emergency Client.\" You stay in touch with Sarah, and she becomes a valuable long-term client who refers you to other HOAs in the area."
                }
              ].map((item) => (
                <Card key={item.step}>
                  <CardContent className="flex gap-4 pt-6">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Coming Soon: RouteIQ */}
          <section id="coming-soon-routeiq" className="mb-16">
            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-white">
              <div className="text-center mb-8">
                <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  COMING SOON
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Boost Your Sales with Location Intelligence</h2>
                <p className="text-xl text-white/90 max-w-3xl mx-auto">
                  We're implementing Zoho RouteIQ to revolutionize how our BDM team plans their day and travels to prospects and clients.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* Map Visualization */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-2xl font-bold mb-3">Map Visualization</h3>
                  <p className="text-white/90 mb-4">
                    Visualize your prospects on an interactive map to filter and prioritize them based on deal value, lead source, and more.
                  </p>
                  <img 
                    src="/routeiq_map_visualization.webp" 
                    alt="RouteIQ Map Visualization" 
                    className="rounded-lg shadow-lg w-full"
                  />
                </div>

                {/* Route Planning */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-2xl font-bold mb-3">Route Planning and Distribution</h3>
                  <p className="text-white/90 mb-4">
                    RouteIQ optimally distributes all your field visits, jobs, and deliveries among your team members to eliminate inefficient manual assignments.
                  </p>
                  <img 
                    src="/routeiq_route_planning.webp" 
                    alt="RouteIQ Route Planning" 
                    className="rounded-lg shadow-lg w-full"
                  />
                </div>

                {/* Progress Tracking */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-2xl font-bold mb-3">Route Progress Tracking</h3>
                  <p className="text-white/90 mb-4">
                    Visualize the progress made on your field team's routes and visits based on their check-ins and check-outs. RouteIQ calculates the mileage and time spent info as well.
                  </p>
                  <img 
                    src="/routeiq_progress_tracking.webp" 
                    alt="RouteIQ Progress Tracking" 
                    className="rounded-lg shadow-lg w-full"
                  />
                </div>

                {/* Reports and Dashboards */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <h3 className="text-2xl font-bold mb-3">Route Reports and Dashboards</h3>
                  <p className="text-white/90 mb-4">
                    Get a clear view of your field team's performance with metrics like route status, completed visits, travel distance, duration, deviations, and more.
                  </p>
                  <img 
                    src="/routeiq_dashboard.webp" 
                    alt="RouteIQ Dashboard" 
                    className="rounded-lg shadow-lg w-full"
                  />
                </div>
              </div>

              {/* Mobile App */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <h3 className="text-2xl font-bold mb-3">RouteIQ on the Go</h3>
                <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                  Increase field productivity with RouteIQ's robust mobile apps with features like navigation, near me, check-in/out, and proof of delivery.
                </p>
                <div className="flex justify-center">
                  <img 
                    src="/routeiq_mobile.webp" 
                    alt="RouteIQ Mobile App" 
                    className="rounded-lg shadow-lg max-w-xs"
                  />
                </div>
              </div>

              {/* Benefits for BDMs */}
              <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-2xl font-bold mb-4 text-center">What This Means for You</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-4xl mb-2">⏱️</div>
                    <h4 className="font-bold mb-2">Save Time</h4>
                    <p className="text-white/90 text-sm">Optimize your daily routes and spend less time driving, more time selling</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl mb-2">📍</div>
                    <h4 className="font-bold mb-2">Smart Planning</h4>
                    <p className="text-white/90 text-sm">See all prospects on a map and plan efficient multi-stop visits</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl mb-2">📊</div>
                    <h4 className="font-bold mb-2">Track Performance</h4>
                    <p className="text-white/90 text-sm">Automatic mileage tracking and visit reports for better accountability</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Best Practices */}
          <section id="best-practices" className="mb-16">
            <h2 className="text-3xl font-bold mb-6">Best Practices for Success</h2>
            <p className="mb-6 text-muted-foreground">
              Here are some tips to help you get the most out of the CRM:
            </p>

            <div className="space-y-4">
              {[
                {
                  title: "Log Every Interaction",
                  desc: "Make it a habit to log every call and meeting in the CRM. This creates a complete history of your interactions with each client, which is invaluable for providing great service and staying organized."
                },
                {
                  title: "Keep Your Opportunities Up-to-Date",
                  desc: "Make sure to update the stage of your opportunities regularly. This helps the entire team understand where each deal is in the pipeline and what needs to be done to move it forward."
                },
                {
                  title: "Use the Custom Fields",
                  desc: "We've added custom fields to help you capture the information that's most important to our business. Make sure to fill them out! They're there to make your life easier."
                },
                {
                  title: "Link Everything Together",
                  desc: "Always link your activities (calls and meetings) to the relevant lead, account, contact, or opportunity. This creates a complete picture of your relationship with each client."
                },
                {
                  title: "Stay Organized",
                  desc: "Use the filters and search features to stay organized. You can create custom views to see only the leads or opportunities that are most relevant to you."
                },
                {
                  title: "Ask for Help",
                  desc: "If you have any questions about how to use the CRM, don't hesitate to ask! We're all in this together, and we want to make sure everyone is set up for success."
                }
              ].map((practice, index) => (
                <Card key={index}>
                  <CardContent className="flex gap-4 pt-6">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{practice.title}</h4>
                      <p className="text-sm text-muted-foreground">{practice.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Conclusion */}
          <section className="mb-16">
            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">You're Ready to Go!</h2>
                <p className="mb-4">
                  Congratulations! You now have a solid understanding of how to use the Trace Restoration CRM to manage your sales process from start to finish. 
                  This system is designed to be your partner in success, helping you stay organized, build strong relationships, and close more deals.
                </p>
                <p className="mb-4">
                  Remember, the CRM is only as good as the information you put into it. By logging your activities, keeping your records up-to-date, 
                  and using the custom features we've built, you'll be able to provide exceptional service to your clients and drive growth for Trace Restoration.
                </p>
                <p className="font-semibold">
                  Now, let's get out there and make some magic happen!
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Questions */}
          <section className="mb-16">
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  <strong>Questions?</strong> Reach out to your CRM administrator or the management team. We're here to help!
                </p>
              </CardContent>
            </Card>
          </section>
        </main>
      </div>
    </div>
  );
}
