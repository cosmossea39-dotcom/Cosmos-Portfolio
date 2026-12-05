(() => {
  const root = document.getElementById("math-modeling-case");
  if (!root || root.dataset.initialized === "true") return;
  root.dataset.initialized = "true";

  const datasets = [
    {
      key: "pure-ice",
      label: "纯冰",
      color: "#9ccfe2",
      file: "assets/skills/math-modeling/data/pure-ice.csv",
    },
    {
      key: "alcohol",
      label: "加酒精",
      color: "#d8be87",
      file: "assets/skills/math-modeling/data/alcohol.csv",
    },
    {
      key: "salt",
      label: "加食盐",
      color: "#a7c7b4",
      file: "assets/skills/math-modeling/data/salt.csv",
    },
  ];
  const canvas = root.querySelector("#math-cooling-chart");
  const status = root.querySelector("#math-chart-status");
  const metricBody = root.querySelector("#math-metric-body");
  const summary = {
    fastest: root.querySelector('[data-summary="fastest"]'),
    lowest: root.querySelector('[data-summary="lowest"]'),
    quickest: root.querySelector('[data-summary="quickest"]'),
  };
  let loaded = null;

  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines.shift().split(",");
    const timeIndex = headers.indexOf("Elapsed_s");
    const temperatureIndex = headers.indexOf("Cola_Temperature_C");
    const statusIndex = headers.indexOf("Status");
    const errorIndex = headers.indexOf("Error");
    if (timeIndex < 0 || temperatureIndex < 0) {
      throw new Error("CSV columns unavailable");
    }
    return lines
      .map((line) => line.split(","))
      .filter((cells) => {
        const ok = statusIndex < 0 || cells[statusIndex] === "OK";
        const noError = errorIndex < 0 || !cells[errorIndex]?.trim();
        return ok && noError;
      })
      .map((cells) => ({
        time: Number(cells[timeIndex]),
        temperature: Number(cells[temperatureIndex]),
      }))
      .filter(
        (point) =>
          Number.isFinite(point.time) &&
          Number.isFinite(point.temperature) &&
          point.time >= 0
      );
  }

  function summarize(points) {
    const first = points[0];
    const minimum = points.reduce(
      (current, point) =>
        point.temperature < current.temperature ||
        (point.temperature === current.temperature && point.time < current.time)
          ? point
          : current,
      first
    );
    const timeToMinimum = minimum.time - first.time;
    return {
      initialTemperature: first.temperature,
      minimumTemperature: minimum.temperature,
      timeToMinimum,
      averageRate:
        timeToMinimum > 0
          ? (first.temperature - minimum.temperature) / (timeToMinimum / 60)
          : 0,
    };
  }

  function formatSeconds(seconds) {
    const rounded = Math.round(seconds);
    const minutes = Math.floor(rounded / 60);
    return `${rounded} s（${minutes} 分 ${rounded % 60} 秒）`;
  }

  function renderMetrics(series) {
    const fastest = [...series].sort(
      (a, b) => b.metrics.averageRate - a.metrics.averageRate
    )[0];
    const lowest = [...series].sort(
      (a, b) => a.metrics.minimumTemperature - b.metrics.minimumTemperature
    )[0];
    const quickest = [...series].sort(
      (a, b) => a.metrics.timeToMinimum - b.metrics.timeToMinimum
    )[0];

    summary.fastest.innerHTML = `<strong>${fastest.metrics.averageRate.toFixed(3)} °C/min</strong><small>${fastest.label} · 开始至最低温平均</small>`;
    summary.lowest.innerHTML = `<strong>${lowest.metrics.minimumTemperature.toFixed(1)} °C</strong><small>${lowest.label} · 正式实验最低读数</small>`;
    summary.quickest.innerHTML = `<strong>${Math.round(quickest.metrics.timeToMinimum)} s</strong><small>${quickest.label} · 达到最低温用时</small>`;

    metricBody.replaceChildren(
      ...series.map((item) => {
        const row = document.createElement("tr");
        const values = [
          item.label,
          `${item.metrics.averageRate.toFixed(3)} °C/min`,
          `${item.metrics.minimumTemperature.toFixed(1)} °C`,
          formatSeconds(item.metrics.timeToMinimum),
        ];
        values.forEach((value, index) => {
          const cell = document.createElement(index === 0 ? "th" : "td");
          if (index === 0) cell.scope = "row";
          cell.textContent = value;
          row.append(cell);
        });
        return row;
      })
    );
  }

  function drawChart(series) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 100 || rect.height < 100) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const width = rect.width;
    const height = rect.height;
    const margin = { top: 18, right: 18, bottom: 45, left: 54 };
    const plotWidth = width - margin.left - margin.right;
    const plotHeight = height - margin.top - margin.bottom;
    const allPoints = series.flatMap((item) => item.points);
    const maxTime = Math.ceil(
      Math.max(...allPoints.map((point) => point.time)) / 500
    ) * 500;
    const minTemperature =
      Math.floor(Math.min(...allPoints.map((point) => point.temperature)) / 5) *
      5;
    const maxTemperature =
      Math.ceil(Math.max(...allPoints.map((point) => point.temperature)) / 5) *
      5;
    const xScale = (time) => margin.left + (time / maxTime) * plotWidth;
    const yScale = (temperature) =>
      margin.top +
      ((maxTemperature - temperature) / (maxTemperature - minTemperature)) *
        plotHeight;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#07131d";
    ctx.fillRect(0, 0, width, height);
    ctx.font =
      '400 12px "Cormorant Garamond", "Noto Serif SC", "Songti SC", "SimSun", serif';
    ctx.lineWidth = 1;

    for (let temperature = minTemperature; temperature <= maxTemperature; temperature += 5) {
      const y = yScale(temperature);
      ctx.strokeStyle =
        temperature === 0 ? "rgba(188,215,224,.28)" : "rgba(156,185,195,.12)";
      ctx.beginPath();
      ctx.moveTo(margin.left, y);
      ctx.lineTo(width - margin.right, y);
      ctx.stroke();
      ctx.fillStyle = "#80959e";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(String(temperature), margin.left - 10, y);
    }

    for (let time = 0; time <= maxTime; time += 500) {
      const x = xScale(time);
      ctx.strokeStyle = "rgba(156,185,195,.1)";
      ctx.beginPath();
      ctx.moveTo(x, margin.top);
      ctx.lineTo(x, height - margin.bottom);
      ctx.stroke();
      ctx.fillStyle = "#80959e";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(String(time), x, height - margin.bottom + 10);
    }

    ctx.fillStyle = "#9eb0b8";
    ctx.textAlign = "center";
    ctx.fillText("时间（s）", margin.left + plotWidth / 2, height - 14);
    ctx.save();
    ctx.translate(14, margin.top + plotHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("可乐温度（°C）", 0, 0);
    ctx.restore();

    series.forEach((item) => {
      ctx.beginPath();
      item.points.forEach((point, index) => {
        const x = xScale(point.time);
        const y = yScale(point.temperature);
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 1.8;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.stroke();
    });
  }

  async function loadData() {
    try {
      loaded = await Promise.all(
        datasets.map(async (item) => {
          const response = await fetch(new URL(item.file, document.baseURI));
          if (!response.ok) throw new Error(`Unable to load ${item.file}`);
          const points = parseCsv(await response.text());
          if (!points.length) throw new Error(`No data in ${item.file}`);
          return {
            ...item,
            points,
            metrics: summarize(points),
          };
        })
      );
      renderMetrics(loaded);
      status.textContent =
        "数据来源：三组正式实验 CSV。曲线直接连接原始采样点，未作平滑或插值。";
      status.classList.remove("is-error");
      drawChart(loaded);
    } catch (error) {
      status.textContent =
        "正式实验数据加载失败，请检查 CSV 文件路径和部署资源。";
      status.classList.add("is-error");
      console.error(error);
    }
  }

  let frame = null;
  function scheduleDraw() {
    if (!loaded || root.hidden || !root.offsetParent) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => drawChart(loaded));
  }

  new MutationObserver(scheduleDraw).observe(root, {
    attributes: true,
    attributeFilter: ["hidden"],
  });
  window.addEventListener("resize", scheduleDraw, { passive: true });
  loadData();
})();
