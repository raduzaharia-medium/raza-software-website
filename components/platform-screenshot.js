const PLATFORM_LABELS = { mac: "Mac", ipad: "iPad", iphone: "iPhone" };

class PlatformScreenshot extends HTMLElement {
  connectedCallback() {
    const sources = { mac: this.getAttribute("mac"), ipad: this.getAttribute("ipad"), iphone: this.getAttribute("iphone") };
    const available = Object.keys(sources).filter((platform) => sources[platform]);
    const alt = this.getAttribute("alt") ?? "";

    const buttons = available
      .map((platform, i) => `<button class="device-btn${i === 0 ? " active" : ""}" data-platform="${platform}">${PLATFORM_LABELS[platform]}</button>`)
      .join("");

    this.innerHTML = `<div class="platform-stage"><img class="platform-img" src="${sources[available[0]]}" alt="${alt}"></div>
      ${available.length > 1 ? `<div class="device-picker">${buttons}</div>` : ""}`;

    const stage = this.querySelector(".platform-stage");
    let latest = 0;

    // The new picture is laid over the old one and they trade places once it is ready. Only the last click wins.
    const show = async (src) => {
      const request = ++latest;
      const next = document.createElement("img");
      next.className = "platform-img hidden";
      next.src = src;
      next.alt = alt;
      await next.decode().catch(() => {});
      if (request !== latest) return;

      const previous = [...stage.children];
      stage.append(next);
      next.getBoundingClientRect(); // lay it out hidden first, so showing it transitions
      next.classList.remove("hidden");
      previous.forEach((img) => {
        img.classList.add("hidden");
        img.alt = "";
        setTimeout(() => img.remove(), 350);
      });
    };

    this.querySelectorAll(".device-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const platform = btn.dataset.platform;
        if (sources[platform]) show(sources[platform]);
        this.querySelectorAll(".device-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
      });
    });
  }
}

customElements.define("platform-screenshot", PlatformScreenshot);
