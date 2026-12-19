// ================
//    ACCORDION
// ================

const newsItems = document.querySelectorAll('.news-item');
newsItems.forEach((item, index) => {
	const title = item.querySelector('.news-item-title');
	const content = item.querySelector('.news-item-content');
    content.id = 'news-details-' + index;
    title.tabIndex = 0;
    title.setAttribute('role', 'button');
    title.setAttribute('aria-expanded', 'false');
    title.setAttribute('aria-controls', content.id);
    title.addEventListener('keydown', event => {
        if (event.key === ' ' || event.key === 'Enter') {
            event.preventDefault();
            title.click();
        }
    });
    title.addEventListener('click', () => {
		const isExpanded = item.classList.contains('expanded');
		newsItems.forEach(item => {
			item.classList.remove('expanded');
			item.querySelector('.news-item-content').style.height = '0';
            item.querySelector('.news-item-title').setAttribute('aria-expanded', 'false');
		});

		if(!isExpanded) {
			content.style.height = 'auto';
            title.setAttribute('aria-expanded', 'true');
			item.classList.add('expanded');
		}
	});
});

// ================
//     CAROUSEL
// ================

const radioInputs = document.querySelectorAll(".radio-input");
const carouselItems = document.querySelectorAll(".carousel-item");
const radioLabels = document.querySelectorAll(".radio-label");
let currentIndex = 0;

function showItem(index) {
	carouselItems[currentIndex].classList.remove("active");
	radioLabels[currentIndex].classList.remove("active");
	currentIndex = index;
	carouselItems[currentIndex].classList.add("active");
	radioLabels[currentIndex].classList.add("active");
	radioInputs[currentIndex].checked = true;
}

function nextItem() {
	let newIndex = currentIndex + 1;
	if(newIndex >= carouselItems.length) {
		newIndex = 0;
	}
	showItem(newIndex);
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let intervalId = reduceMotion.matches ? null : setInterval(nextItem, 10000);
radioLabels.forEach((label, index) => {
	label.addEventListener("click", () => {
		showItem(index);
		clearInterval(intervalId);
		intervalId = reduceMotion.matches ? null : setInterval(nextItem, 10000);
	});
	label.setAttribute('for', `radio-${index + 1}`);
});

radioInputs.forEach((input, index) => {
	input.setAttribute('aria-label', carouselItems[index].querySelector('h2').textContent);
    input.addEventListener('change', () => showItem(index));
});
