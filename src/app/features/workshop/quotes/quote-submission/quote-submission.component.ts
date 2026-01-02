import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';
import { QuoteService } from '../../../../core/services/quote.service';
import { ServiceRequestService } from '../../../../core/services/service-request.service';
import { User } from '../../../../core/models/user.model';
import { ServiceRequest } from '../../../../core/models/service-request.model';

@Component({
  selector: 'app-quote-submission',
  templateUrl: './quote-submission.component.html',
  styleUrls: ['./quote-submission.component.scss'],
  standalone: false
})
export class QuoteSubmissionComponent implements OnInit {
  user!: User;
  sidebarOpen = true;
  quoteForm!: FormGroup;
  submitted = false;
  serviceRequests: ServiceRequest[] = [];
  selectedRequestId?: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private authService: AuthService,
    private quoteService: QuoteService,
    private serviceRequestService: ServiceRequestService
  ) {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.user = currentUser;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.loadServiceRequests();
    
    // Check if we have a requestId from query params
    this.route.queryParams.subscribe(params => {
      if (params['requestId']) {
        this.selectedRequestId = +params['requestId'];
        this.quoteForm.patchValue({ requestId: this.selectedRequestId });
      }
    });
  }

  initForm(): void {
    this.quoteForm = this.fb.group({
      requestId: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]],
      estimatedTime: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  loadServiceRequests(): void {
    this.serviceRequestService.getRequests().subscribe(requests => {
      this.serviceRequests = requests.filter(r => r.status === 'Pending');
    });
  }

  get f() { return this.quoteForm.controls; }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.quoteForm.invalid) {
      return;
    }

    const selectedRequest = this.serviceRequests.find(
      r => r.id === +this.quoteForm.value.requestId
    );

    if (selectedRequest) {
      this.quoteService.addQuote({
        requestId: selectedRequest.id,
        request: selectedRequest.service,
        workshop: this.user.name,
        workshopId: this.user.id,
        amount: this.quoteForm.value.amount,
        description: this.quoteForm.value.description,
        estimatedTime: this.quoteForm.value.estimatedTime,
        status: 'Pending Review',
        date: new Date().toISOString().split('T')[0]
      });

      alert('Quote submitted successfully!');
      this.router.navigate(['/workshop/dashboard']);
    }
  }
}
