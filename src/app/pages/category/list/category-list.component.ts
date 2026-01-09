import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';


import { InputTextModule } from 'primeng/inputtext';

import { CheckboxModule } from 'primeng/checkbox';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
  CommonModule,
  InputTextModule,
  CheckboxModule,
  RouterModule,
  FormsModule,
  SelectModule,
  RadioButtonModule,
  DatePickerModule,
  ButtonModule,
  TableModule
  ],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.scss']
})
export class CategoryListComponent implements OnInit {
  selectedParentCategory: string | null = null;
  selectedStatus: 'all' | 'Active' | 'Inactive' = 'all';
  selectedLevel: number | null = null;
  timeFilterType: 'all' | 'custom' = 'all';
  startDate: Date | null = null;
  endDate: Date | null = null;
 
  parentCategoryOptions = [
    { label: 'Tất cả', value: null },
    { label: 'Thời trang', value: 'Thời trang' },
    { label: 'Phụ kiện', value: 'Phụ kiện' }
  ];

  levelOptions = [
    { label: 'Tất cả', value: null },
    { label: 'Cấp 1', value: 1 },
    { label: 'Cấp 2', value: 2 },
    { label: 'Cấp 3', value: 3 }
  ];

  allCategories: any[] = [
    { 
      id: 1, 
      code: 'CATF001', 
      name: 'Thời trang', 
      parentCategory: null, 
      level: 1, 
      sort_order: 1, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 2, 
      code: 'CATF002', 
      name: 'Thời trang nam', 
      parentCategory: 'Thời trang', 
      level: 2, 
      sort_order: 1, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 3, 
      code: 'CATF003', 
      name: 'Áo nam', 
      parentCategory: 'Thời trang nam', 
      level: 3, 
      sort_order: 1, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 4, 
      code: 'CATF004', 
      name: 'Quần nam', 
      parentCategory: 'Thời trang nam', 
      level: 3, 
      sort_order: 2, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 5, 
      code: 'CATF005', 
      name: 'Thời trang nữ', 
      parentCategory: 'Thời trang', 
      level: 2, 
      sort_order: 2, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 6, 
      code: 'CATF006', 
      name: 'Áo nữ', 
      parentCategory: 'Thời trang nữ', 
      level: 3, 
      sort_order: 1, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 7, 
      code: 'CATF007', 
      name: 'Váy', 
      parentCategory: 'Thời trang nữ', 
      level: 3, 
      sort_order: 2, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 8, 
      code: 'CATF008', 
      name: 'Phụ kiện', 
      parentCategory: 'Thời trang', 
      level: 2, 
      sort_order: 3, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 9, 
      code: 'CATF009', 
      name: 'Túi xách', 
      parentCategory: 'Phụ kiện', 
      level: 3, 
      sort_order: 1, 
      status: 'Active', 
      created_date: '01/01/2025' 
    },
    { 
      id: 10, 
      code: 'CATF010', 
      name: 'Giày dép', 
      parentCategory: 'Phụ kiện', 
      level: 3, 
      sort_order: 2, 
      status: 'Active', 
      created_date: '01/01/2025' 
    }
  ];
  selectedCategories: any[] = [];
  categories: any[] = []; // Dữ liệu hiển thị trên table
  searchText: string = ''; 

  constructor(private router: Router) {}

  viewCategoryDetail(category: any) {
    this.router.navigate(['/pages/category/detail', category.id]);
  }
  
  // Click edit icon
  editCategory(category: any) {
    this.router.navigate(['/pages/category/edit', category.id]);
  }
  
  // Click delete icon
  deleteCategory(category: any) {
    if (confirm('Bạn có chắc muốn xóa danh mục này?')) {
      console.log('Delete:', category);
      // Logic xóa
    }
  }

  
  // ← Thêm ngOnInit
  ngOnInit() {
    // Load dữ liệu ban đầu
    this.categories = [...this.allCategories];
  }

  onSearch() {
    if (!this.searchText) {
      // Nếu không search gì, hiện tất cả
      this.categories = [...this.allCategories];
      return;
    }
  
    const search = this.searchText.toLowerCase();
    this.categories = this.allCategories.filter(cat =>
      cat.code.toLowerCase().includes(search) ||
      cat.name.toLowerCase().includes(search)
    );
  }

  // ← Thêm các hàm xử lý
  applyFilters() {
    let filtered = [...this.allCategories];

    // Filter theo Parent Category
    if (this.selectedParentCategory) {
      filtered = filtered.filter(cat => 
        cat.parentCategory === this.selectedParentCategory
      );
    }

    // Filter theo Status
    if (this.selectedStatus !== 'all') {
      filtered = filtered.filter(cat => 
        cat.status === this.selectedStatus
      );
    }

    // Filter theo Level
    if (this.selectedLevel !== null) {
      filtered = filtered.filter(cat => 
        cat.level === this.selectedLevel
      );
    }

    // Filter theo Date Range
    if (this.timeFilterType === 'custom' && this.startDate && this.endDate) {
      filtered = filtered.filter(cat => {
        const createdDate = new Date(cat.created_date);
        return createdDate >= this.startDate! && createdDate <= this.endDate!;
      });
    }

   

    this.categories = filtered;
  }

  resetFilters() {
    this.selectedParentCategory = null;
    this.selectedStatus = 'all';
    this.selectedLevel = null;
    this.timeFilterType = 'all';
    this.startDate = null;
    this.endDate = null;
    this.searchText = '';
    this.categories = [...this.allCategories];
  }

}
