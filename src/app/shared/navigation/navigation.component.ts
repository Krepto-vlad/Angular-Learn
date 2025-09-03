import {
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild,
} from "@angular/core";

interface MenuItem {
  label: string;
  url?: string;
  children?: MenuItem[];
}

@Component({
  selector: "app-navigation-menu",
  templateUrl: "./navigation.component.html",
  styleUrl: "./navigation.component.css",
})
export class NavigationMenu {
  isSubmenuOpen = signal(false);
  isMobileMenuOpen = signal(false);

  menuItems: MenuItem[] = [
    { label: "Home", url: "#" },
    {
      label: "Services",
      children: [
        { label: "Apartment Rental", url: "#" },
        { label: "Property Purchase", url: "#" },
        { label: "Consultations", url: "#" },
        { label: "Property Evaluation", url: "#" },
      ],
    },
    { label: "About", url: "#" },
    { label: "Contacts", url: "#" },
  ];

  servicesBtn = viewChild<ElementRef<HTMLButtonElement>>("servicesBtn");

  constructor(private el: ElementRef) {}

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

      requestAnimationFrame(() => {
        const items = this.el.nativeElement.querySelectorAll(
          '[role="menuitem"].submenu-item'
        ) as NodeListOf<HTMLElement>;
        if (items.length) {
          items[0].focus();
        }
      });
    }
  }
}
