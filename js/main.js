/* dropdown */
const dropdownBtn = document.getElementById("dropdownBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

const deepDropdownBtn = document.getElementById("deepDropdownBtn");
const deepDropdownMenu = document.getElementById("deepDropdownMenu");

dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    dropdownMenu.classList.toggle('opacity-0');
    dropdownMenu.classList.toggle('invisible');
    dropdownMenu.classList.toggle('-translate-y-2');
    dropdownMenu.classList.toggle('translate-y-0');

    if (dropdownMenu.classList.contains('opacity-0')) {
        deepDropdownMenu.classList.add('opacity-0', 'invisible', '-translate-x-2');
        deepDropdownMenu.classList.remove('translate-x-0');
    }
});

deepDropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    deepDropdownMenu.classList.toggle('opacity-0');
    deepDropdownMenu.classList.toggle('invisible');
    deepDropdownMenu.classList.toggle('-translate-x-2');
    deepDropdownMenu.classList.toggle('translate-x-0');
});

document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && !dropdownBtn.contains(e.target)) {
        dropdownMenu.classList.add('opacity-0', 'invisible', '-translate-y-2');
        dropdownMenu.classList.remove('translate-y-0');
        deepDropdownMenu.classList.add('opacity-0', 'invisible', '-translate-x-2');
        deepDropdownMenu.classList.remove('translate-x-0');
    }
});


const dropdownlinks = dropdownMenu.querySelectorAll('a');
dropdownlinks.forEach(link => {
    link.addEventListener("click", () => {
        dropdownMenu.classList.add('opacity-0', 'invisible', '-translate-x-2');
        dropdownMenu.classList.remove('translate-x-0');
        deepDropdownMenu.classList.add('opacity-0', 'invisible', '-translate-x-2');
        deepDropdownMenu.classList.remove('translate-x-0');
    });
});

/* الالوان تظهر ف اللينكات عند الضغط */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {

            navLinks.forEach(link => {
                link.classList.remove('text-brandOrange');
            });

            const id = entry.target.getAttribute('id');

            const activeLink = document.querySelector(`nav a[href="#${id}"]`);

            activeLink.classList.add('text-brandOrange');
        }
    });
}, {
    threshold: 0.5
});

sections.forEach(section => {
    observer.observe(section);
});


/* فلترة ال portfolio */
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioitems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(buttons => {
    buttons.addEventListener('click', () => {
        filterButtons.forEach(btn => {
            btn.classList.remove('text-brandOrange');
            btn.classList.add('text-brandDark');
        });

        buttons.classList.remove('text-brandDark');
        buttons.classList.add('text-brandOrange');

        const filterValue = buttons.dataset.filter;

        portfolioitems.forEach(item => {
            if (filterValue === '*') {
                item.classList.remove('hidden');
            } else {
                const filterClass = filterValue.substring(1);

                if (item.classList.contains(filterClass)) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });
    })


})


/* clintes */
const track = document.getElementById('client-track');
const dots = document.querySelectorAll('#client-dots button');

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = dot.getAttribute('data-index');

        track.style.transform = `translateX(-${slideIndex * 20}%)`;

        dots.forEach(d => {
            d.classList.remove('bg-brandOrange');
            d.classList.add('bg-transparent');
        });
        dot.classList.remove('bg-transparent');
        dot.classList.add('bg-brandOrange');
    });
});