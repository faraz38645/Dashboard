import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ReportMethodService {
  // FOR ROW SELECTION
  onSelectRow<T extends { id: number }>(
    event: Event,
    row: T,
    selectedMap: Record<number, boolean>,
    filteredRows: T[]
  ): { selectedMap: Record<number, boolean>; isAllSelected: boolean } {
    const target = event.target as HTMLElement;
    const input = target.closest(
      'input[type="checkbox"]'
    ) as HTMLInputElement | null;

    if (event.type === 'click') {
      if (!input) {
        const newValue = !selectedMap[row.id];
        selectedMap[row.id] = newValue;
        const checkbox = document.getElementById(
          `checkbox-${row.id}`
        ) as HTMLInputElement;
        if (checkbox) checkbox.checked = newValue;
      } else {
        selectedMap[row.id] = input.checked;
      }
    }
    const allSelected = filteredRows.every((r: T) => selectedMap[r.id]);
    const noneSelected = filteredRows.every((r: T) => !selectedMap[r.id]);
    const isAllSelected = allSelected && !noneSelected;

    return { selectedMap, isAllSelected };
  }


  getSelectedRows<T extends { id: any }>(
    filteredRows: T[],
    selectedMap: Record<number, boolean>
  ): T[] {
    return filteredRows.filter((row) => selectedMap[row.id]);
  }

  onSelectAll<T extends { id: any }>(
    event: Event,
    filteredRows: T[],
    selectedMap: Record<string, boolean>
  ): { selectedMap: Record<string, boolean>; isAllSelected: boolean } {
    const input = event.target as HTMLInputElement;
    const isAllSelected = input.checked;

    filteredRows.forEach((row) => {
      selectedMap[row.id] = isAllSelected;
    });

    return { selectedMap, isAllSelected };
  }

  // FOR DROPDOWN
  toggleDropdown(isOpen: boolean) {
    isOpen = !isOpen;
    return isOpen;
  }


  toggleSelection<T>(selected: T[], option: T): T[] {
    const index = selected.indexOf(option);
    if (index >= 0) {
      return selected.filter((item) => item !== option);
    } else {
      return [...selected, option];
    }
  }


  isSelected<T>(option: T, selected: T[]): boolean {
    return selected.includes(option);
  }

  
  getSelectedText<T>(selected: T[], defaultText = 'Search Filter'): string {
    if (selected.length === 0) {
      return defaultText;
    } else if (selected.length === 1) {
      return String(selected[0]);
    } else {
      return `${selected.length} selected`;
    }
  }
}
