import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LocationService } from '../service/location.service';

@Component({
  selector: 'app-form',
  standalone: true, // ✅ required since we use imports here
  imports: [CommonModule, ReactiveFormsModule], // ✅ only modules here
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'] // ✅ fixed styleUrls
})
export class FormComponent implements OnInit {
  profileForm!: FormGroup;
  states: any[] = [];
  countries: any[] = [];

  constructor(private fb: FormBuilder, private locationService: LocationService) {}

  ngOnInit(): void {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      title: [''],
      email: ['', [Validators.required, Validators.email]],
      primaryPhone: [''],
      primaryFax: [''],
      addressLine1: [''],
      addressLine2: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      country: [''],
      userType: [{ value: '', disabled: true }],
      userRank: [{ value: '', disabled: true }],
      otpMethod: ['Email'],
      currentPassword: ['', Validators.required]
    });

    // ✅ Load states & countries from JSON
    this.locationService.getLocations().subscribe(data => {
      this.states = data.states;
      this.countries = data.countries;
    });
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
      alert('Form submitted successfully!');
    }
  }
}
