import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Quote } from '../models/quote.model';

@Injectable({
  providedIn: 'root'
})
export class QuoteService {
  private quotesSubject = new BehaviorSubject<Quote[]>([
    { 
      id: 1, 
      requestId: 1,
      request: 'Oil Change', 
      workshop: 'AutoFix',
      workshopId: 2,
      amount: 850, 
      description: 'Full synthetic oil change with filter replacement',
      estimatedTime: '2-3 hours',
      status: 'Pending Review', 
      date: '2024-01-15'
    },
    { 
      id: 2, 
      requestId: 2,
      request: 'Brake Repair', 
      workshop: 'QuickService',
      workshopId: 2,
      amount: 12500, 
      description: 'Replace front brake pads and resurface rotors',
      estimatedTime: '1 day',
      status: 'Accepted', 
      date: '2024-01-14'
    }
  ]);

  public quotes$ = this.quotesSubject.asObservable();

  getQuotes(): Observable<Quote[]> {
    return this.quotes$;
  }

  addQuote(quote: Omit<Quote, 'id'>): void {
    const quotes = this.quotesSubject.value;
    const newQuote: Quote = {
      ...quote,
      id: quotes.length + 1
    };
    this.quotesSubject.next([...quotes, newQuote]);
  }

  updateQuote(id: number, quote: Partial<Quote>): void {
    const quotes = this.quotesSubject.value;
    const index = quotes.findIndex(q => q.id === id);
    if (index !== -1) {
      quotes[index] = { ...quotes[index], ...quote };
      this.quotesSubject.next([...quotes]);
    }
  }
}

