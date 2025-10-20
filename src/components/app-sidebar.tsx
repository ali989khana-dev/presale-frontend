'use client';

import * as React from 'react';
import {
  IconDashboard,
  IconListDetails,
  IconShieldLock,
  IconCrown
} from '@tabler/icons-react';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar';
import Image from 'next/image';
import Link from 'next/link';

const data = {
  navMain: [
    {
      title: 'Dashboard',
      url: '/dashboard',
      icon: IconDashboard
    },
    {
      title: 'Token Cap',
      url: '/dashboard/token-cap',
      icon: IconShieldLock
    },
    {
      title: 'Presale Management',
      url: '/dashboard/presale-management',
      icon: IconListDetails
    },
    {
      title: 'VIP Purchases',
      url: '/dashboard/vip-purchases',
      icon: IconCrown
    }
    // {
    //   title: 'Stalking & Rewards',
    //   url: '#',
    //   icon: IconChartBar
    // },
    // {
    //   title: 'Users & Transactions',
    //   url: '#',
    //   icon: IconFolder
    // },
    // {
    //   title: 'Security',
    //   url: '#',
    //   icon: IconUsers
    // }
  ]
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <Link href="/">
                <Image
                  src="/images/icons/logo.png"
                  alt="logo"
                  width={186}
                  height={28}
                  className="w-[186px] h-5 md:h-7 object-contain"
                />
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
