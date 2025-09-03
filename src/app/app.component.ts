import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { FormComponent } from './form/form.component';

@Component({
  selector: 'app-root',
  standalone: true, // ✅ needed since we are using `imports`
  templateUrl: './app.component.html',
  imports: [
    CommonModule,
    ReactiveFormsModule,

    // Angular Material Modules
    MatListModule,
    MatToolbarModule,
    MatSidenavModule,
    MatMenuModule,
    MatExpansionModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatDialogModule,

    // ✅ Standalone component
    FormComponent
  ],
  styleUrls: ['./app.component.css'] // ✅ fixed
})
export class AppComponent {
  constructor(private dialog: MatDialog) {}

  showProfileSubmenu = false;

  // openProfileDialog() {
  //   this.dialog.open(FormComponent, {
  //     width: '600px'
  //   });
  // }

  toggleProfile() {
    this.showProfileSubmenu = !this.showProfileSubmenu;
  }
}
