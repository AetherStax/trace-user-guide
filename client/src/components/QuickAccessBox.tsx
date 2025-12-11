import { ExternalLink } from "lucide-react";

interface QuickAccessBoxProps {
  title: string;
  links: {
    text: string;
    url: string;
    icon?: string;
  }[];
}

export function QuickAccessBox({ title, links }: QuickAccessBoxProps) {
  return (
    <div className="bg-sky-50 border-l-4 border-sky-500 p-4 my-6 rounded-r">
      <p className="font-semibold text-sky-900 mb-2 flex items-center gap-2">
        <ExternalLink className="h-4 w-4" />
        {title}
      </p>
      <div className="space-y-2">
        {links.map((link, index) => (
          <p key={index} className="m-0">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-600 hover:text-sky-700 underline flex items-center gap-2"
            >
              {link.icon && <span>{link.icon}</span>}
              {link.text}
            </a>
          </p>
        ))}
      </div>
    </div>
  );
}
