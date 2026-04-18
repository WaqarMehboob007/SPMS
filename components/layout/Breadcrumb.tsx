'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

export default function Breadcrumb() {
  const pathname = usePathname();

  // Generate breadcrumb items from pathname
  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const paths = pathname.split('/').filter(p => p);
    const items: BreadcrumbItem[] = [
      { label: 'Dashboard', href: '/dashboard' }
    ];

    let href = '';
    paths.forEach((path, index) => {
      href += `/${path}`;
      
      // Format the label from the path
      let label = path.replace(/-/g, ' ').replace(/^\w/, c => c.toUpperCase());
      
      // Special cases for better display names
      const specialNames: { [key: string]: string } = {
        'financial-planning': 'Financial Planning',
        'ai-assistant': 'AI Assistant',
        'admin-settings': 'Admin Settings',
      };
      
      if (specialNames[path]) {
        label = specialNames[path];
      }

      // Don't add dashboard again and skip IDs
      if (path !== 'dashboard' && !path.match(/^[a-f0-9-]{36}$/)) {
        items.push({ label, href });
      }
    });

    return items;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <nav className="flex items-center gap-2 px-6 py-3 bg-background border-b border-border mb-6" aria-label="Breadcrumb">
      {breadcrumbs.map((item, index) => (
        <React.Fragment key={item.href}>
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          )}
          {index === 0 ? (
            <Link
              href={item.href}
              className="flex items-center gap-1 text-foreground hover:text-primary transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm">{item.label}</span>
            </Link>
          ) : index === breadcrumbs.length - 1 ? (
            <span className="text-sm text-muted-foreground">{item.label}</span>
          ) : (
            <Link
              href={item.href}
              className="text-sm text-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
