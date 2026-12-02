import { Component, computed, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-pagination',
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {

  currentPage = input(1);
  pageSize = input(10);
  totalItems = input(0);
  pageSizeOptions = input<number[]>([10, 25, 50, 100]);

  pageChange = output<number>();
  pageSizeChange = output<number>();

  totalPages = computed(() => 
    Math.ceil(this.totalItems() / this.pageSize())
  );

  startItem = computed(() => 
    this.totalItems() === 0 ? 0 : (this.currentPage() - 1) * this.pageSize() + 1
  );

  endItem = computed(() => 
    Math.min(this.currentPage() * this.pageSize(), this.totalItems())
  );

  // pages = computed(() => {
  //   const total = this.totalPages();
  //   const current = this.currentPage();

  //   if (current <= 7) {
  //     return Array.from({length: total}, (_, i) => i + 1);
  //   }

  //   if (current <= 4) {
  //     return [1, 2, 3, 4, 5, 6, total];
  //   }

  //   if (current >= total - 3) {
  //     return [1, ]
  //   }


  // })
}
