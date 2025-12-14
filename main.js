document.addEventListener("DOMContentLoaded", (event) => {
  const scrollButton = document.querySelector(".scroll-btn-fixed");

  scrollButton.addEventListener("click", function (e) {
    // Prevent the default instant jump behavior
    e.preventDefault();

    // Use the native smooth scrolling function
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(
    ".stat-block-individual .stat-number"
  );
  const container = document.querySelector(".stats-wrapper");
  let hasCounted = false;

  const runCounter = (counter) => {
    const target = +counter.parentElement.getAttribute("data-target");

    // Determine which suffix (%, +, or none) is needed
    let suffix = "";
    const initialText = counter.textContent.trim();
    if (initialText.includes("+")) {
      suffix = "+";
    } else if (initialText.includes("%")) {
      suffix = "%";
    } else if (target > 0) {
      // For pure number counts like Acres and Plots, start at 0
      counter.textContent = "0";
    }

    const duration = 2000;
    let start = 0;
    const increment = target / (duration / 10);

    const updateCount = () => {
      start += increment;
      if (start < target) {
        counter.textContent = Math.ceil(start) + suffix;
        setTimeout(updateCount, 10);
      } else {
        counter.textContent = target + suffix;
      }
    };
    updateCount();
  };

  // Intersection Observer to detect when the container is visible
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasCounted) {
          counters.forEach(runCounter);
          hasCounted = true;
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  if (container) {
    observer.observe(container);
  }
});
