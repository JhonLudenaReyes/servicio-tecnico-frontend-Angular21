import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  LucideAngularModule,
  LayoutDashboard,
  ClipboardList,
  Users,
  HardDrive,
  Settings,
  LogOut,
  Menu,
  X,
  MonitorCog,
  Sheet,
  Building,
} from 'lucide-angular';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './main-layout.html',
  styleUrls: [],
})
export class MainLayoutComponent {
  isSidebarOpen = true;

  readonly LayoutDashboard = LayoutDashboard;
  readonly ClipboardList = ClipboardList;
  readonly Users = Users;
  readonly HardDrive = HardDrive;
  readonly Settings = Settings;
  readonly LogOut = LogOut;
  readonly Menu = Menu;
  readonly X = X;
  readonly MonitorCog = MonitorCog;
  readonly Sheet = Sheet;
  readonly Building = Building;

  menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Órdenes', icon: Sheet, path: '/admin/ordenes' },
    { label: 'Clientes', icon: Users, path: '/admin/clientes' },
    { label: 'Equipos', icon: HardDrive, path: '/equipment' },
    { label: 'Ciudades', icon: Building, path: '/admin/ciudades' },
    { label: 'Tipos Equipos', icon: MonitorCog, path: '/admin/tipos' },
  ];

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
