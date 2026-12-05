(() => {
  const root = document.getElementById("cosmosgraph-experience");
  if (!root || root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  const objects = {
    m101: {
      title: "M101 · 风车星系",
      category: "星系 · GALAXY",
      orderLabel: "M101",
      image: "assets/cosmosgraph/m101.jpg",
      alt: "NASA GALEX 拍摄的风车星系 M101，蓝色旋臂与明亮核心清晰可见",
      summary: "正面朝向的风车星系，旋臂中散布着大量年轻恒星与恒星形成区。",
      facts: [
        ["类型", "螺旋星系"],
        ["距离", "约 2,500 万光年"],
        ["盘面直径", "约 17 万光年"],
        ["星座", "大熊座"],
      ],
      science:
        "M101 是一个正面朝向的螺旋星系。NASA Hubble 资料给出其距离约为 2,500 万光年，盘面直径约为 17 万光年，并估计其中至少有 1 万亿颗恒星。画面使用 GALEX 的远紫外、近紫外与可见光数据组合，让活跃的恒星形成区更容易被辨认。",
      imageCredit: "NASA/JPL-Caltech · Galaxy Evolution Explorer（GALEX）",
      caption: "图源：NASA/JPL-Caltech · GALEX，2003。紫外光与可见光合成。",
      imageSource: "https://images.nasa.gov/details/PIA04630",
      dataSource:
        "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-101/",
      dataLabel: "NASA Hubble · M101 资料页",
    },
    m104: {
      title: "M104 · 草帽星系",
      category: "星系 · GALAXY",
      orderLabel: "M104",
      image: "assets/cosmosgraph/m104.jpg",
      alt: "Hubble 拍摄的草帽星系 M104，明亮核球与暗尘带形成帽檐形状",
      summary: "几乎侧向可见的螺旋星系，明亮核球和暗尘带构成“帽檐”般轮廓。",
      facts: [
        ["类型", "螺旋星系"],
        ["距离", "约 2,800 万光年"],
        ["视星等", "8.0"],
        ["星座", "室女座"],
      ],
      science:
        "M104 是从地球方向看几乎侧向的螺旋星系。NASA Hubble 资料显示，它的距离约为 2,800 万光年，图像中可分辨出约 2,000 个球状星团；星系核心被认为存在一个超大质量黑洞。厚实的暗尘带遮住了星系盘中部，使整体呈现草帽般的轮廓。",
      imageCredit: "NASA/STScI/AURA · Hubble",
      caption: "图源：NASA/STScI/AURA · Hubble Space Telescope。",
      imageSource: "https://images.nasa.gov/details/PIA15226",
      dataSource:
        "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-104/",
      dataLabel: "NASA Hubble · M104 资料页",
    },
    alpha: {
      title: "Alpha Centauri A/B · 南门二",
      category: "恒星 · STAR",
      orderLabel: "α Cen",
      image: "assets/cosmosgraph/alpha-centauri.jpg",
      alt: "Hubble 拍摄的南门二 A 与 B 两颗恒星，带明显的衍射十字星芒",
      summary: "距离太阳系最近的恒星系统，Hubble 分辨出 A、B 两颗主星。",
      facts: [
        ["系统", "半人马座α"],
        ["距离", "约 4.3 光年"],
        ["恒星类型", "A：G2 · B：K1"],
        ["公转周期", "约 80 年"],
      ],
      science:
        "Alpha Centauri A 与 B 组成一个近距离双星系统，并与 Proxima Centauri 共同构成距离太阳系最近的恒星系统。A 星属于 G2 型，略大于太阳；B 星属于 K1 型，略小于太阳。两颗主星围绕共同质心公转一周约需 80 年，Hubble 在光学与近红外波段记录下了这幅影像。",
      imageCredit: "ESA/NASA · Hubble WFPC2",
      caption: "图源：ESA/NASA · Hubble Wide Field and Planetary Camera 2。",
      imageSource:
        "https://images.nasa.gov/details/GSFC_20171208_Archive_e000214",
      dataSource:
        "https://images.nasa.gov/details/GSFC_20171208_Archive_e000214",
      dataLabel: "NASA/ESA · Alpha Centauri 说明",
    },
    jupiter: {
      title: "Jupiter · 木星",
      category: "行星 · PLANET",
      orderLabel: "Jupiter",
      image: "assets/cosmosgraph/jupiter.jpg",
      alt: "NASA Juno 探测器拍摄的木星云带与大红斑详细影像",
      summary: "JunoCam 近距离记录的木星大气涡旋、条纹云带与大红斑。",
      facts: [
        ["赤道半径", "71,492 km"],
        ["轨道半长轴", "约 7.785 亿 km"],
        ["自转周期", "约 9.93 小时"],
        ["已知卫星", "95"],
      ],
      science:
        "这幅影像由公民科学家 Gerald Eichstädt 与 Seán Doran 使用 Juno 探测器 JunoCam 的原始数据制作。拍摄时 Juno 距木星云顶约 16,535 公里，画面展示了大红斑边缘以及木星南半球复杂的云带与风暴。木星是太阳系中体积最大的行星，自转一圈仅约 9.93 小时。",
      imageCredit:
        "NASA/JPL-Caltech/SwRI/MSSS · 图像处理：Gerald Eichstädt、Seán Doran（CC BY-NC-SA）",
      caption:
        "图源：NASA/JPL-Caltech/SwRI/MSSS · JunoCam；处理：Gerald Eichstädt、Seán Doran。",
      imageSource: "https://images.nasa.gov/details/PIA21778",
      dataSource: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html",
      dataLabel: "NASA NSSDCA · Jupiter Fact Sheet",
    },
    mars: {
      title: "Mars · 火星",
      category: "行星 · PLANET",
      orderLabel: "Mars",
      image: "assets/cosmosgraph/mars.jpg",
      alt: "Hubble 在 2016 年近冲日时拍摄的火星全盘影像，带极冠和云层",
      summary: "Hubble 在近冲日时记录的火星全盘，极冠、云层和暗色地貌清晰可见。",
      facts: [
        ["赤道半径", "3,396.2 km"],
        ["轨道半长轴", "约 2.280 亿 km"],
        ["昼夜长度", "24.66 小时"],
        ["天然卫星", "2"],
      ],
      science:
        "Hubble 于 2016 年 5 月 12 日拍摄了这幅火星肖像，当时火星距离地球约 5,000 万英里（约 8,000 万公里）。明亮极冠、悬浮云层与锈红色地表揭示了火星的季节变化；画面右侧的大型暗区 Syrtis Major 是早期观测者就已识别出的地貌。",
      imageCredit:
        "NASA、ESA、Hubble Heritage Team（STScI/AURA）、J. Bell、M. Wolff · Hubble",
      caption:
        "图源：NASA/ESA · Hubble Heritage Team（STScI/AURA）等，摄于 2016-05-12。",
      imageSource:
        "https://images.nasa.gov/details/GSFC_20171208_Archive_e000332",
      dataSource: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
      dataLabel: "NASA NSSDCA · Mars Fact Sheet",
    },
    carina: {
      title: "Carina Nebula · 宇宙悬崖",
      category: "星云 · NEBULA",
      orderLabel: "NGC 3324",
      image: "assets/cosmosgraph/carina-nebula.jpg",
      alt: "James Webb 望远镜拍摄的船底座星云宇宙悬崖，橙色尘埃与蓝色恒星形成区",
      summary: "JWST 近红外相机首次清晰展示 NGC 3324 恒星诞生区的尘埃边缘。",
      facts: [
        ["区域", "NGC 3324"],
        ["距离", "约 7,600 光年"],
        ["仪器", "JWST · NIRCam"],
        ["发布", "2022-07-12"],
      ],
      science:
        "“宇宙悬崖”位于船底座星云的 NGC 3324 区域，是一处年轻的恒星形成区。巨大的气腔被中心炽热年轻恒星发出的紫外辐射与恒星风雕蚀，形成类似山脉的尘埃边缘。Webb 的近红外相机穿透了部分尘埃，让此前被遮蔽的恒星诞生区域与大量背景天体显现出来。",
      imageCredit: "NASA、ESA、CSA、STScI · James Webb Space Telescope NIRCam",
      caption: "图源：NASA、ESA、CSA、STScI · JWST NIRCam，2022。",
      imageSource: "https://images.nasa.gov/details/carina_nebula",
      dataSource: "https://images.nasa.gov/details/carina_nebula",
      dataLabel: "NASA · Webb Cosmic Cliffs 说明",
    },
    crab: {
      title: "Crab Nebula · 蟹状星云",
      category: "星云 · NEBULA",
      orderLabel: "M1",
      image: "assets/cosmosgraph/crab-nebula.jpg",
      alt: "Hubble 拍摄的蟹状星云 M1，彩色丝状气体围绕中心脉冲星",
      summary: "公元 1054 年超新星爆发留下的膨胀遗迹，中心是一颗快速旋转的脉冲星。",
      facts: [
        ["类型", "超新星遗迹"],
        ["距离", "约 6,500 光年"],
        ["直径", "约 6 光年"],
        ["星座", "金牛座"],
      ],
      science:
        "蟹状星云是 1054 年超新星爆发留下的遗迹。NASA Hubble 资料显示，它距离约 6,500 光年、跨度约 6 光年。这幅高分辨率图像由 24 次 Hubble 曝光合成，细致的丝状气体与中心快速旋转的脉冲星共同呈现了超新星遗迹持续扩张和供能的过程。",
      imageCredit: "NASA、ESA、J. Hester、A. Loll（Arizona State University）· Hubble",
      caption:
        "图源：NASA/ESA · Hubble；由 24 次曝光合成，J. Hester 与 A. Loll（ASU）。",
      imageSource: "https://images.nasa.gov/details/PIA03606",
      dataSource:
        "https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/",
      dataLabel: "NASA Hubble · M1 资料页",
    },
  };

  const order = ["m101", "m104", "alpha", "jupiter", "mars", "carina", "crab"];
  const categoryLabels = {
    galaxy: "星系",
    star: "恒星",
    planet: "行星",
    nebula: "星云",
    all: "全部天体",
  };
  const cards = [...root.querySelectorAll(".cg-card")];
  const filterButtons = [...root.querySelectorAll("[data-cg-filter]")];
  const mapNodes = [...root.querySelectorAll(".cg-map-node")];
  const catalog = root.querySelector(".cg-catalog");
  const status = root.querySelector("#cg-filter-status");
  const detail = root.querySelector("#cg-detail");
  const detailMedia = root.querySelector(".cg-detail-media .cg-media-shell");
  const detailImage = root.querySelector("#cg-detail-image");
  const detailCategory = root.querySelector("#cg-detail-category");
  const detailTitle = root.querySelector("#cg-detail-title");
  const detailSummary = root.querySelector("#cg-detail-summary");
  const detailScience = root.querySelector("#cg-detail-science");
  const detailFacts = root.querySelector("#cg-detail-facts");
  const detailCaption = root.querySelector("#cg-detail-caption");
  const detailImageSource = root.querySelector("#cg-detail-image-source");
  const detailDataSource = root.querySelector("#cg-detail-data-source");
  const detailPosition = root.querySelector("#cg-detail-position");
  const previousButton = root.querySelector("#cg-detail-prev");
  const nextButton = root.querySelector("#cg-detail-next");
  let currentFilter = "all";
  let currentObject = "m101";
  let detailRequest = 0;

  function markImage(shell, image) {
    if (!shell || !image) return;
    shell.classList.remove("is-loaded", "is-error");
    const loaded = () => {
      shell.classList.remove("is-error");
      shell.classList.add("is-loaded");
    };
    const failed = () => {
      shell.classList.remove("is-loaded");
      shell.classList.add("is-error");
    };
    if (image.complete) {
      if (image.naturalWidth > 0) loaded();
      else failed();
    }
    image.addEventListener("load", loaded, { once: true });
    image.addEventListener("error", failed, { once: true });
  }

  root.querySelectorAll(".cg-media-shell").forEach((shell) => {
    markImage(shell, shell.querySelector("img"));
  });

  function renderDetail(id, shouldFocus = false) {
    const item = objects[id];
    if (!item) return;
    currentObject = id;
    const requestId = ++detailRequest;

    detailImage.addEventListener(
      "load",
      () => {
        if (requestId === detailRequest) {
          detailMedia.classList.remove("is-error");
          detailMedia.classList.add("is-loaded");
        }
      },
      { once: true }
    );
    detailImage.addEventListener(
      "error",
      () => {
        if (requestId === detailRequest) {
          detailMedia.classList.remove("is-loaded");
          detailMedia.classList.add("is-error");
        }
      },
      { once: true }
    );
    detailMedia.classList.remove("is-loaded", "is-error");
    detailImage.src = item.image;
    detailImage.alt = item.alt;
    if (detailImage.complete && detailImage.naturalWidth > 0) {
      detailMedia.classList.add("is-loaded");
    } else if (detailImage.complete) {
      detailMedia.classList.add("is-error");
    }
    detailCategory.textContent = item.category;
    detailTitle.textContent = item.title;
    detailSummary.textContent = item.summary;
    detailScience.textContent = item.science;
    detailFacts.replaceChildren(
      ...item.facts.map(([label, value]) => {
        const wrapper = document.createElement("div");
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = value;
        wrapper.append(term, description);
        return wrapper;
      })
    );
    detailCaption.textContent = item.caption;
    detailImageSource.href = item.imageSource;
    detailDataSource.href = item.dataSource;
    detailDataSource.textContent = item.dataLabel;
    detailPosition.textContent = `${String(order.indexOf(id) + 1).padStart(2, "0")} / 07`;

    cards.forEach((card) => {
      const active = card.dataset.object === id;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-current", active ? "true" : "false");
    });

    detail.classList.remove("is-refreshing");
    void detail.offsetWidth;
    detail.classList.add("is-refreshing");
    if (shouldFocus) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      detail.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function filterCatalog(filter) {
    currentFilter = filter;
    let visible = 0;
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    filterButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.cgFilter === filter)
      );
    });
    mapNodes.forEach((node) => {
      node.classList.toggle("is-active", node.dataset.cgFilter === filter);
    });
    const selectedCategory = cards.find(
      (card) => card.dataset.object === currentObject
    )?.dataset.category;
    if (filter !== "all" && selectedCategory !== filter) {
      const firstVisible = order.find((id) => {
        return (
          cards.find((card) => card.dataset.object === id)?.dataset.category ===
          filter
        );
      });
      if (firstVisible) renderDetail(firstVisible);
    }
    status.textContent = `${categoryLabels[filter]} · 当前显示 ${visible} 个对象`;
    catalog.classList.remove("is-updating");
    void catalog.offsetWidth;
    catalog.classList.add("is-updating");
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      renderDetail(card.dataset.object, window.innerWidth < 900);
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterCatalog(button.dataset.cgFilter);
    });
  });

  mapNodes.forEach((node) => {
    node.addEventListener("click", () => {
      filterCatalog(node.dataset.cgFilter);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = root.querySelector(".cg-catalog");
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  root.querySelectorAll("[data-cg-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.querySelector(".cg-catalog").scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  function stepDetail(direction) {
    let visibleOrder = order.filter((id) => {
      if (currentFilter === "all") return true;
      return cards.find((card) => card.dataset.object === id)?.dataset.category === currentFilter;
    });
    if (!visibleOrder.length) visibleOrder = order;
    const currentIndex = Math.max(0, visibleOrder.indexOf(currentObject));
    const nextIndex =
      (currentIndex + direction + visibleOrder.length) % visibleOrder.length;
    renderDetail(visibleOrder[nextIndex]);
  }

  previousButton.addEventListener("click", () => stepDetail(-1));
  nextButton.addEventListener("click", () => stepDetail(1));

  filterCatalog("all");
  renderDetail("m101");
})();
