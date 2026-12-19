const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const contractAddress = "9uKLoKz74aWbTeX9rPxk2KEGJQB1jWW4UVVJYvAhpump";
const copyBtn = document.getElementById("copyBtn");
const copyMessage = document.getElementById("copyMessage");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(contractAddress);
    copyBtn.textContent = "COPIED!";
    copyMessage.textContent = "Contract copied successfully!";
    setTimeout(() => {
      copyBtn.textContent = "COPY";
      copyMessage.textContent = "Always verify the contract before buying.";
    }, 2500);
  } catch {
    copyMessage.textContent = "Copy failed. Please copy the address manually.";
  }
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});
