
import { useState } from 'react'
import {
  Activity, LayoutDashboard, Map, Building2, Zap,
  Settings, Bell, Search, Users, AlertTriangle,
  ArrowUpRight, Wifi, Droplets, CarFront, Leaf,
  Menu, X
} from 'lucide-react'
import "../../assets/models/index.css";

const navigation = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'City Map', icon: Map },
  { name: 'Infrastructure', icon: Building2 },
  { name: 'Monitoring', icon: Activity },
  { name: 'Energy', icon: Zap },
  { name: 'Settings', icon: Settings },
]

const sensors = [
  { name: 'Air quality', location: 'City Center', value: '42 AQI', status: 'Normal', icon: Leaf },
  { name: 'Water network', location: 'North District', value: '2.4 bar', status: 'Normal', icon: Droplets },
  { name: 'Traffic sensor', location: 'Main Avenue', value: 'High', status: 'Warning', icon: CarFront },
  { name: 'Smart lighting', location: 'East District', value: '98%', status: 'Normal', icon: Zap },
]

const energy = [42, 58, 48, 72, 60, 85, 68, 78, 55, 90, 72, 64]

function App() {
  const [active, setActive] = useState('Dashboard')
  const [period, setPeriod] = useState('Today')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">U</div>
          <div>
            <h2>URBANIX</h2>
            <span>SMART CITY PLATFORM</span>
          </div>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="nav-label">MAIN MENU</div>
        <nav>
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? 'active' : ''}`}
                onClick={() => {
                  setActive(item.name)
                  setMenuOpen(false)
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {active === item.name && <div className="active-dot" />}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="city-status">
            <div className="status-heading">
              <span className="online-dot" />
              SYSTEM OPERATIONAL
            </div>
            <p>All core services are running normally.</p>
          </div>
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>City Administrator</strong>
              <span>Administrator</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu" onClick={() => setMenuOpen(true)}>
              <Menu />
            </button>
            <div>
              <div className="breadcrumb">URBANIX / OVERVIEW</div>
              <h1>{active}</h1>
            </div>
          </div>
          <div className="topbar-right">
            <div className="search-box">
              <Search size={17} />
              <input placeholder="Search..." />
              <span>⌘ K</span>
            </div>
            <button className="icon-button notification">
              <Bell size={19} />
              <i />
            </button>
            <div className="date-label">DEC 27, 2026</div>
          </div>
        </header>

        <section className="welcome">
          <div>
            <p className="eyebrow">CITY MANAGEMENT CENTER</p>
            <h2>Good afternoon, Administrator.</h2>
            <p>Here is what's happening in your city today.</p>
          </div>
          <div className="live-indicator">
            <span className="online-dot" /> LIVE MONITORING
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Population</span>
              <div className="stat-icon blue"><Users /></div>
            </div>
            <h3>284,562</h3>
            <p className="positive"> <ArrowUpRight size={15} /> 2.4% <span>vs last month</span></p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Active sensors</span>
              <div className="stat-icon green"><Wifi /></div>
            </div>
            <h3>1,248</h3>
            <p className="positive"><ArrowUpRight size={15} /> 98.6% <span>operational</span></p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>Energy usage</span>
              <div className="stat-icon yellow"><Zap /></div>
            </div>
            <h3>3.84 <small>MW</small></h3>
            <p className="positive"><ArrowUpRight size={15} /> 8.2% <span>efficiency gain</span></p>
          </div>
          <div className="stat-card">
            <div className="stat-top">
              <span>City alerts</span>
              <div className="stat-icon red"><AlertTriangle /></div>
            </div>
            <h3>07</h3>
            <p className="warning-text">3 require attention</p>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel energy-panel">
            <div className="panel-header">
              <div>
                <h3>Energy consumption</h3>
                <p>City-wide energy monitoring</p>
              </div>
              <select value={period} onChange={(e) => setPeriod(e.target.value)}>
                <option>Today</option>
                <option>This week</option>
                <option>This month</option>
              </select>
            </div>
            <div className="energy-total">
              <strong>3,842 <small>kWh</small></strong>
              <span className="positive">↓ 8.2%</span>
            </div>
            <div className="chart">
              {energy.map((value, index) => (
                <div className="chart-column" key={index}>
                  <div className="chart-bar" style={{ height: `${value}%` }} />
                  <span>{index * 2}h</span>
                </div>
              ))}
            </div>
            <div className="chart-footer">
              <span><i className="legend-dot" /> Energy consumption</span>
              <span>Data: simulated</span>
            </div>
          </div>

          <div className="panel alerts-panel">
            <div className="panel-header">
              <div>
                <h3>Recent alerts</h3>
                <p>Events requiring attention</p>
              </div>
              <button className="text-button">View all <ArrowUpRight size={15} /></button>
            </div>
            <div className="alert-item">
              <div className="alert-symbol warning"><CarFront /></div>
              <div className="alert-info">
                <strong>Heavy traffic detected</strong>
                <span>Main Avenue · 5 min ago</span>
              </div>
              <span className="severity">MEDIUM</span>
            </div>
            <div className="alert-item">
              <div className="alert-symbol danger"><Zap /></div>
              <div className="alert-info">
                <strong>Power fluctuation</strong>
                <span>North District · 18 min ago</span>
              </div>
              <span className="severity high">HIGH</span>
            </div>
            <div className="alert-item">
              <div className="alert-symbol warning"><Droplets /></div>
              <div className="alert-info">
                <strong>Water pressure warning</strong>
                <span>West District · 32 min ago</span>
              </div>
              <span className="severity">MEDIUM</span>
            </div>
          </div>
        </section>

        <section className="panel sensors-panel">
          <div className="panel-header">
            <div>
              <h3>Connected infrastructure</h3>
              <p>Live overview of urban sensors</p>
            </div>
            <button className="text-button">All sensors <ArrowUpRight size={15} /></button>
          </div>
          <div className="sensor-table">
            <div className="sensor-row sensor-heading">
              <span>SENSOR</span>
              <span>LOCATION</span>
              <span>VALUE</span>
              <span>STATUS</span>
            </div>
            {sensors.map((sensor) => {
              const Icon = sensor.icon
              return (
                <div className="sensor-row" key={sensor.name}>
                  <div className="sensor-name"><Icon size={18} /><strong>{sensor.name}</strong></div>
                  <span>{sensor.location}</span>
                  <strong>{sensor.value}</strong>
                  <span className={`sensor-status ${sensor.status === 'Warning' ? 'sensor-warning' : ''}`}>
                    <i /> {sensor.status}
                  </span>
                </div>
              )
            })}
          </div>
        </section>

        <footer>
          <span>© 2026 URBANIX · SMART CITY PLATFORM</span>
          <span><i className="online-dot" /> All systems operational</span>
        </footer>
      </main>
    </div>
  )
}

export default App