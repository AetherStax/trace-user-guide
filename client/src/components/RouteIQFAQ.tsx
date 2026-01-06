import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { HelpCircle } from "lucide-react";

const FAQS = [
  {
    question: "Does RouteIQ work offline?",
    answer: "Yes, but with limitations. You can view your current route and navigate to the next stop while offline. However, you cannot create new routes, optimize existing ones, or sync check-in data until you regain internet connectivity. We recommend syncing your route while on Wi-Fi before leaving the office."
  },
  {
    question: "Why isn't my check-in syncing to the CRM?",
    answer: "This usually happens due to poor signal. RouteIQ caches the data locally. Once you have a stable connection, pull down on the route list to force a refresh. If the issue persists, ensure your app is updated to the latest version."
  },
  {
    question: "Can I add a stop in the middle of an active route?",
    answer: "Absolutely. Use the 'Near Me' feature to find a nearby prospect, tap their pin, and select 'Add to Route'. RouteIQ will ask if you want to re-optimize the remaining stops or just add it to the end."
  },
  {
    question: "What's the difference between 'Shortest Distance' and 'Fastest Time'?",
    answer: "'Shortest Distance' minimizes mileage, which saves fuel but might take longer due to traffic or slower roads. 'Fastest Time' prioritizes speed, using highways and avoiding traffic, even if the route is slightly longer in miles. We recommend 'Fastest Time' for most days."
  },
  {
    question: "How do I see my team's location?",
    answer: "Only managers with the 'Territory Manager' profile can view live team locations. Go to the 'Reports' tab in the web dashboard and select 'Live Tracking'. Note that users must be 'Checked In' for their location to update in real-time."
  }
];

export function RouteIQFAQ() {
  return (
    <Card className="w-full border-none shadow-none bg-transparent">
      <CardHeader className="px-0">
        <CardTitle className="text-2xl flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-primary" />
          Frequently Asked Questions
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium hover:text-primary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
