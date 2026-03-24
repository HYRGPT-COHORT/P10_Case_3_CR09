import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OwnerSidebarComponent } from './components/owner/owner-sidebar/owner-sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, OwnerSidebarComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {

  showSidebar = false;
  user: any = null;

 constructor(private router: Router) {

  this.router.events.subscribe(event => {

    if (event instanceof NavigationEnd) {

      const url = event.urlAfterRedirects;

      // 🔥 SHOW SIDEBAR ONLY ON OWNER PAGES
      this.showSidebar = url.startsWith('/owner');

      // Load user
      const u = localStorage.getItem('user');
      this.user = u ? JSON.parse(u) : null;

    }

  });

}

}