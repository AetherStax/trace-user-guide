# Zoho RouteIQ User Guide

**Boost your sales with location intelligence and optimized route planning.**

RouteIQ is a powerful add-on for Zoho CRM that helps Business Development Managers visualize prospects on a map, plan efficient routes, and track field activities. This guide covers the essential features you need to know.

---

## Key Features

<div className="grid grid-cols-1 md:grid-cols-2 gap-6 not-prose my-8">
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 m-0">Map Visualization</h3>
    </div>
    <p className="text-slate-600 text-sm">Visualize your prospects on an interactive map to filter and prioritize them based on deal value, lead source, and more.</p>
  </div>
  
  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-green-100 text-green-600 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-navigation"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 m-0">Route Planning</h3>
    </div>
    <p className="text-slate-600 text-sm">Optimally distribute field visits to eliminate inefficient manual assignments and minimize travel time.</p>
  </div>

  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 m-0">Mobile App</h3>
    </div>
    <p className="text-slate-600 text-sm">Access navigation, "Near Me" search, check-in/out, and proof of delivery directly from your mobile device.</p>
  </div>

  <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-200">
    <div className="flex items-center gap-3 mb-3">
      <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bar-chart-3"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
      </div>
      <h3 className="text-lg font-semibold text-slate-900 m-0">Reports & Analytics</h3>
    </div>
    <p className="text-slate-600 text-sm">Track performance with metrics like route status, completed visits, travel distance, and duration.</p>
  </div>
</div>

---

## Map Visualization

RouteIQ allows you to see your CRM data on a map, making it easier to plan your territory and identify opportunities.

### Key Capabilities:
*   **Filter by Criteria:** Show only leads with high deal value or specific status.
*   **Color Coding:** Differentiate prospects based on lead source or priority.
*   **Heat Maps:** Identify areas with high concentrations of potential clients.

![Map Visualization](/routeiq/images/routeiq/web/map-reports_0.png)

---

## Route Planning

The Route Planning feature helps you organize customer visits efficiently. You can plan routes in advance or modify them on the go.

### Creating a New Route

1.  Go to the **RouteIQ** tab in Zoho CRM.
2.  Select the **Routes** module from the dropdown.
3.  Click the **Create New Route** icon (near the filter button).

![Create New Route](/routeiq/images/routeiq/web/creating-routes_1.png)

### Setting Up Route Details

1.  **Route Name:** Give your route a descriptive name (e.g., "Monday - Downtown Visits").
2.  **Start Time:** Set the date and time for the journey to begin.
3.  **Route Type:**
    *   **Scheduled Timing:** For fixed meeting times. Stops are sorted by appointment time.
    *   **Flexible Timing:** For general visits. RouteIQ optimizes the order to minimize travel distance.

![Route Details](/routeiq/images/routeiq/web/creating-routes_2.png)

### Adding Stops

1.  Click **Add Stops** in the route wizard.
2.  Select the module (Leads, Contacts, Accounts).
3.  Search for and select the records you want to visit.
4.  Click **Add** to include them in your route.
5.  Click **Create** to finalize the route.

![Add Stops](/routeiq/images/routeiq/web/creating-routes_6.png)

> **Pro Tip:** RouteIQ Professional edition supports up to 50 stops per route, while the Standard edition supports up to 25.

---

## Mobile App

The RouteIQ mobile app is essential for field work. It syncs with your CRM and provides turn-by-turn navigation.

### Key Mobile Features:
*   **Navigation:** One-click integration with Google Maps or Waze.
*   **Check-in/Check-out:** Log your arrival and departure times automatically.
*   **Near Me:** Find other prospects nearby if a meeting ends early.
*   **Meeting Notes:** Add notes immediately after a visit.

<div className="flex gap-4 my-6 not-prose">
  <a href="https://play.google.com/store/apps/details?id=com.zoho.routeiq" target="_blank" className="hover:opacity-80 transition-opacity">
    <img src="/routeiq/images/1cc3c1c658e385097e6fa0021c9a3cc8.png" alt="Get it on Google Play" className="h-12" />
  </a>
  <a href="https://apps.apple.com/us/app/zoho-routeiq/id1463931653" target="_blank" className="hover:opacity-80 transition-opacity">
    <img src="/routeiq/images/ea76a3c99796eee1c729aaac90b35687.png" alt="Download on the App Store" className="h-12" />
  </a>
</div>

---

## Reports & Dashboards

Track your performance and optimize your schedule with built-in reports.

### Available Reports:
1.  **Planned vs. Completed Visits:** See how many scheduled visits were actually made.
2.  **Travel Distance:** Compare planned mileage vs. actual mileage.
3.  **Route Deviation:** Identify when and why routes were changed.
4.  **Visit Duration:** Analyze how much time is spent at each stop.

![RouteIQ Reports](/routeiq/images/routeiq/web/default-reports-dashboards_0.png)

### My Dashboard
Your personal dashboard shows:
*   Today's planned vs. completed visits
*   Weekly performance trends
*   Mileage tracking
*   Route status distribution

---

## Quick Reference

<quickaccess title="Official Documentation" link="https://help.zoho.com/portal/en/kb/routeiq" linkText="Visit Zoho Help" icon={<BookOpen className="h-5 w-5" />} />

<quickaccess title="Mobile App Guide" link="https://help.zoho.com/portal/en/kb/routeiq/user-guide/mobile-app" linkText="View Mobile Guide" icon={<Smartphone className="h-5 w-5" />} />

<quickaccess title="Route Planning FAQ" link="https://help.zoho.com/portal/en/kb/routeiq/faqs" linkText="Read FAQs" icon={<HelpCircle className="h-5 w-5" />} />
