import { Component } from '@angular/core';

@Component({
  selector: 'app-card-title',
  standalone: true,
  template: `<h3 class="text-lg font-semibold text-gray-800 dark:text-white/90"><ng-content /></h3>`,
})
export class CardTitleComponent {}
