import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { DocsPage } from 'fumadocs-ui/layouts/spacious/page';
import { ArrowRightIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsLayout } from '@/components/ai/layout';
import { isAIChatEnabled } from '@/lib/ai-chat';
import { cn } from '@/lib/cn';
import { baseOptions } from '@/lib/layout.shared';
import { getSidebarTabs } from '@/lib/navigation';
import { docsRoute } from '@/lib/shared';
import { getSharedPagePaths } from '@/lib/source';

export const metadata: Metadata = {
  title: '页面未找到 | Tiptap 中文文档',
};

export default function NotFound() {
  return (
    <DocsLayout
      sidebarTabs={getSidebarTabs('latest')}
      version="latest"
      sharedPaths={getSharedPagePaths()}
      aiChatEnabled={isAIChatEnabled()}
      {...baseOptions(docsRoute)}
    >
      <DocsPage
        tableOfContent={{ enabled: false }}
        breadcrumb={{ enabled: false }}
        footer={{ enabled: false }}
      >
        <div className="flex min-h-[50vh] flex-col justify-center">
          <p className="mb-3 text-sm font-semibold text-fd-primary">404</p>
          <h1 className="text-3xl font-bold leading-none lg:text-5xl">哎呀，您找到它了。</h1>
          <p className="mt-8 text-fd-muted-foreground lg:text-lg">
            您本想来这里查找内容，结果只找到了我们的 404 页面。您要找的页面已经不在这里了，也许它从来就没在这里出现过。很抱歉，让您白跑了这一趟 🪿。
          </p>
          <Link
            href={docsRoute}
            className={cn(buttonVariants({ variant: 'primary' }), 'mt-8 gap-1.5 self-start px-3')}
          >
            返回概述
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </DocsPage>
    </DocsLayout>
  );
}
