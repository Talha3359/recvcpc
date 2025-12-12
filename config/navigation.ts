export interface NavItem {
  name: string;
  href: string;
  isAdmin?: boolean;
}

export const navigationItems: NavItem[] = [
  { name: 'How It Works', href: '/how-it-works' },
  { name: 'Performance', href: '/performance' },
  { name: 'About', href: '/about' },
  { name: 'Admin', href: '/admin/login', isAdmin: true },
];

export const authLinks = {
  login: { name: 'Log In', href: '/login' },
  signup: { name: 'Get Started', href: '/signup' },
};
