import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  templateUrl: './stat-card.component.html',
  styleUrls: ['./stat-card.component.scss'],
  standalone: false
})
export class StatCardComponent {
  @Input() title!: string;
  @Input() value!: string;
  @Input() icon!: string;
  @Input() color: 'blue' | 'yellow' | 'green' | 'purple' = 'blue';

  getColorClasses(): string {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600'
    };
    return colors[this.color];
  }

  getIconClasses(): string {
    return this.getColorClasses() + ' w-12 h-12 rounded-lg flex items-center justify-center';
  }
}

