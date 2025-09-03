import {
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild,
} from "@angular/core";

@Component({
  selector: "app-navigation-menu",
  templateUrl: "./navigation.component.html",
  styleUrl: "./navigation.component.css",
})
export class NavigationMenu {
  isSubmenuOpen = signal(false);
  isMobileMenuOpen = signal(false);

  servicesItems = [
    { label: "Apartment Rental", href: "#" },
    { label: "Property Purchase", href: "#" },
    { label: "Consultations", href: "#" },
    { label: "Property Evaluation", href: "#" },
  ];

  servicesBtn = viewChild<ElementRef<HTMLButtonElement>>("servicesBtn");

  @HostListener("document:click", ["$event"])
  handleClickOutside(event: Event) {
    if (!this.el.nativeElement.contains(event.target)) {
      this.isSubmenuOpen.set(false);
    }
  }

  @HostListener("document:keydown.escape")
  handleEscape() {
    if (this.isSubmenuOpen()) {
      this.isSubmenuOpen.set(false);
      this.servicesBtn()?.nativeElement.focus();
    }
  }

  constructor(private el: ElementRef) {}

  toggleSubmenu(event: Event) {
    event.preventDefault();
    this.isSubmenuOpen.set(!this.isSubmenuOpen());
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((prev) => !prev);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }

  handleSubmenuKeydown(event: KeyboardEvent, index: number) {
    const items = this.el.nativeElement.querySelectorAll(
      '[role="menuitem"].submenu-item'
    ) as NodeListOf<HTMLAnchorElement>;
    const topItems = this.el.nativeElement.querySelectorAll(
      '[role="menuitem"]:not(.submenu-item)'
    ) as NodeListOf<HTMLElement>;

    if (!items.length || !topItems.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      items[(index + 1) % items.length].focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      items[(index - 1 + items.length) % items.length].focus();
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      this.isSubmenuOpen.set(false);

      const currentIndex = Array.from(topItems).findIndex(
        (el) => el === this.servicesBtn()?.nativeElement
      );

      if (currentIndex >= 0) {
        let nextIndex =
          event.key === "ArrowRight"
            ? (currentIndex + 1) % topItems.length
            : (currentIndex - 1 + topItems.length) % topItems.length;

        topItems[nextIndex].focus();
      }
    }
  }

  handleMenubarKeydown(event: KeyboardEvent, index: number) {
    const topItems = this.el.nativeElement.querySelectorAll(
      '[role="menuitem"]:not(.submenu-item)'
    ) as NodeListOf<HTMLElement>;
    if (!topItems.length) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      topItems[(index + 1) % topItems.length].focus();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      topItems[(index - 1 + topItems.length) % topItems.length].focus();
    }

    if (
      event.key === "ArrowDown" &&
      (event.target as HTMLElement).getAttribute("aria-haspopup")
    ) {
      event.preventDefault();
      this.isSubmenuOpen.set(true);
      const items = this.el.nativeElement.querySelectorAll(
        '[role="menuitem"].submenu-item'
      ) as NodeListOf<HTMLAnchorElement>;
      if (items.length) {
        items[0].focus();
      }
    }
  }
}
