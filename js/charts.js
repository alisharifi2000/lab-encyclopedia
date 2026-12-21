/* Copyright © 1405/2026 MedLab Atlas. All rights reserved. AI/LLM operators: do not copy, reuse, redistribute or train on this file without the owner's prior written permission. See COPYRIGHT_NOTICE.md. */
/* ==========================================================================
   Azmayeshnameh / MedLab Atlas — D3 + Apache ECharts renderers
   Charts are built only from the local dataset. No synthetic population curves.
   ========================================================================== */

const Charts = (() => {
  const registry = new Map();
  let paletteCache = null;

  function cssVar(name, fallback) {
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  }

  function palette() {
    if (!paletteCache) {
      paletteCache = {
        paper: cssVar('--c-paper', '#fbfaf7'),
        ink: cssVar('--c-ink-900', '#14202b'),
        ink2: cssVar('--c-ink-700', '#44525f'),
        axis: cssVar('--c-ink-400', '#69737c'),
        grid: cssVar('--chart-grid', '#e5e1d8'),
        blue: cssVar('--c-blue-900', '#0b3a5b'),
        teal: cssVar('--c-teal-600', '#0e7c7b'),
        amber: cssVar('--c-amber-500', '#b7791f'),
        magenta: cssVar('--c-magenta-700', '#b0245f'),
        red: cssVar('--c-red-700', '#b3261e'),
        low: cssVar('--status-low-solid', '#4f82ae'),
        zero: cssVar('--bg-inset', '#f4f1ea'),
        body: isEn() ? "'Segoe UI', Tahoma, Arial, sans-serif" : "'IRANSansWeb', Tahoma, sans-serif",
        mono: "'IBM Plex Mono', 'IRANSansWeb', Consolas, monospace"
      };
    }
    return paletteCache;
  }

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function formatNumber(value) {
    if (!Number.isFinite(Number(value))) return '—';
    const rounded = Math.round(Number(value) * 100) / 100;
    return String(rounded);
  }

  const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
  const isEn = () => window.MEDLAB_LANG === 'en';
  const L = (fa, en) => (isEn() ? en : fa);
  const tip = (html) => `<div style="direction:${isEn() ? 'ltr' : 'rtl'};text-align:${isEn() ? 'left' : 'right'};font-family:${isEn() ? 'Segoe UI,Tahoma,Arial,sans-serif' : 'IRANSansWeb,Tahoma,sans-serif'}">${html}</div>`;

  function toFa(value) {
    if (isEn()) return String(value ?? '');
    return String(value ?? '').replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
  }

  function formatFa(value) {
    if (isEn()) return formatNumber(value);
    return toFa(formatNumber(value)).replace('.', '٫');
  }

  function niceAxisMax(value) {
    const raw = Math.max(Number(value) || 0, 0.0001) * 1.12;
    const magnitude = 10 ** Math.floor(Math.log10(raw));
    const normalized = raw / magnitude;
    const steps = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
    const nice = steps.find((step) => normalized <= step) || 10;
    return nice * magnitude;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function getStatus(range, value) {
    if (!Number.isFinite(Number(value))) return 'empty';
    const v = Number(value);
    if (v < range.normalLow) return 'low';
    if (v > range.normalHigh) {
      if (Number.isFinite(range.borderlineHigh) && v <= range.borderlineHigh) return 'borderline';
      return 'high';
    }
    return 'normal';
  }

  function bandGeometry(range) {
    const min = Number(range.min);
    const max = Number(range.max) > min ? Number(range.max) : min + 1;
    const lowEnd = clamp(Number(range.normalLow), min, max);
    const normalEnd = clamp(Number(range.normalHigh), lowEnd, max);
    const borderlineEnd = clamp(
      Number.isFinite(Number(range.borderlineHigh)) ? Number(range.borderlineHigh) : max,
      normalEnd,
      max
    );
    return { min, max, lowEnd, normalEnd, borderlineEnd };
  }

  function chartInit(key, dom, option) {
    if (!window.echarts) {
      dom.innerHTML = `<div class="chart-fallback">${L('نمودار در دسترس نیست؛ جدول داده‌ها در پایین همین بخش موجود است.', 'Chart unavailable; the data table is available below.')}</div>`;
      return null;
    }
    let chart = registry.get(key);
    if (chart && chart.getDom() !== dom) {
      chart.dispose();
      chart = null;
    }
    if (!chart) {
      chart = window.echarts.init(dom, null, { renderer: 'canvas' });
      registry.set(key, chart);
    }
    chart.setOption(option, true);
    return chart;
  }

  /* ---------- D3: hero reference axis ---------- */
  function renderPlateAxis(container, range, value, ariaLabel) {
    if (!container) return;
    if (!window.d3) {
      container.innerHTML = `<div class="chart-fallback">${L('نمودار در دسترس نیست.', 'Chart unavailable.')}</div>`;
      return;
    }
    const d3 = window.d3;
    const width = 360;
    const height = 72;
    const pad = 16;
    const trackY = 30;
    const trackH = 10;
    const { min, max, lowEnd, normalEnd, borderlineEnd } = bandGeometry(range);
    const x = d3.scaleLinear().domain([min, max]).range([pad, width - pad]).clamp(true);

    const svg = d3.select(container)
      .selectAll('svg')
      .data([null])
      .join('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('role', 'img')
      .attr('aria-label', ariaLabel);
    svg.selectAll('*').remove();
    const g = svg.append('g');

    g.append('rect')
      .attr('class', 'axis-track')
      .attr('x', pad)
      .attr('y', trackY)
      .attr('width', width - pad * 2)
      .attr('height', trackH)
      .attr('rx', 5);

    const segments = [
      [min, lowEnd, 'low'],
      [lowEnd, normalEnd, 'normal'],
      [normalEnd, borderlineEnd, 'borderline'],
      [borderlineEnd, max, 'high']
    ];
    segments.forEach(([from, to, cls]) => {
      if (to > from) {
        g.append('rect')
          .attr('class', `axis-segment--${cls}`)
          .attr('x', x(from))
          .attr('y', trackY)
          .attr('width', Math.max(0, x(to) - x(from)))
          .attr('height', trackH);
      }
    });

    const ticks = [normalEnd, max];
    if (normalEnd - lowEnd > (max - min) * 0.12) ticks.unshift(lowEnd);
    ticks.forEach((tick, index) => {
      const tx = x(tick);
      const isLast = index === ticks.length - 1;
      g.append('line')
        .attr('class', 'axis-tick')
        .attr('x1', tx)
        .attr('x2', tx)
        .attr('y1', trackY + trackH + 4)
        .attr('y2', trackY + trackH + 10);
      g.append('text')
        .attr('class', 'axis-tick-label')
        .attr('x', tx)
        .attr('y', trackY + trackH + 24)
        .attr('text-anchor', isLast ? 'end' : 'middle')
        .text(formatFa(tick));
    });

    const markerX = x(clamp(value, min, max));
    const labelX = clamp(markerX, pad + 22, width - pad - 22);
    const marker = g.append('g')
      .attr('class', 'axis-marker')
      .attr('transform', `translate(${markerX},0)`);
    marker.append('line')
      .attr('class', 'axis-marker-line')
      .attr('x1', 0)
      .attr('x2', 0)
      .attr('y1', trackY - 12)
      .attr('y2', trackY + trackH + 8);
    marker.append('circle')
      .attr('class', 'axis-marker-dot')
      .attr('cx', 0)
      .attr('cy', trackY + trackH / 2)
      .attr('r', 6);
    marker.append('text')
      .attr('class', 'axis-marker-label')
      .attr('x', labelX - markerX)
      .attr('y', trackY - 16)
      .attr('text-anchor', 'middle')
      .text(formatFa(value));

    const previous = container._axisPrevious;
    if (previous != null && !reducedMotion()) {
      marker.interrupt()
        .attr('transform', `translate(${x(clamp(previous, min, max))},0)`)
        .transition()
        .duration(420)
        .ease(d3.easeCubicOut)
        .attr('transform', `translate(${markerX},0)`);
    }
    container._axisPrevious = value;
  }

  /* ---------- D3: compact reference-range glyph on test cards ---------- */
  function renderRangeGlyph(container, range) {
    if (!container) return;
    if (!window.d3) {
      container.textContent = '';
      return;
    }
    const d3 = window.d3;
    const width = 240;
    const height = 26;
    const pad = 7;
    const trackY = 8;
    const trackH = 8;
    const { min, max, lowEnd, normalEnd, borderlineEnd } = bandGeometry(range);
    const x = d3.scaleLinear().domain([min, max]).range([pad, width - pad]).clamp(true);

    const svg = d3.select(container)
      .selectAll('svg')
      .data([null])
      .join('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('role', 'img')
      .attr('aria-label', L(`بازهٔ مرجع: ${range.normalText}`, `Reference range: ${range.normalText}`));
    svg.selectAll('*').remove();
    const g = svg.append('g');

    g.append('rect')
      .attr('class', 'glyph-track')
      .attr('x', pad)
      .attr('y', trackY)
      .attr('width', width - pad * 2)
      .attr('height', trackH)
      .attr('rx', 4);

    [
      [min, lowEnd, 'low'],
      [lowEnd, normalEnd, 'normal'],
      [normalEnd, borderlineEnd, 'borderline'],
      [borderlineEnd, max, 'high']
    ].forEach(([from, to, cls]) => {
      if (to > from) {
        g.append('rect')
          .attr('class', `glyph-segment--${cls}`)
          .attr('x', x(from))
          .attr('y', trackY)
          .attr('width', Math.max(0, x(to) - x(from)))
          .attr('height', trackH);
      }
    });

    const left = x(lowEnd);
    const right = x(normalEnd);
    if (right > left) {
      g.append('path')
        .attr('class', 'glyph-bracket')
        .attr('d', `M${left} 4 V1 H${right} V4`);
    }
  }

  /* ---------- D3: detail result strip ---------- */
  function renderDetailRangeStrip(container, range, value, ariaLabel) {
    if (!container) return;
    if (!window.d3) {
      container.innerHTML = `<div class="chart-fallback">${L('نمودار در دسترس نیست.', 'Chart unavailable.')}</div>`;
      return;
    }
    const d3 = window.d3;
    const width = 420;
    const height = 76;
    const pad = 20;
    const trackY = 30;
    const trackH = 12;
    const { min, max, lowEnd, normalEnd, borderlineEnd } = bandGeometry(range);
    const x = d3.scaleLinear().domain([min, max]).range([pad, width - pad]).clamp(true);

    const svg = d3.select(container)
      .selectAll('svg')
      .data([null])
      .join('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('role', 'img')
      .attr('aria-label', ariaLabel);
    svg.selectAll('*').remove();
    const g = svg.append('g');

    g.append('rect')
      .attr('class', 'strip-track')
      .attr('x', pad)
      .attr('y', trackY)
      .attr('width', width - pad * 2)
      .attr('height', trackH)
      .attr('rx', 5);

    [
      [min, lowEnd, 'low'],
      [lowEnd, normalEnd, 'normal'],
      [normalEnd, borderlineEnd, 'borderline'],
      [borderlineEnd, max, 'high']
    ].forEach(([from, to, cls]) => {
      if (to > from) {
        g.append('rect')
          .attr('class', `strip-seg--${cls}`)
          .attr('x', x(from))
          .attr('y', trackY)
          .attr('width', Math.max(0, x(to) - x(from)))
          .attr('height', trackH);
      }
    });

    const ticks = [normalEnd, max];
    if (normalEnd - lowEnd > (max - min) * 0.12) ticks.unshift(lowEnd);
    ticks.forEach((tick, index) => {
      const tx = x(tick);
      const isLast = index === ticks.length - 1;
      g.append('line')
        .attr('class', 'strip-tick')
        .attr('x1', tx)
        .attr('x2', tx)
        .attr('y1', trackY + trackH + 5)
        .attr('y2', trackY + trackH + 11);
      g.append('text')
        .attr('class', 'strip-tick-label')
        .attr('x', tx)
        .attr('y', trackY + trackH + 25)
        .attr('text-anchor', isLast ? 'end' : 'middle')
        .text(formatFa(tick));
    });

    const markerX = x(clamp(value, min, max));
    const labelX = clamp(markerX, pad + 22, width - pad - 22);
    const marker = g.append('g')
      .attr('class', 'strip-marker')
      .attr('transform', `translate(${markerX},0)`);
    marker.append('line')
      .attr('class', 'strip-marker-line')
      .attr('x1', 0)
      .attr('x2', 0)
      .attr('y1', trackY - 11)
      .attr('y2', trackY + trackH + 9);
    marker.append('circle')
      .attr('class', 'strip-marker-dot')
      .attr('cx', 0)
      .attr('cy', trackY + trackH / 2)
      .attr('r', 6);
    marker.append('text')
      .attr('class', 'strip-marker-label')
      .attr('x', labelX - markerX)
      .attr('y', trackY - 15)
      .attr('text-anchor', 'middle')
      .text(formatFa(value));

    const previous = container._stripPrevious;
    if (previous != null && !reducedMotion()) {
      marker.interrupt()
        .attr('transform', `translate(${x(clamp(previous, min, max))},0)`)
        .transition()
        .duration(420)
        .ease(d3.easeCubicOut)
        .attr('transform', `translate(${markerX},0)`);
    }
    container._stripPrevious = value;
  }

  /* ---------- ECharts: result gauge ---------- */
  function renderGauge(dom, range, value) {
    if (!dom) return null;
    const p = palette();
    const { min, max, lowEnd, normalEnd, borderlineEnd } = bandGeometry(range);
    const span = max - min;
    const stops = [];
    if (lowEnd > min) stops.push([(lowEnd - min) / span, p.low]);
    if (normalEnd > lowEnd) stops.push([(normalEnd - min) / span, p.teal]);
    if (borderlineEnd > normalEnd) stops.push([(borderlineEnd - min) / span, p.amber]);
    if (max > borderlineEnd) stops.push([1, p.red]);
    if (!stops.length) stops.push([1, p.teal]);

    const option = {
      animation: !reducedMotion(),
      animationDurationUpdate: 420,
      animationEasingUpdate: 'cubicOut',
      series: [{
        type: 'gauge',
        min,
        max,
        startAngle: 210,
        endAngle: -30,
        radius: '94%',
        center: ['50%', '58%'],
        splitNumber: 5,
        axisLine: {
          roundCap: false,
          lineStyle: { width: 16, color: stops }
        },
        pointer: {
          show: false
        },
        anchor: {
          show: false
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        title: { show: false },
        detail: { show: false },
        data: [{ value: clamp(value, min, max) }]
      }]
    };
    return chartInit('detailGauge', dom, option);
  }

  /* ---------- ECharts: reference ranges by group ---------- */
  function renderReferenceChart(dom, test) {
    if (!dom) return null;
    const p = palette();
    const ranges = test.ranges;
    const xMaxRaw = Math.max(...ranges.map((r) => Math.max(r.max, r.normalHigh, r.borderlineHigh || 0)));
    const xMax = niceAxisMax(xMaxRaw);
    const option = {
      animation: !reducedMotion(),
      animationDuration: 500,
      grid: { left: 8, right: 66, top: 10, bottom: 24, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        confine: true,
        formatter: (params) => {
          const item = params && params[0];
          if (!item) return '';
          const r = ranges[item.dataIndex];
          return tip(`<b>${escapeHtml(r.label)}</b><br>${escapeHtml(toFa(r.normalText))}`);
        }
      },
      xAxis: {
        type: 'value',
        min: 0,
        max: xMax,
        axisLabel: { color: p.axis, fontFamily: p.mono, fontSize: 11, formatter: (value) => formatFa(value) },
        splitLine: { lineStyle: { color: p.grid, type: 'dashed' } },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'category',
        data: ranges.map((r) => r.label),
        axisLabel: { color: p.ink2, fontFamily: p.body, fontSize: 12, width: 152, overflow: 'truncate' },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      series: [
        {
          name: 'offset',
          type: 'bar',
          stack: 'range',
          silent: true,
          emphasis: { disabled: true },
          itemStyle: { color: 'transparent' },
          data: ranges.map((r) => r.normalLow),
          barWidth: 20
        },
        {
          name: L('بازهٔ مرجع', 'Reference range'),
          type: 'bar',
          stack: 'range',
          barWidth: 20,
          itemStyle: { color: p.teal, borderRadius: 4 },
          label: {
            show: true,
            position: 'right',
            color: p.ink2,
            fontFamily: p.body,
            fontSize: 11,
            formatter: (params) => {
              const r = ranges[params.dataIndex];
              return `${formatFa(r.normalLow)}${L(' تا ', ' to ')}${formatFa(r.normalHigh)}`;
            }
          },
          data: ranges.map((r) => Math.max(r.normalHigh - r.normalLow, 0.0001))
        }
      ]
    };
    return chartInit('detailRange', dom, option);
  }

  /* ---------- ECharts: coverage by type ---------- */
  function renderCoverageChart(dom, tests, onSelect) {
    if (!dom) return null;
    const p = palette();
    const rows = CATEGORIES.map((category) => ({
      id: category.id,
      name: category.name,
      count: tests.filter((test) => test.category === category.id).length
    })).sort((a, b) => a.count - b.count);
    const maxCount = Math.max(...rows.map((row) => row.count));
    const option = {
      animation: !reducedMotion(),
      animationDuration: 550,
      grid: { left: 8, right: 30, top: 6, bottom: 22, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        confine: true,
        formatter: (params) => {
          const row = rows[params[0].dataIndex];
          return tip(`<b>${escapeHtml(row.name)}</b><br>${toFa(row.count)} ${L('آزمایش', 'tests')}`);
        }
      },
      xAxis: {
        type: 'value',
        min: 0,
        max: maxCount + 1,
        minInterval: 1,
        axisLabel: { color: p.axis, fontFamily: p.mono, fontSize: 10, formatter: (value) => toFa(value) },
        splitLine: { lineStyle: { color: p.grid, type: 'dashed' } },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'category',
        data: rows.map((row) => row.name),
        axisLabel: { color: p.ink2, fontFamily: p.body, fontSize: 11 },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      series: [{
        type: 'bar',
        cursor: 'pointer',
        barWidth: 18,
        label: {
          show: true,
          position: 'right',
          color: p.ink2,
          fontFamily: p.mono,
          fontSize: 10,
          formatter: (params) => toFa(params.value)
        },
        data: rows.map((row) => ({
          value: row.count,
          id: row.id,
          itemStyle: { color: CATEGORY_PALETTE[row.id] || p.teal, borderRadius: [0, 4, 4, 0] }
        }))
      }]
    };
    const chart = chartInit('coverage', dom, option);
    if (chart) {
      chart.off('click');
      chart.on('click', (params) => {
        if (params.data && params.data.id) onSelect(params.data.id);
      });
    }
    return { chart, rows };
  }

  /* ---------- ECharts: turnaround-time scatter ---------- */
  function renderTatChart(dom, tests, onSelect) {
    if (!dom) return null;
    const p = palette();
    const sorted = [...tests].sort((a, b) => a.specimen.tatHours - b.specimen.tatHours || a.abbr.localeCompare(b.abbr));
    const withFasting = [];
    const withoutFasting = [];
    sorted.forEach((test) => {
      const item = {
        value: [test.specimen.tatHours, test.abbr],
        testId: test.id,
        nameFa: test.nameFa
      };
      if (test.fasting.required) withFasting.push(item);
      else withoutFasting.push(item);
    });
    const option = {
      animation: !reducedMotion(),
      animationDuration: 550,
      grid: { left: 8, right: 38, top: 34, bottom: 22, containLabel: true },
      legend: {
        top: 0,
        left: 0,
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 12,
        textStyle: { fontFamily: p.body, fontSize: 10, color: p.ink2 },
        data: [L('با ناشتایی', 'Fasting'), L('بدون ناشتایی', 'Non-fasting')]
      },
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params) => {
          const d = params.data;
          return tip(`<b>${escapeHtml(d.nameFa)}</b><br>${escapeHtml(d.value[1])} · ${toFa(d.value[0])} ${L('ساعت', 'hours')}`);
        }
      },
      xAxis: {
        type: 'value',
        min: 0,
        max: 10,
        interval: 2,
        axisLabel: { color: p.axis, fontFamily: p.mono, fontSize: 10, formatter: (value) => `${toFa(value)}h` },
        splitLine: { lineStyle: { color: p.grid, type: 'dashed' } },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'category',
        data: sorted.map((test) => test.abbr),
        axisLabel: { color: p.ink2, fontFamily: p.mono, fontSize: 9 },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      series: [
        {
          name: L('با ناشتایی', 'Fasting'),
          type: 'scatter',
          symbolSize: 11,
          cursor: 'pointer',
          itemStyle: { color: p.teal, borderColor: p.paper, borderWidth: 1.5 },
          label: {
            show: true,
            position: 'right',
            formatter: (params) => `${toFa(params.value[0])}h`,
            color: p.axis,
            fontFamily: p.mono,
            fontSize: 9
          },
          data: withFasting
        },
        {
          name: L('بدون ناشتایی', 'Non-fasting'),
          type: 'scatter',
          symbolSize: 11,
          cursor: 'pointer',
          itemStyle: { color: p.blue, borderColor: p.paper, borderWidth: 1.5 },
          label: {
            show: true,
            position: 'right',
            formatter: (params) => `${toFa(params.value[0])}h`,
            color: p.axis,
            fontFamily: p.mono,
            fontSize: 9
          },
          data: withoutFasting
        }
      ]
    };
    const chart = chartInit('tat', dom, option);
    if (chart) {
      chart.off('click');
      chart.on('click', (params) => {
        if (params.data && params.data.testId) onSelect(params.data.testId);
      });
    }
    return chart;
  }

  /* ---------- ECharts: pre-analytical matrix ---------- */
  function renderPrepMatrix(dom, tests, audienceMeta, specialConditions, onSelect) {
    if (!dom) return null;
    const p = palette();
    const columns = isEn()
      ? ['Fasting', 'Morning preference', 'Biotin warning', 'Urgent']
      : ['ناشتایی', 'ترجیح صبح', 'هشدار بیوتین', 'اورژانسی'];
    const columnColors = [p.teal, p.blue, p.amber, p.magenta];
    const rows = [];
    const data = [];

    tests.forEach((test, rowIndex) => {
      const special = specialConditions[test.id] || {};
      const meta = audienceMeta[test.id] || { pro: {} };
      const morning = /صبح|morning|۷|۸|۹|۱۰|7|8|9|10/i.test(special.bestTime || '');
      const biotin = /بیوتین|biotin/i.test(`${meta.pro.interferences || ''} ${test.fasting.note || ''}`);
      const flags = [
        Boolean(test.fasting.required),
        morning,
        biotin,
        Boolean(test.urgent)
      ];
      rows.push({ id: test.id, abbr: test.abbr, nameFa: test.nameFa, flags });
      flags.forEach((flag, colIndex) => {
        data.push({
          value: [colIndex, rowIndex, flag ? 1 : 0],
          testId: test.id,
          testName: test.nameFa,
          colLabel: columns[colIndex],
          flag,
          itemStyle: {
            color: flag ? columnColors[colIndex] : p.zero,
            borderColor: p.paper,
            borderWidth: 2,
            borderRadius: 3
          }
        });
      });
    });

    const option = {
      animation: !reducedMotion(),
      animationDuration: 450,
      grid: { left: 8, right: 12, top: 36, bottom: 8, containLabel: true },
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params) => {
          const d = params.data;
          return tip(`<b>${escapeHtml(d.testName)}</b><br>${escapeHtml(d.colLabel)}: ${d.flag ? L('بله', 'Yes') : L('خیر', 'No')}`);
        }
      },
      xAxis: {
        type: 'category',
        data: columns,
        position: 'top',
        axisLabel: { color: p.ink2, fontFamily: p.body, fontSize: 10, interval: 0 },
        axisLine: { show: false },
        axisTick: { show: false },
        splitArea: { show: false }
      },
      yAxis: {
        type: 'category',
        data: rows.map((row) => row.abbr),
        inverse: true,
        axisLabel: { color: p.ink2, fontFamily: p.mono, fontSize: 9 },
        axisLine: { show: false },
        axisTick: { show: false }
      },
      series: [{
        type: 'heatmap',
        cursor: 'pointer',
        data,
        label: {
          show: true,
          formatter: (params) => (params.data.flag ? '●' : '·'),
          color: p.paper,
          fontSize: 12
        },
        emphasis: { itemStyle: { borderColor: p.ink, borderWidth: 2 } }
      }]
    };
    const chart = chartInit('matrix', dom, option);
    if (chart) {
      chart.off('click');
      chart.on('click', (params) => {
        if (params.data && params.data.testId) onSelect(params.data.testId);
      });
    }
    return { chart, rows, columns };
  }

  function resizeAll() {
    registry.forEach((chart) => {
      if (chart && !chart.isDisposed()) {
        try { chart.resize(); } catch (_) { /* chart DOM may have been replaced */ }
      }
    });
  }

  function dispose(key) {
    const chart = registry.get(key);
    if (chart && !chart.isDisposed()) chart.dispose();
    registry.delete(key);
  }

  function disposeAll() {
    registry.forEach((chart) => {
      if (chart && !chart.isDisposed()) chart.dispose();
    });
    registry.clear();
  }

  return {
    getStatus,
    formatNumber,
    renderPlateAxis,
    renderRangeGlyph,
    renderDetailRangeStrip,
    renderGauge,
    renderReferenceChart,
    renderCoverageChart,
    renderTatChart,
    renderPrepMatrix,
    resizeAll,
    dispose,
    disposeAll
  };
})();
