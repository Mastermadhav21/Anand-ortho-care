import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',

})
export class Header {
  protected readonly isMobileMenuOpen = signal(false);
  protected readonly isNotificationsOpen = signal(false);
  protected readonly isProfileOpen = signal(false);
  protected readonly activeTab = signal('Home');

protected readonly services = [
  { name: 'Orthopedic', route: '/orthopedic' },
];

protected isServiceActive(): boolean {
  return this.services.some(
    service => service.name === this.activeTab()
  );
} 
  protected readonly navItems = [
    { name: 'Dashboard', icon: 'M4 5a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z' },
    { name: 'Patient Records', icon: 'M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' },
    { name: 'AI Scans', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { name: 'Diagnostics', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { name: 'Reports', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' }
  ];

  protected readonly notifications = [
    { id: 1, text: 'MRI Scan for John Doe successfully analyzed by AI.', time: '5m ago', unread: true },
    { id: 2, text: 'New diagnostic request from Dr. Sarah Jenkins.', time: '20m ago', unread: true },
    { id: 3, text: 'Weekly statistics report is ready for download.', time: '2h ago', unread: false }
  ];

  protected readonly hasUnreadNotifications = signal(true);

  protected toggleMobileMenu() {
    this.isMobileMenuOpen.update(v => !v);
  }

  protected toggleNotifications() {
    this.isNotificationsOpen.update(v => !v);
    if (this.isNotificationsOpen()) {
      this.isProfileOpen.set(false);
    }
  }

  protected toggleProfile() {
    this.isProfileOpen.update(v => !v);
    if (this.isProfileOpen()) {
      this.isNotificationsOpen.set(false);
    }
  }

  protected selectTab(name: string) {
    this.activeTab.set(name);
    this.isMobileMenuOpen.set(false);
  }

  protected markAllNotificationsRead() {
    this.hasUnreadNotifications.set(false);
  }
}


