/**
 * CRIMEX — Crime Prediction Intelligence System
 * AngularJS 1.8 Application with Leaflet + Chart.js
 */

'use strict';

/* =====================================================
   MODULE DEFINITION
   ===================================================== */
const app = angular.module('crimePredictionApp', []);

/* =====================================================
   MAIN CONTROLLER
   ===================================================== */
app.controller('DashboardController', ['$scope', '$interval', '$timeout',
  function ($scope, $interval, $timeout) {

  /* -------- MATH helper for ng-expressions -------- */
  $scope.Math = Math;

  /* -------- INITIAL STATE -------- */
  $scope.currentView      = 'dashboard';
  $scope.sidebarCollapsed = false;
  $scope.showNotifications= false;
  $scope.showEmergencyModal = false;
  $scope.threatLevel      = 'ELEVATED';
  $scope.riskScore        = 72;
  $scope.riskLevel        = 'HIGH';
  $scope.mapLayer         = 'heatmap';
  $scope.heatmapTimeRange = '24h';
  $scope.crimeTimeFilter  = 'today';
  $scope.incidentSearch   = '';
  $scope.incidentFilter   = '';
  $scope.suspectSearch    = '';

  $scope.settings = {
    overlayIntensity: 70,
    scanlines:        true,
    animSpeed:        'normal',
    soundAlerts:      true,
    criticalOnly:     false,
    refreshInterval:  30,
    predModel:        'ensemble',
    confidence:       82
  };

  /* -------- CLOCK -------- */
  function updateClock() {
    const now = new Date();
    $scope.currentTime = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    $scope.currentDate = now.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase();
  }
  updateClock();
  $interval(updateClock, 1000);

  /* -------- KPI DATA -------- */
  $scope.kpiCards = [
    { label: 'Active Incidents',   value: 24,   trend:  12, type: 'critical', icon: 'fa-triangle-exclamation' },
    { label: 'Crimes Today',       value: 148,  trend:   8, type: 'warning',  icon: 'fa-skull-crossbones' },
    { label: 'Arrests This Week',  value: 37,   trend: -15, type: 'success',  icon: 'fa-handcuffs' },
    { label: 'Units Deployed',     value: 12,   trend:   0, type: 'info',     icon: 'fa-car-side' }
  ];

  /* -------- RISK ZONES -------- */
  $scope.riskZones = [
    { name: 'Downtown',   risk: 88, color: '#d90429' },
    { name: 'Eastside',   risk: 74, color: '#ff6b00' },
    { name: 'Northgate',  risk: 55, color: '#ffd60a' },
    { name: 'Westwood',   risk: 34, color: '#06d6a0' },
    { name: 'Southpark',  risk: 45, color: '#ffd60a' }
  ];

  /* -------- CRIME TYPES -------- */
  $scope.crimeTypes = [
    { name: 'Assault',      pct: 28, color: '#d90429', active: true  },
    { name: 'Robbery',      pct: 22, color: '#ff6b00', active: true  },
    { name: 'Burglary',     pct: 18, color: '#ffd60a', active: true  },
    { name: 'Auto Theft',   pct: 15, color: '#a855f7', active: true  },
    { name: 'Vandalism',    pct: 10, color: '#0085ff', active: true  },
    { name: 'Other',        pct:  7, color: '#06d6a0', active: true  }
  ];

  /* -------- HOTSPOTS -------- */
  $scope.hotspots = [
    { name: '5th & Main St',       probability: 92, color: '#d90429' },
    { name: 'Harbor District',     probability: 84, color: '#d90429' },
    { name: 'Central Station Area',probability: 77, color: '#ff6b00' },
    { name: 'East Commerce Zone',  probability: 68, color: '#ff6b00' },
    { name: 'Riverside Park',      probability: 58, color: '#ffd60a' }
  ];

  /* -------- INCIDENTS -------- */
  const incidentPool = [
    { id: 'INC-4491', type: 'Armed Robbery',    location: '5th & Main St',       time: '19:12', severity: 'CRITICAL', status: 'ACTIVE',      officer: 'Unit 7',  icon: 'fa-gun' },
    { id: 'INC-4490', type: 'Assault',          location: 'Harbor Blvd, W12',    time: '18:55', severity: 'HIGH',     status: 'RESPONDING',  officer: 'Unit 3',  icon: 'fa-person-falling-burst' },
    { id: 'INC-4489', type: 'Vehicle Theft',    location: 'Parking Lot C, Mall', time: '18:33', severity: 'MEDIUM',   status: 'RESPONDING',  officer: 'Unit 11', icon: 'fa-car' },
    { id: 'INC-4488', type: 'Burglary',         location: 'Oak Ave 221',         time: '18:10', severity: 'HIGH',     status: 'ACTIVE',      officer: 'Unit 2',  icon: 'fa-door-open' },
    { id: 'INC-4487', type: 'Drug Possession',  location: 'Riverside Park',      time: '17:47', severity: 'MEDIUM',   status: 'CLOSED',      officer: 'Unit 5',  icon: 'fa-pills' },
    { id: 'INC-4486', type: 'Vandalism',        location: 'Commerce St 88',      time: '17:22', severity: 'LOW',      status: 'CLOSED',      officer: 'Unit 9',  icon: 'fa-spray-can' },
    { id: 'INC-4485', type: 'Domestic Dispute', location: '12th Ave, Apt 4B',   time: '16:58', severity: 'HIGH',     status: 'CLOSED',      officer: 'Unit 6',  icon: 'fa-house-crack' },
    { id: 'INC-4484', type: 'Shoplifting',      location: 'Central Mall, Gap',  time: '16:30', severity: 'LOW',      status: 'CLOSED',      officer: 'Unit 4',  icon: 'fa-bag-shopping' },
    { id: 'INC-4483', type: 'Carjacking',       location: 'Airport Rd & I-5',   time: '15:50', severity: 'CRITICAL', status: 'CLOSED',      officer: 'Unit 1',  icon: 'fa-car-burst' },
    { id: 'INC-4482', type: 'Fraud',            location: 'Bank of America, DT', time: '15:20', severity: 'MEDIUM',  status: 'RESPONDING',  officer: 'Unit 8',  icon: 'fa-credit-card' }
  ];

  $scope.activeIncidents  = incidentPool;
  $scope.recentIncidents  = incidentPool;

  /* -------- SUSPECTS -------- */
  $scope.suspects = [
    { id: 'SPT-001', name: 'Marcus "The Ghost" Levi', alias: 'The Ghost', charges: ['Armed Robbery', 'Assault'], lastSeen: 'East Commerce Zone', lastSighted: 'Jul 14, 2026', riskScore: 94, dangerLevel: 'EXTREME', dangerColor: '#d90429' },
    { id: 'SPT-002', name: 'Dario Ramos',             alias: 'D-Ray',    charges: ['Drug Trafficking', 'Weapons'], lastSeen: 'Riverside Park',    lastSighted: 'Jul 13, 2026', riskScore: 82, dangerLevel: 'HIGH',    dangerColor: '#ff6b00' },
    { id: 'SPT-003', name: 'Sofia "Ice" Moretti',     alias: 'Ice',       charges: ['Fraud', 'Identity Theft'],  lastSeen: 'Downtown Financial', lastSighted: 'Jul 12, 2026', riskScore: 76, dangerLevel: 'HIGH',    dangerColor: '#ff6b00' },
    { id: 'SPT-004', name: 'Trevor Blake',             alias: 'T-Bone',   charges: ['Burglary', 'Vandalism'],    lastSeen: 'Northgate Area',    lastSighted: 'Jul 10, 2026', riskScore: 58, dangerLevel: 'MEDIUM',  dangerColor: '#ffd60a' },
    { id: 'SPT-005', name: 'Ray "Switchblade" Kwan',  alias: 'Switchblade',charges: ['Assault', 'Battery'],     lastSeen: 'Harbor District',   lastSighted: 'Jul 15, 2026', riskScore: 88, dangerLevel: 'EXTREME', dangerColor: '#d90429' },
    { id: 'SPT-006', name: 'Carlos Vega',              alias: 'El Gato',  charges: ['Auto Theft', 'Chop Shop'], lastSeen: 'South Industrial',   lastSighted: 'Jul 9, 2026',  riskScore: 64, dangerLevel: 'HIGH',    dangerColor: '#ff6b00' }
  ];

  /* -------- PATROL UNITS -------- */
  $scope.patrolUnits = [
    { id: 'UNIT-01', location: '5th & Main St',      status: 'RESPONDING', color: '#d90429' },
    { id: 'UNIT-02', location: 'Harbor Blvd',         status: 'PATROLLING', color: '#06d6a0' },
    { id: 'UNIT-03', location: 'Central Station',     status: 'PATROLLING', color: '#06d6a0' },
    { id: 'UNIT-07', location: 'East Commerce Zone',  status: 'RESPONDING', color: '#ff6b00' },
    { id: 'UNIT-11', location: 'Riverside Park',      status: 'STANDBY',    color: '#666' },
    { id: 'UNIT-09', location: 'Northgate Area',      status: 'PATROLLING', color: '#06d6a0' }
  ];

  /* -------- NOTIFICATIONS -------- */
  $scope.notifications = [
    { type: 'critical', icon: 'fa-triangle-exclamation', title: 'Armed Robbery Active', message: 'Unit 7 responding to 5th & Main. Suspect armed.', time: '2 min ago' },
    { type: 'warning',  icon: 'fa-radiation',            title: 'Threat Level Update',  message: 'Downtown risk index elevated to 88. Increase patrol.', time: '8 min ago' },
    { type: 'info',     icon: 'fa-brain',                title: 'AI Model Retrained',   message: 'Prediction model updated. Accuracy: 94.7%', time: '2h ago' },
    { type: 'warning',  icon: 'fa-car-burst',            title: 'Carjacking Reported',  message: 'Airport Rd & I-5. BOLO issued for black SUV.', time: '3h ago' }
  ];

  /* -------- ALERTS -------- */
  $scope.allAlerts = [
    { level: 'critical', icon: 'fa-siren-on',       title: 'CODE RED: Active Armed Robbery',     description: 'INC-4491 — 5th & Main St. Suspect armed with firearm. Units 7 & 3 dispatched.',  timestamp: '2026-07-16 19:12:04' },
    { level: 'warning',  icon: 'fa-radiation',      title: 'Downtown Risk Index Spiked',         description: 'AI prediction model flags 88% crime probability in Downtown for next 6h.',         timestamp: '2026-07-16 18:55:22' },
    { level: 'warning',  icon: 'fa-car-burst',      title: 'Carjacking BOLO Issued',             description: 'INC-4483 closed — BOLO still active for suspect vehicle (Black Toyota Tundra).', timestamp: '2026-07-16 15:52:10' },
    { level: 'info',     icon: 'fa-brain',          title: 'Prediction Engine Update Complete',  description: 'LSTM model retrained on 2.4M data points. New accuracy: 94.7%.',                  timestamp: '2026-07-16 17:00:00' },
    { level: 'info',     icon: 'fa-shield-halved',  title: 'Patrol Shift Change Logged',         description: 'Evening shift (18:00–02:00) deployed. 12 units active across all zones.',          timestamp: '2026-07-16 18:00:00' }
  ];

  /* =================== MAP INSTANCES =================== */
  let crimeMap = null, fullMap = null, patrolMap = null;
  let heatLayer = null, markerLayer = null;

  /* -- Crime marker data (lat/lng near a generic city center) -- */
  const CITY = { lat: 40.7128, lng: -74.0060 }; // NYC as demo

  const heatData = [
    [40.7128 + 0.002, -74.0060 + 0.003, 0.9],
    [40.7128 - 0.005, -74.0060 + 0.008, 0.7],
    [40.7128 + 0.010, -74.0060 - 0.012, 0.6],
    [40.7128 - 0.012, -74.0060 - 0.005, 0.8],
    [40.7128 + 0.015, -74.0060 + 0.018, 0.5],
    [40.7128 - 0.018, -74.0060 + 0.015, 0.75],
    [40.7128 + 0.020, -74.0060 - 0.020, 0.65],
    [40.7128 - 0.022, -74.0060 - 0.018, 0.4],
    [40.7128 + 0.008, -74.0060 + 0.025, 0.85],
    [40.7128 - 0.028, -74.0060 + 0.030, 0.3],
    [40.7128 + 0.030, -74.0060 - 0.028, 0.55],
    [40.7128 - 0.003, -74.0060 - 0.002, 0.95],
    [40.7128 + 0.006, -74.0060 + 0.010, 0.8],
    [40.7128 - 0.010, -74.0060 + 0.020, 0.6],
    [40.7128 + 0.025, -74.0060 + 0.005, 0.7]
  ];

  const incidentMarkers = [
    { lat: 40.7130, lng: -74.0057, type: 'Armed Robbery', sev: 'critical' },
    { lat: 40.7095, lng: -73.9998, type: 'Assault',       sev: 'high'     },
    { lat: 40.7155, lng: -74.0110, type: 'Vehicle Theft', sev: 'medium'   },
    { lat: 40.7080, lng: -74.0200, type: 'Burglary',      sev: 'high'     },
    { lat: 40.7200, lng: -73.9950, type: 'Vandalism',     sev: 'low'      }
  ];

  function sevColor(sev) {
    return { critical: '#d90429', high: '#ff6b00', medium: '#ffd60a', low: '#06d6a0' }[sev] || '#888';
  }

  function createDarkTileLayer() {
    return L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '©OpenStreetMap ©CartoDB',
      subdomains: 'abcd',
      maxZoom: 19
    });
  }

  function buildCrimeMap(containerId) {
    const map = L.map(containerId, { zoomControl: true, attributionControl: false })
      .setView([CITY.lat, CITY.lng], 13);
    createDarkTileLayer().addTo(map);
    return map;
  }

  function addHeatLayer(map) {
    return L.heatLayer(heatData, {
      radius: 35, blur: 25, maxZoom: 17,
      gradient: { 0.2: '#06d6a0', 0.5: '#ffd60a', 0.7: '#ff6b00', 1.0: '#d90429' }
    }).addTo(map);
  }

  function addIncidentMarkers(map) {
    const group = L.layerGroup();
    incidentMarkers.forEach(m => {
      const color = sevColor(m.sev);
      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:14px;height:14px;border-radius:50%;
          background:${color};border:2px solid #fff;
          box-shadow:0 0 12px ${color},0 0 24px ${color}66;
          animation:pulseDot 1.5s ease-in-out infinite;
        "></div>`,
        iconSize: [14, 14], iconAnchor: [7, 7]
      });
      const marker = L.marker([m.lat, m.lng], { icon })
        .bindPopup(`<div style="background:#1c1c1c;color:#fff;padding:10px;border-radius:8px;border:1px solid #333;font-family:'Rajdhani',sans-serif">
          <div style="color:${color};font-weight:700;font-size:0.9rem">${m.type}</div>
          <div style="color:#aaa;font-size:0.75rem;margin-top:4px">Severity: ${m.sev.toUpperCase()}</div>
        </div>`, { className: 'custom-popup' });
      group.addLayer(marker);
    });
    group.addTo(map);
    return group;
  }

  /* -------- INIT MAPS (after DOM is ready) -------- */
  function initMaps() {
    // Dashboard map
    if (!crimeMap) {
      crimeMap = buildCrimeMap('crimeMap');
      heatLayer  = addHeatLayer(crimeMap);
      markerLayer = addIncidentMarkers(crimeMap);
    }
  }

  function initFullMap() {
    if (!fullMap) {
      fullMap = buildCrimeMap('fullMap');
      addHeatLayer(fullMap);
      addIncidentMarkers(fullMap);
      // Extra dense heat data
      const extraHeat = heatData.map(p => [p[0] + (Math.random()-0.5)*0.01, p[1] + (Math.random()-0.5)*0.01, p[2]]);
      L.heatLayer(extraHeat, {
        radius: 40, blur: 30, maxZoom: 17,
        gradient: { 0.2: '#06d6a060', 0.5: '#ffd60a80', 0.7: '#ff6b0099', 1.0: '#d90429' }
      }).addTo(fullMap);
    }
  }

  function initPatrolMap() {
    if (!patrolMap) {
      patrolMap = buildCrimeMap('patrolMap');
      // Patrol route polyline
      const routePoints = [
        [40.7100, -74.0080], [40.7130, -74.0060], [40.7160, -74.0040],
        [40.7180, -73.9980], [40.7150, -73.9950], [40.7110, -73.9970],
        [40.7080, -74.0020], [40.7100, -74.0080]
      ];
      L.polyline(routePoints, { color: '#06d6a0', weight: 2, opacity: 0.8, dashArray: '6 4' }).addTo(patrolMap);

      // Unit markers
      const unitPositions = [
        { pos: [40.7130, -74.0057], id: 'U-01', color: '#d90429' },
        { pos: [40.7095, -73.9998], id: 'U-02', color: '#06d6a0' },
        { pos: [40.7180, -73.9980], id: 'U-03', color: '#06d6a0' }
      ];
      unitPositions.forEach(u => {
        const icon = L.divIcon({
          className: '',
          html: `<div style="
            background:${u.color}22;border:2px solid ${u.color};
            border-radius:4px;padding:2px 5px;
            color:${u.color};font-family:'Orbitron',monospace;font-size:0.55rem;
            white-space:nowrap;box-shadow:0 0 12px ${u.color}66;
          ">${u.id}</div>`,
          iconSize: [40, 20], iconAnchor: [20, 10]
        });
        L.marker(u.pos, { icon }).addTo(patrolMap);
      });
    }
  }

  /* =================== CHARTS =================== */
  let crimeTypeChart = null, riskGaugeChart = null, timelineChart = null;
  let monthlyChart = null, weekdayChart = null, yoyChart = null, hourlyChart = null, patrolChart = null;

  const CHART_DEFAULTS = {
    color: 'rgba(255,255,255,0.65)',
    gridColor: 'rgba(255,255,255,0.06)',
    font: { family: "'Rajdhani', sans-serif", size: 11 }
  };

  function chartDefaults(Chart) {
    Chart.defaults.color = CHART_DEFAULTS.color;
    Chart.defaults.font  = CHART_DEFAULTS.font;
    Chart.defaults.plugins.legend.display = false;
    Chart.defaults.elements.point.radius  = 3;
    Chart.defaults.elements.point.hoverRadius = 6;
  }

  function initCharts() {
    chartDefaults(Chart);

    /* ---- CRIME TYPE DONUT ---- */
    const donutCtx = document.getElementById('crimeTypeChart');
    if (donutCtx && !crimeTypeChart) {
      crimeTypeChart = new Chart(donutCtx, {
        type: 'doughnut',
        data: {
          labels: $scope.crimeTypes.map(c => c.name),
          datasets: [{
            data: $scope.crimeTypes.map(c => c.pct),
            backgroundColor: $scope.crimeTypes.map(c => c.color + '99'),
            borderColor: $scope.crimeTypes.map(c => c.color),
            borderWidth: 1,
            hoverBorderWidth: 2,
            hoverOffset: 6
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          cutout: '72%',
          plugins: {
            tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.raw}%` } }
          },
          animation: { duration: 1000, easing: 'easeInOutQuart' }
        }
      });
    }

    /* ---- RISK GAUGE ---- */
    const gaugeCtx = document.getElementById('riskGauge');
    if (gaugeCtx && !riskGaugeChart) {
      riskGaugeChart = new Chart(gaugeCtx, {
        type: 'doughnut',
        data: {
          datasets: [{
            data: [$scope.riskScore, 100 - $scope.riskScore],
            backgroundColor: ['#d90429', 'rgba(255,255,255,0.05)'],
            borderWidth: 0,
            hoverOffset: 0
          }]
        },
        options: {
          responsive: false, maintainAspectRatio: false,
          cutout: '76%',
          rotation: -90, circumference: 180,
          plugins: { tooltip: { enabled: false } },
          animation: { duration: 1200, easing: 'easeOutQuart' }
        }
      });
    }

    /* ---- 24H TIMELINE ---- */
    const tlCtx = document.getElementById('timelineChart');
    if (tlCtx && !timelineChart) {
      const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2,'0')}:00`);
      const violentData  = [2,1,0,0,1,2,3,5,8,12,10,9,7,8,11,10,9,13,16,14,12,10,8,5];
      const propertyData = [4,3,2,2,3,4,5,6,7,9,11,10,9,10,12,13,14,12,10,9,8,7,6,5];
      timelineChart = new Chart(tlCtx, {
        type: 'line',
        data: {
          labels: hours,
          datasets: [
            {
              label: 'Violent',
              data: violentData,
              borderColor: '#d90429',
              backgroundColor: 'rgba(217,4,41,0.12)',
              fill: true,
              tension: 0.4,
              borderWidth: 2
            },
            {
              label: 'Property',
              data: propertyData,
              borderColor: '#ff6b00',
              backgroundColor: 'rgba(255,107,0,0.08)',
              fill: true,
              tension: 0.4,
              borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'top',
              align: 'end',
              labels: {
                boxWidth: 10, boxHeight: 10,
                color: 'rgba(255,255,255,0.5)',
                font: { size: 11 },
                pointStyle: 'circle',
                usePointStyle: true
              }
            }
          },
          scales: {
            x: { grid: { color: CHART_DEFAULTS.gridColor }, ticks: { maxTicksLimit: 8 } },
            y: { grid: { color: CHART_DEFAULTS.gridColor }, beginAtZero: true }
          }
        }
      });
    }
  }

  function initAnalyticsCharts() {
    chartDefaults(Chart);

    /* ---- MONTHLY ---- */
    const mCtx = document.getElementById('monthlyChart');
    if (mCtx && !monthlyChart) {
      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      monthlyChart = new Chart(mCtx, {
        type: 'bar',
        data: {
          labels: months,
          datasets: [{
            label: '2026',
            data: [120,98,145,160,134,178,148,0,0,0,0,0],
            backgroundColor: months.map((_, i) => i === 6 ? '#d90429' : 'rgba(217,4,41,0.4)'),
            borderColor: '#d90429',
            borderWidth: 1,
            borderRadius: 4,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            x: { grid: { color: CHART_DEFAULTS.gridColor } },
            y: { grid: { color: CHART_DEFAULTS.gridColor }, beginAtZero: true }
          }
        }
      });
    }

    /* ---- WEEKDAY RADAR ---- */
    const wCtx = document.getElementById('weekdayChart');
    if (wCtx && !weekdayChart) {
      weekdayChart = new Chart(wCtx, {
        type: 'radar',
        data: {
          labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
          datasets: [{
            label: 'Crime Rate',
            data: [65, 59, 71, 80, 95, 120, 88],
            borderColor: '#d90429',
            backgroundColor: 'rgba(217,4,41,0.15)',
            borderWidth: 2,
            pointBackgroundColor: '#d90429',
            pointBorderColor: '#fff',
            pointBorderWidth: 1
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            r: {
              grid: { color: 'rgba(255,255,255,0.08)' },
              angleLines: { color: 'rgba(255,255,255,0.06)' },
              pointLabels: { color: 'rgba(255,255,255,0.5)', font: { size: 11 } },
              ticks: { display: false }
            }
          }
        }
      });
    }

    /* ---- YEAR OVER YEAR ---- */
    const yCtx = document.getElementById('yoyChart');
    if (yCtx && !yoyChart) {
      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul'];
      yoyChart = new Chart(yCtx, {
        type: 'line',
        data: {
          labels: months,
          datasets: [
            {
              label: '2025',
              data: [145, 132, 178, 195, 165, 210, 188],
              borderColor: 'rgba(255,255,255,0.25)',
              backgroundColor: 'transparent',
              borderDash: [4,4], tension: 0.4, borderWidth: 1.5
            },
            {
              label: '2026',
              data: [120, 98, 145, 160, 134, 178, 148],
              borderColor: '#d90429',
              backgroundColor: 'rgba(217,4,41,0.08)',
              fill: true, tension: 0.4, borderWidth: 2
            }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true, position: 'top', align: 'end',
              labels: { boxWidth: 12, color: 'rgba(255,255,255,0.5)', font: { size: 11 } }
            }
          },
          scales: {
            x: { grid: { color: CHART_DEFAULTS.gridColor } },
            y: { grid: { color: CHART_DEFAULTS.gridColor }, beginAtZero: false }
          }
        }
      });
    }

    /* ---- HOURLY BUBBLE/BAR ---- */
    const hCtx = document.getElementById('hourlyChart');
    if (hCtx && !hourlyChart) {
      const hourlyData = Array.from({ length: 24 }, (_, i) => ({
        x: i, y: Math.round(5 + Math.abs(Math.sin(i/4)) * 20 + (i >= 18 || i <= 3 ? 10 : 0) + Math.random() * 5)
      }));
      hourlyChart = new Chart(hCtx, {
        type: 'bar',
        data: {
          labels: Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2,'0')}h`),
          datasets: [{
            label: 'Incidents',
            data: hourlyData.map(d => d.y),
            backgroundColor: hourlyData.map(d => {
              if (d.y > 25) return 'rgba(217,4,41,0.8)';
              if (d.y > 18) return 'rgba(255,107,0,0.7)';
              if (d.y > 12) return 'rgba(255,214,10,0.6)';
              return 'rgba(6,214,160,0.5)';
            }),
            borderRadius: 3
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: {
            x: { grid: { color: CHART_DEFAULTS.gridColor } },
            y: { grid: { color: CHART_DEFAULTS.gridColor }, beginAtZero: true }
          }
        }
      });
    }
  }

  function initPatrolChart() {
    chartDefaults(Chart);
    const pCtx = document.getElementById('patrolChart');
    if (pCtx && !patrolChart) {
      patrolChart = new Chart(pCtx, {
        type: 'bar',
        data: {
          labels: ['U-01','U-02','U-03','U-07','U-09','U-11'],
          datasets: [{
            label: 'Incidents Handled',
            data: [8, 5, 6, 9, 3, 4],
            backgroundColor: ['#d90429cc','#06d6a0cc','#06d6a0cc','#ff6b00cc','#06d6a0cc','rgba(255,255,255,0.2)'],
            borderRadius: 4
          }]
        },
        options: {
          responsive: true, maintainAspectRatio: false, indexAxis: 'y',
          scales: {
            x: { grid: { color: CHART_DEFAULTS.gridColor }, beginAtZero: true },
            y: { grid: { display: false } }
          }
        }
      });
    }
  }

  /* =================== VIEW MANAGEMENT =================== */
  $scope.setView = function (view, $event) {
    if ($event) $event.preventDefault();
    $scope.currentView      = view;
    $scope.showNotifications = false;

    // Update active nav
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const target = document.getElementById('nav-' + view);
    if (target) target.classList.add('active');

    // Init view-specific assets
    $timeout(function () {
      if (view === 'dashboard') {
        initMaps();
        initCharts();
        crimeMap && crimeMap.invalidateSize();
      } else if (view === 'heatmap') {
        initFullMap();
        fullMap && fullMap.invalidateSize();
      } else if (view === 'analytics') {
        initAnalyticsCharts();
      } else if (view === 'patrol') {
        initPatrolMap();
        patrolMap && patrolMap.invalidateSize();
      }
    }, 100);
  };

  $scope.setMapLayer = function (layer) {
    $scope.mapLayer = layer;
    if (!crimeMap) return;
    if (layer === 'heatmap' && heatLayer)   crimeMap.addLayer(heatLayer);
    if (layer !== 'heatmap' && heatLayer)   crimeMap.removeLayer(heatLayer);
    if (layer === 'incidents' && markerLayer) crimeMap.addLayer(markerLayer);
    if (layer !== 'incidents' && markerLayer) crimeMap.removeLayer(markerLayer);
  };

  $scope.toggleSidebar = function () {
    $scope.sidebarCollapsed = !$scope.sidebarCollapsed;
  };

  $scope.toggleNotifications = function () {
    $scope.showNotifications = !$scope.showNotifications;
  };

  $scope.clearNotifications = function () {
    $scope.notifications = [];
    $scope.showNotifications = false;
  };

  $scope.toggleFullscreen = function () {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
  };

  $scope.triggerEmergency = function () {
    $scope.showEmergencyModal = true;
  };

  $scope.confirmEmergency = function () {
    $scope.showEmergencyModal = false;
    // Flash notification
    $scope.notifications.unshift({
      type: 'critical', icon: 'fa-broadcast-tower',
      title: 'EMERGENCY BROADCAST SENT',
      message: 'All on-duty units have been notified.',
      time: 'Just now'
    });
  };

  $scope.refreshData = function () {
    // Animate value change
    $scope.kpiCards[0].value = 24 + Math.floor(Math.random() * 3 - 1);
    $scope.kpiCards[1].value = 148 + Math.floor(Math.random() * 5 - 2);
  };

  $scope.generateReport = function () {
    alert('📋 Report generation queued. PDF will be ready in 30 seconds.');
  };

  $scope.runPrediction = function () {
    $scope.notifications.unshift({
      type: 'info', icon: 'fa-brain',
      title: 'AI Prediction Running',
      message: 'Processing 2.4M data points. Results in 5s.',
      time: 'Just now'
    });
  };

  $scope.acknowledgeAlert = function (alert) {
    $scope.allAlerts = $scope.allAlerts.filter(a => a !== alert);
  };

  $scope.setTimelineFilter = function (filter, $event) {
    document.querySelectorAll('#view-dashboard .ctrl-btn[id^="tl"]').forEach(el => el.classList.remove('active'));
    if ($event && $event.target) $event.target.classList.add('active');
  };

  $scope.toggleCrimeFilter = function (ct) { ct.active = !ct.active; };

  $scope.saveSettings = function () { alert('⚙️ Settings saved successfully.'); };

  $scope.toggleScanlines = function () {
    const el = document.querySelector('.scanline-overlay');
    if (el) el.style.display = $scope.settings.scanlines ? 'block' : 'none';
  };

  $scope.updateCrimeChart = function () { /* would re-fetch data in real app */ };

  /* =================== LOADING SEQUENCE =================== */
  const loadingSteps = [
    'Connecting to database...',
    'Loading threat intelligence feeds...',
    'Calibrating AI prediction engine...',
    'Synchronizing patrol units...',
    'Initializing crime heatmap...',
    'System ready.'
  ];

  let stepIdx = 0;
  const stepEl = document.getElementById('loadingSteps');
  const barEl  = document.getElementById('loadingBar');
  const loaderInterval = setInterval(() => {
    if (stepIdx < loadingSteps.length) {
      if (stepEl) stepEl.textContent = loadingSteps[stepIdx];
      if (barEl)  barEl.style.width  = ((stepIdx + 1) / loadingSteps.length * 100) + '%';
      stepIdx++;
    } else {
      clearInterval(loaderInterval);
      setTimeout(() => {
        const screen = document.getElementById('loadingScreen');
        if (screen) screen.classList.add('hidden');

        // Boot up the dashboard
        $scope.$apply(() => {
          $scope.setView('dashboard', null);
        });
      }, 500);
    }
  }, 400);

  /* =================== LIVE DATA SIMULATION =================== */
  // Occasionally add a new notification
  $interval(function () {
    const rand = Math.random();
    if (rand > 0.7) {
      const types = [
        { type: 'warning',  icon: 'fa-eye', title: 'Suspicious Activity Detected', message: 'Camera 34-B flagged unusual movement near warehouse.', time: 'Just now' },
        { type: 'critical', icon: 'fa-triangle-exclamation', title: 'New Critical Incident', message: 'Dispatch required at Harbor Blvd.', time: 'Just now' },
        { type: 'info',     icon: 'fa-chart-line', title: 'Risk Score Update', message: 'Northgate risk index dropped to 45.', time: 'Just now' }
      ];
      const pick = types[Math.floor(Math.random() * types.length)];
      if ($scope.notifications.length < 10) $scope.notifications.unshift(pick);
    }
  }, 15000);

}]);
