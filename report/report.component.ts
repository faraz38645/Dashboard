import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReportMethodService } from './report-method.service';
import { CustomPaginationComponent } from '../custom-pagination/custom-pagination.component';
@Component({
  selector: 'app-report',
  standalone:false,
  templateUrl: './report.component.html',
  styleUrl: './report.component.css',
})
export class ReportComponent implements OnInit {
  options: string[] = ['Marketing', 'Sales', 'Development', 'HR', 'Finance'];
  selected: string[] = [];
  isOpen = false;
  rows: any = [
    {
      id: 1,
      name: 'Larry',
      email: 'twitter',
      status: 'Active',
      jobTitle: 'Developer',
      location: 'UK',
      university: 'Oxford',
    },
    {
      id: 2,
      name: 'John',
      email: 'google',
      status: 'Inactive',
      jobTitle: 'Designer',
      location: 'USA',
      university: 'Yale',
    },
    {
      id: 3,
      name: 'Mary',
      email: 'meta',
      status: 'Active',
      jobTitle: 'Engineer',
      location: 'Canada',
      university: 'MIT',
    },
    {
      id: 4,
      name: 'Mary1',
      email: 'meta',
      status: 'Active',
      jobTitle: 'Engineer',
      location: 'Canada',
      university: 'MIT',
    },
    {
      id: 5,
      name: 'Mary2',
      email: 'meta',
      status: 'Active',
      jobTitle: 'Engineer',
      location: 'Canada',
      university: 'MIT',
    },
    {
      id: 6,
      name: 'Mary3',
      email: 'meta',
      status: 'Active',
      jobTitle: 'Engineer',
      location: 'Canada',
      university: 'MIT',
    },
  ];
  filteredRows: any = [...this.rows];
  selectedMap: Record<number, boolean> = {};
  isAllSelected = false;
  isLoading: boolean[] = [true];
  selectedTab: string = 'tab1';
  currentPage: number = 1;

  ngOnInit(): void {
    setTimeout(() => (this.isLoading[0] = false), 300);
  }

  constructor(private reportMethod: ReportMethodService) {}

  onSelectRow(event: Event, row: any) {
    const result = this.reportMethod.onSelectRow(
      event,
      row,
      this.selectedMap,
      this.filteredRows
    );

    this.selectedMap = result.selectedMap;
    this.isAllSelected = result.isAllSelected;
    console.log('Updated', this.selectedMap);
  }

  onSelectAll(event: Event) {
    const result = this.reportMethod.onSelectAll(
      event,
      this.filteredRows,
      this.selectedMap
    );
    this.selectedMap = result.selectedMap;
    this.isAllSelected = result.isAllSelected;
    console.log('Updated', this.selectedMap);
  }

  get selectedRows(): any {
    return this.filteredRows.filter((row: any) => this.selectedMap[row.id]);
  }

  searchList(query: string): void {
    const lowerCaseQuery = query.toLowerCase();
    this.filteredRows = this.rows.filter(
      (item: any) =>
        item.name.toLowerCase().includes(lowerCaseQuery) ||
        item.email.toLowerCase().includes(lowerCaseQuery) ||
        (lowerCaseQuery === 'active'
          ? item.status.toLowerCase() === 'active'
          : lowerCaseQuery === 'inactive'
          ? item.status.toLowerCase() === 'inactive'
          : item.status.toLowerCase().includes(lowerCaseQuery)) ||
        item.location.toLowerCase().includes(lowerCaseQuery) ||
        item.university.toLowerCase().includes(lowerCaseQuery) ||
        item.jobTitle.toLowerCase().includes(lowerCaseQuery)
    );
  }

  toggleDropdown = () => {
    this.isOpen = this.reportMethod.toggleDropdown(this.isOpen);
  };

  toggleSelection = (option: string) => {
    this.selected = this.reportMethod.toggleSelection(this.selected, option);
    console.log(this.selected);
  };

  isSelected = (option: string) => {
    return this.reportMethod.isSelected(option, this.selected);
  };

  getSelectedText = () => {
    return this.reportMethod.getSelectedText(this.selected);
  };

  selectTab(tab: string): void {
    this.selectedTab = tab;
    console.log(this.selectedTab);
  }
  onPageChange(page: number) {
    this.currentPage = page;
    console.log('Page changed to:', page);
    // Load new data here...
  }
}
