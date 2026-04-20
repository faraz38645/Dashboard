import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-custom-pagination',
  standalone:false,
  templateUrl: './custom-pagination.component.html',
  styleUrl: './custom-pagination.component.css'
})
export class CustomPaginationComponent {

  @Input() totalPages = 1;
  @Input() currentPage = 1;
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number[] {
    const visiblePages = [];
    const total = this.totalPages;

    if (total <= 7) {
      for (let i = 1; i <= total; i++) visiblePages.push(i);
    } else {
      if (this.currentPage <= 4) {
        visiblePages.push(1, 2, 3, 4, 5, -1, total);
      } else if (this.currentPage >= total - 3) {
        visiblePages.push(1, -1, total - 4, total - 3, total - 2, total - 1, total);
      } else {
        visiblePages.push(1, -1, this.currentPage - 1, this.currentPage, this.currentPage + 1, -1, total);
      }
    }

    return visiblePages;
  }

  changePage(page: number): void {
    if (page !== -1 && page !== this.currentPage && page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) this.pageChange.emit(this.currentPage - 1);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.pageChange.emit(this.currentPage + 1);
  }
}
