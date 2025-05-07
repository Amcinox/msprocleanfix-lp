import { Paths } from "@/routes/paths";
import { NavItem } from "types";

const { root, product, profile, kanban } = Paths.dashboard
export const navItems: NavItem[] = [
    {
        title: 'Dashboard',
        url: root,
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'd'],
        items: [] // Empty array as there are no child items for Dashboard
    },
    {
        title: 'Analytics',
        url: '/dashboard/analytics',
        icon: 'laptop',
        shortcut: ['a', 'a'],
        isActive: false,
        items: [
            {
                title: 'Overview',
                url: '/dashboard/analytics/overview',
                icon: 'dashboard',
                shortcut: ['o', 'o']
            },
            {
                title: 'Reports',
                url: '/dashboard/analytics/reports',
                icon: 'page',
                shortcut: ['r', 'r']
            }
        ]
    },
    {
        title: 'Product',
        url: product.root,
        icon: 'product',
        shortcut: ['p', 'p'],
        isActive: false,
        items: [] // No child items
    },
    {
        title: 'Calendar',
        url: '/dashboard/calendar',
        icon: 'page',
        shortcut: ['c', 'c'],
        isActive: false,
        items: [
            {
                title: 'Events',
                url: '/dashboard/calendar/events',
                icon: 'add',
                shortcut: ['e', 'e']
            },
            {
                title: 'Schedule',
                url: '/dashboard/calendar/schedule',
                icon: 'page',
                shortcut: ['s', 's']
            }
        ]
    },
    {
        title: 'Messages',
        url: '/dashboard/messages',
        icon: 'user',
        shortcut: ['m', 'm'],
        isActive: false,
        items: [
            {
                title: 'Inbox',
                url: '/dashboard/messages/inbox',
                icon: 'user2',
                shortcut: ['i', 'i']
            },
            {
                title: 'Sent',
                url: '/dashboard/messages/sent',
                icon: 'arrowRight',
                shortcut: ['s', 's']
            }
        ]
    },
    {
        title: 'Account',
        url: '#', // Placeholder as there is no direct link for the parent
        icon: 'billing',
        isActive: true,
        items: [
            {
                title: 'Profile',
                url: profile.root,
                icon: 'userPen',
                shortcut: ['p', 'p']
            },
            {
                title: 'Settings',
                url: '/dashboard/settings',
                icon: 'settings',
                shortcut: ['s', 's']
            },
            {
                title: 'Login',
                shortcut: ['l', 'l'],
                url: '/',
                icon: 'login'
            }
        ]
    },
    {
        title: 'Kanban',
        url: kanban.root,
        icon: 'kanban',
        shortcut: ['k', 'k'],
        isActive: false,
        items: [] // No child items
    }
];