export class LocationDropdown {
    constructor() {
        this.buttonEl = document.querySelector('.location__city');
        this.dropdownEl = document.querySelector('.location__sublist');
        this.cityNameEl = document.querySelector('.location__city-name');
        this.itemsEl = document.querySelectorAll('.location__sublink');

        if (!this.buttonEl || !this.dropdownEl || !this.cityNameEl) return;

        this.init();
    }

    init() {
        this.updateDropdownPosition();
        this.buttonEl.addEventListener('click', this.toggleMenu.bind(this));

        this.itemsEl.forEach(item =>
            item.addEventListener('click', this.handleItemClick.bind(this))
        );

        window.addEventListener('resize', this.updateDropdownPosition.bind(this));
        document.addEventListener('click', this.handleClickOutside.bind(this));
    }

    updateDropdownPosition() {
        const buttonRect = this.buttonEl.getBoundingClientRect();
        const locationRect = this.buttonEl.closest('.location').getBoundingClientRect();
        const cityNameRect = this.cityNameEl.getBoundingClientRect();

        const relativeLeft = buttonRect.left - locationRect.left;
        const relativeTop = buttonRect.top - locationRect.top + cityNameRect.height + 4;

        this.dropdownEl.style.left = `${relativeLeft}px`;
        this.dropdownEl.style.top = `${relativeTop}px`;
    }

    toggleMenu(e) {
        e.stopPropagation();
        this.buttonEl.classList.toggle('location__city--active');
        this.updateDropdownPosition();
    }

    handleItemClick(e) {
        const cityName = e.target.textContent.trim();
        this.cityNameEl.textContent = cityName;
        this.buttonEl.classList.remove('location__city--active');
    }

    handleClickOutside(e) {
        if (
            !this.buttonEl.contains(e.target) &&
            !this.dropdownEl.contains(e.target)
        ) {
            this.buttonEl.classList.remove('location__city--active');
        }
    }
}


