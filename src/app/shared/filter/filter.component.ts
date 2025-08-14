import { Component, EventEmitter, Output, signal } from "@angular/core";
import { Button } from "../button/button.component"

@Component({
  selector: "app-filter",
  imports: [Button],
  templateUrl: "./filter.component.html",
  styleUrl: "./filter.component.css",
})
export class Filter {
  filterText = signal("");

  @Output() filterChange = new EventEmitter<string>();

  updateFilter(value: string) {
    this.filterText.set(value);
    this.filterChange.emit(value);
  }

  handleInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;

    if (target) {
      this.updateFilter(target.value);
    }
  }
}
