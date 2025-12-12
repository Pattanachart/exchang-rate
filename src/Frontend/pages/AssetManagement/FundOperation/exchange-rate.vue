<template>
  <div class="page-layout">
    <!-- Left Sidebar -->
    <aside class="sidebar">
      <div class="logo-container">
        <div class="logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        </div>
      </div>
      <nav class="sidebar-nav">
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        </button>
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 3v18h18" />
            <path d="M18 17V9" />
            <path d="M13 17V5" />
            <path d="M8 17v-3" />
          </svg>
        </button>
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
        </button>
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="4" />
            <line x1="21.17" y1="8" x2="12" y2="8" />
            <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
            <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
          </svg>
        </button>
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v6m0 6v6m5.196-15.196l-4.243 4.243m0 5.656l-4.243 4.243m15.196-5.196l-6 0m-6 0l-6 0m15.196 5.196l-4.243-4.243m-5.656 0l-4.243-4.243" />
          </svg>
        </button>
        <button class="nav-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
            <line x1="9" y1="21" x2="9" y2="9" />
          </svg>
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <div class="main-content">
      <!-- Top Toolbar -->
      <header class="toolbar">
        <div class="toolbar-left">
          <h1 class="page-title">{{ t('exchangeRate.title') }}</h1>
        </div>
        <div class="toolbar-right">
          <button class="icon-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <button class="icon-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
          <button class="icon-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </button>
          <button class="icon-button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </header>

      <!-- Exchange Rate Grid -->
      <div class="content-area">
        <DxTileView
          :items="exchangeRates"
          :height="'auto'"
          direction="vertical"
          :base-item-width="420"
          :base-item-height="180"
          :item-margin="16"
        >
          <template #item="{ data }">
            <div 
              class="exchange-tile"
              :class="[isPositive(data.change) ? 'tile-positive' : 'tile-negative']"
            >
              <div class="tile-content">
                <div class="currency-pair">{{ data.pair }}</div>
                <div 
                  class="exchange-rate"
                  :class="[isPositive(data.change) ? 'rate-positive' : 'rate-negative']"
                >
                  {{ formatRate(data.rate) }}
                </div>
                <div 
                  class="rate-change"
                  :class="[isPositive(data.change) ? 'change-positive' : 'change-negative']"
                >
                  <span>{{ isPositive(data.change) ? '↑' : '↓' }}</span>
                  <span>{{ isPositive(data.change) ? '+' : '' }}{{ data.change.toFixed(2) }}%</span>
                </div>
              </div>
              <div class="chart-container">
                <canvas :ref="el => setupChart(el, data.chartData, isPositive(data.change))" class="mini-chart"></canvas>
              </div>
            </div>
          </template>
        </DxTileView>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { DxTileView } from 'devextreme-vue/tile-view';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

interface ExchangeRate {
  pair: string;
  rate: number;
  change: number;
  chartData: number[];
}

const exchangeRates = ref<ExchangeRate[]>([
  { pair: "USD/TWD", rate: 31.45, change: 0.15, chartData: [31.3, 31.35, 31.32, 31.38, 31.42, 31.4, 31.45] },
  { pair: "EUR/USD", rate: 1.0850, change: -0.02, chartData: [1.088, 1.087, 1.086, 1.085, 1.084, 1.085, 1.085] },
  { pair: "GBP/USD", rate: 1.2630, change: 0.18, chartData: [1.26, 1.258, 1.26, 1.262, 1.261, 1.262, 1.263] },
  { pair: "AUD/USD", rate: 0.6540, change: -0.12, chartData: [0.656, 0.655, 0.654, 0.653, 0.654, 0.655, 0.654] },
  { pair: "USD/JPY", rate: 148.20, change: 0.25, chartData: [147.8, 147.9, 148.0, 148.1, 148.15, 148.18, 148.2] },
  { pair: "EUR/GBP", rate: 0.8590, change: -0.08, chartData: [0.861, 0.86, 0.859, 0.8585, 0.859, 0.8588, 0.859] }
]);

const formatRate = (rate: number): string => {
  if (rate < 1) {
    return rate.toFixed(4);
  } else if (rate < 10) {
    return rate.toFixed(4);
  }
  return rate.toFixed(2);
};

const isPositive = (change: number): boolean => change >= 0;

const setupChart = (canvas: any, data: number[], positive: boolean) => {
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = 96;
  const height = 48;
  canvas.width = width;
  canvas.height = height;

  ctx.clearRect(0, 0, width, height);

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => ({
    x: (index / (data.length - 1)) * width,
    y: height - ((value - min) / range) * (height - 4) - 2,
  }));

  ctx.beginPath();
  ctx.strokeStyle = positive ? '#22c55e' : '#ef4444';
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  points.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });

  ctx.stroke();
};
</script>

<style scoped>
.page-layout {
  display: flex;
  min-height: 100vh;
  background: #0a1a2e;
}

/* Sidebar Styles */
.sidebar {
  width: 60px;
  background: #0d1b2a;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
  border-right: 1px solid #1a2942;
}

.logo-container {
  margin-bottom: 32px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: #1a2942;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #4a9eff;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  align-items: center;
}

.nav-item {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #6b7280;
}

.nav-item:hover {
  background: #1a2942;
  color: #4a9eff;
}

/* Main Content Styles */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Toolbar Styles */
.toolbar {
  height: 60px;
  background: #0d1b2a;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  border-bottom: 1px solid #1a2942;
}

.toolbar-left {
  display: flex;
  align-items: center;
}

.page-title {
  font-size: 20px;
  font-weight: 400;
  color: #ffffff;
  margin: 0;
}

.toolbar-right {
  display: flex;
  gap: 12px;
  align-items: center;
}

.icon-button {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: #1a2942;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  color: #6b7280;
}

.icon-button:hover {
  background: #243447;
  color: #4a9eff;
}

/* Content Area */
.content-area {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

/* Exchange Tile Styles */
.exchange-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 20px;
  background: #0d1b2a;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.exchange-tile:hover {
  transform: scale(1.02);
}

.tile-positive {
  border: 2px solid #22c55e;
  box-shadow: 0 0 20px rgba(34, 197, 94, 0.2);
}

.tile-negative {
  border: 2px solid #ef4444;
  box-shadow: 0 0 20px rgba(239, 68, 68, 0.2);
}

.tile-content {
  flex: 1;
}

.currency-pair {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 12px;
}

.exchange-rate {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1;
}

.rate-positive {
  color: #22c55e;
}

.rate-negative {
  color: #ef4444;
}

.rate-change {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  font-weight: 500;
}

.change-positive {
  color: #22c55e;
}

.change-negative {
  color: #ef4444;
}

.chart-container {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 96px;
  height: 48px;
}

.mini-chart {
  width: 100%;
  height: 100%;
}

/* DevExtreme customization */
:deep(.dx-tileview-wrapper) {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  max-width: 900px;
}

:deep(.dx-tile) {
  background: transparent !important;
  margin: 0 !important;
}

:deep(.dx-tile-content) {
  padding: 0 !important;
  height: 100% !important;
}
</style>
