'use client';
import Link from 'next/link';
import { User, Store } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  MdOutlineMenuBook,
  MdDashboard,
  MdCategory,
  MdHome,
} from 'react-icons/md';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { SignOutButton } from '@/features/auth/components/sign-out';
type Role = 'ADMIN' | 'SUPER_ADMIN';

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}
interface SidebarProps {
  user: {
    name: string;
    role: Role | string;
  };
}
export function ManagementSidebar({ user }: SidebarProps) {
  const t = useTranslations('Sidebar');
  const isSuperAdmin = user.role === 'SUPER_ADMIN';
  const isAdmin = user.role === 'ADMIN';

  const managementItems: NavItem[] = isSuperAdmin
    ? [
        {
          title: t('systemOverview'),
          href: '/system',
          icon: MdDashboard,
        },
      ]
    : [
        {
          title: t('dashboard'),
          href: '/admin',
          icon: MdDashboard,
        },
      ];

  const storeItems: NavItem[] = [
    {
      title: t('menus'),
      href: '/admin/menu',
      icon: MdOutlineMenuBook,
    },
    {
      title: t('categories'),
      href: '/admin/category',
      icon: MdCategory,
    },
  ];

  const systemItems: NavItem[] = [
    {
      title: t('stores'),
      href: '/system/stores',
      icon: Store,
    },
    {
      title: t('users'),
      href: '/system/users',
      icon: User,
    },
  ];

  const generalItems: NavItem[] = [
    {
      title: t('home'),
      href: '/',
      icon: MdHome,
    },
  ];

  const renderNavItems = (items: NavItem[]) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            tooltip={item.title}
            render={
              <Link href={item.href}>
                <Icon className="h-4 w-4" />
                <span>{item.title}</span>
              </Link>
            }
          />
        </SidebarMenuItem>
      );
    });
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={`@${user.name}`}>
              <User className="h-4 w-4" />
              <span>@{user.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('management')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(managementItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>{t('store')}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{renderNavItems(storeItems)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        {isSuperAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>{t('systemAdmin')}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{renderNavItems(systemItems)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        <SidebarGroup>
          <SidebarGroupLabel>{t('general')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(generalItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className="mx-auto">
            <SidebarMenuButton render={<SignOutButton />} />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
