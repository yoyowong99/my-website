"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type NavItem = { label: string; icon: string; count?: string };
type Session = {
  id: string;
  title: string;
  hostId: string;
  productId: string;
  date: string;
  time: string;
  status: "直播中" | "排期中" | "待復盤" | "已完成";
  viewers: number;
  peak: number;
  comments: number;
  orders: number;
  revenue: number;
};
type Product = {
  id: string;
  name: string;
  category: string;
  sold: number;
  revenue: number;
  margin: number;
  stock: number;
  hostId: string;
  trend: string;
  price: number;
};
type Order = {
  id: string;
  customer: string;
  sessionId: string;
  productId: string;
  qty: number;
  amount: number;
  status: "已付款" | "待付款" | "已出貨" | "取消";
  channel: string;
  time: string;
};

const navItems: NavItem[] = [
  { label: "香港總覽", icon: "◫" },
  { label: "直播控制台", icon: "●", count: "LIVE" },
  { label: "營運智能體", icon: "✦" },
  { label: "直播場次", icon: "◷", count: "2" },
  { label: "直播主", icon: "◎" },
  { label: "商品庫存", icon: "◇", count: "4" },
  { label: "直播訂單", icon: "▤", count: "3" },
  { label: "成效報表", icon: "↗" },
];

const hosts = [
  { id: "H-01", name: "Ava Chan", handle: "美妝直播主", sessions: 12, viewers: 186000, orders: 1280, revenue: 842300, conversion: 3.8, avgOrder: 658, rating: 96, initials: "AC", tone: "rose" },
  { id: "H-02", name: "Jason Lee", handle: "3C 開箱直播主", sessions: 8, viewers: 132000, orders: 760, revenue: 1056200, conversion: 2.9, avgOrder: 1390, rating: 91, initials: "JL", tone: "blue" },
  { id: "H-03", name: "Mandy Wong", handle: "母嬰生活直播主", sessions: 10, viewers: 118400, orders: 940, revenue: 626800, conversion: 4.2, avgOrder: 667, rating: 93, initials: "MW", tone: "green" },
  { id: "H-04", name: "Ken Ho", handle: "潮流服飾直播主", sessions: 7, viewers: 88400, orders: 610, revenue: 389500, conversion: 3.4, avgOrder: 639, rating: 88, initials: "KH", tone: "amber" },
  { id: "H-06", name: "MIXX COLLECTION", handle: "香港女裝直播主", sessions: 14, viewers: 214500, orders: 1580, revenue: 1324800, conversion: 4.5, avgOrder: 838, rating: 98, initials: "MX", tone: "violet" },
];

const initialProducts: Product[] = [
  { id: "P-2001", name: "MIXX 韓版修身連身裙", category: "女裝服飾", sold: 780, revenue: 616200, margin: 49, stock: 120, hostId: "H-06", trend: "+37%", price: 790 },
  { id: "P-2002", name: "MIXX 法式針織外套", category: "女裝服飾", sold: 520, revenue: 414960, margin: 45, stock: 80, hostId: "H-06", trend: "+22%", price: 798 },
  { id: "P-2003", name: "MIXX 高腰牛仔闊腳褲", category: "女裝服飾", sold: 430, revenue: 296700, margin: 41, stock: 64, hostId: "H-06", trend: "+16%", price: 690 },
  { id: "P-2004", name: "MIXX 小香風套裝", category: "女裝套裝", sold: 260, revenue: 361400, margin: 52, stock: 42, hostId: "H-06", trend: "+29%", price: 1390 },
  { id: "P-2005", name: "MIXX 真皮肩背包", category: "配飾包袋", sold: 180, revenue: 358200, margin: 38, stock: 36, hostId: "H-06", trend: "+11%", price: 1990 },
  { id: "P-1001", name: "亮白修護精華套裝", category: "美妝護膚", sold: 620, revenue: 403000, margin: 58, stock: 180, hostId: "H-01", trend: "+24%", price: 649 },
  { id: "P-1002", name: "智能降噪耳機 Pro", category: "3C 數碼", sold: 410, revenue: 532900, margin: 34, stock: 95, hostId: "H-02", trend: "+18%", price: 1299 },
  { id: "P-1003", name: "嬰兒有機洗護組", category: "母嬰用品", sold: 530, revenue: 296800, margin: 46, stock: 240, hostId: "H-03", trend: "+31%", price: 560 },
];

const initialSessions: Session[] = [
  { id: "L-2407", title: "MIXX COLLECTION 女裝爆款專場", hostId: "H-06", productId: "P-2001", date: "2026-08-30", time: "21:30", status: "直播中", viewers: 36200, peak: 6900, comments: 11200, orders: 438, revenue: 356800 },
  { id: "L-2401", title: "週末美妝爆品夜場", hostId: "H-01", productId: "P-1001", date: "2026-08-30", time: "20:00", status: "直播中", viewers: 28400, peak: 5200, comments: 8600, orders: 286, revenue: 186300 },
  { id: "L-2406", title: "下週預熱選品會", hostId: "H-01", productId: "P-1001", date: "2026-09-01", time: "20:00", status: "排期中", viewers: 0, peak: 0, comments: 0, orders: 0, revenue: 0 },
  { id: "L-2409", title: "MIXX COLLECTION 秋裝優先看", hostId: "H-06", productId: "P-2002", date: "2026-09-02", time: "21:00", status: "排期中", viewers: 0, peak: 0, comments: 0, orders: 0, revenue: 0 },
  { id: "L-2403", title: "媽媽社群精選團購", hostId: "H-03", productId: "P-1003", date: "2026-08-27", time: "19:30", status: "待復盤", viewers: 19800, peak: 3900, comments: 6200, orders: 214, revenue: 129800 },
  { id: "L-2402", title: "3C 新品開箱快閃", hostId: "H-02", productId: "P-1002", date: "2026-08-28", time: "21:00", status: "已完成", viewers: 22600, peak: 4300, comments: 5100, orders: 168, revenue: 221900 },
];

const initialOrders: Order[] = [
  { id: "O-9014", customer: "香港客戶 14", sessionId: "L-2407", productId: "P-2003", qty: 1, amount: 690, status: "已付款", channel: "直播留言", time: "22:02" },
  { id: "O-9013", customer: "香港客戶 13", sessionId: "L-2407", productId: "P-2005", qty: 1, amount: 1990, status: "待付款", channel: "WhatsApp", time: "21:58" },
  { id: "O-9012", customer: "香港客戶 12", sessionId: "L-2407", productId: "P-2002", qty: 1, amount: 798, status: "已出貨", channel: "網站結帳", time: "21:54" },
  { id: "O-9011", customer: "香港客戶 11", sessionId: "L-2407", productId: "P-2004", qty: 1, amount: 1390, status: "已付款", channel: "Messenger", time: "21:48" },
  { id: "O-9010", customer: "香港客戶 10", sessionId: "L-2407", productId: "P-2001", qty: 2, amount: 1580, status: "已付款", channel: "直播留言", time: "21:42" },
  { id: "O-9007", customer: "香港客戶 07", sessionId: "L-2401", productId: "P-1001", qty: 1, amount: 649, status: "取消", channel: "Messenger", time: "21:30" },
  { id: "O-9004", customer: "香港客戶 04", sessionId: "L-2403", productId: "P-1003", qty: 3, amount: 1680, status: "已出貨", channel: "WhatsApp", time: "20:42" },
];

const weekly = [
  { day: "週一", revenue: 103200 },
  { day: "週二", revenue: 78600 },
  { day: "週三", revenue: 129800 },
  { day: "週四", revenue: 221900 },
  { day: "週五", revenue: 163000 },
  { day: "週六", revenue: 186300 },
  { day: "週日", revenue: 356800 },
];

const money = new Intl.NumberFormat("zh-HK", { style: "currency", currency: "HKD", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("zh-HK");
const desktopStorageKey = "flowpilot-hk-desktop-v1";

function statusClass(status: string) {
  return `live-status status-${status}`;
}

export default function Home() {
  const [activeNav, setActiveNav] = useState("直播控制台");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");
  const [sessions, setSessions] = useState(initialSessions);
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [sessionFilter, setSessionFilter] = useState("全部");
  const [orderFilter, setOrderFilter] = useState("全部");
  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState("P-2001");
  const [livePaused, setLivePaused] = useState(false);
  const [agentInput, setAgentInput] = useState("");
  const [agentMessages, setAgentMessages] = useState([
    { role: "agent", text: "你好，我是香港直播營運智能體。可以問我銷售、直播主、庫存、訂單或下一場選品策略。" },
  ]);
  const [localDataReady, setLocalDataReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(desktopStorageKey);
      if (saved) {
        const localData = JSON.parse(saved) as { sessions?: Session[]; products?: Product[]; orders?: Order[] };
        if (Array.isArray(localData.sessions)) setSessions(localData.sessions);
        if (Array.isArray(localData.products)) setProducts(localData.products);
        if (Array.isArray(localData.orders)) setOrders(localData.orders);
      }
    } catch {
      // Keep the safe built-in sample data when local storage is unavailable.
    }
    setLocalDataReady(true);
  }, []);

  useEffect(() => {
    if (!localDataReady) return;
    window.localStorage.setItem(desktopStorageKey, JSON.stringify({ sessions, products, orders }));
  }, [localDataReady, sessions, products, orders]);

  const totals = useMemo(() => {
    const revenue = sessions.reduce((sum, item) => sum + item.revenue, 0);
    const viewers = sessions.reduce((sum, item) => sum + item.viewers, 0);
    const orderCount = sessions.reduce((sum, item) => sum + item.orders, 0);
    return {
      revenue,
      viewers,
      orders: orderCount,
      conversion: viewers ? (orderCount / viewers) * 100 : 0,
    };
  }, [sessions]);

  const liveSession = sessions.find((session) => session.id === "L-2407") ?? sessions[0];
  const activeProduct = products.find((product) => product.id === selectedProduct) ?? products[0];
  const hostName = (id: string) => hosts.find((host) => host.id === id)?.name ?? "未分配";
  const productName = (id: string) => products.find((product) => product.id === id)?.name ?? "未選品";

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function navigate(label: string) {
    setActiveNav(label);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addSession(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next: Session = {
      id: `L-${String(Date.now()).slice(-4)}`,
      title: String(form.get("title") || "新直播場次"),
      hostId: String(form.get("hostId") || hosts[0].id),
      productId: String(form.get("productId") || products[0].id),
      date: String(form.get("date") || "2026-09-03"),
      time: String(form.get("time") || "20:00"),
      status: "排期中",
      viewers: 0,
      peak: 0,
      comments: 0,
      orders: 0,
      revenue: 0,
    };
    setSessions((current) => [next, ...current]);
    setSessionModalOpen(false);
    showToast(`「${next.title}」已加入直播排期`);
  }

  function markPaid(id: string) {
    setOrders((current) => current.map((order) => order.id === id ? { ...order, status: "已付款" } : order));
    showToast(`${id} 已標記為付款完成`);
  }

  function restock(id: string) {
    setProducts((current) => current.map((product) => product.id === id ? { ...product, stock: product.stock + 50 } : product));
    showToast(`${id} 已建立 50 件補貨草稿`);
  }

  function askAgent(prompt = agentInput) {
    const question = prompt.trim();
    if (!question) return;
    let reply = `目前直播總銷售為 ${money.format(totals.revenue)}，MIXX COLLECTION 的成交額與轉換表現最突出，建議下一場延續女裝套組並搭配低庫存提醒。`;
    if (/庫存|補貨/.test(question)) reply = "優先補貨 MIXX 真皮肩背包（36 件）與小香風套裝（42 件）；兩款客單價高，且目前趨勢仍為正成長。";
    if (/訂單|付款/.test(question)) reply = `目前有 ${orders.filter((order) => order.status === "待付款").length} 筆待付款訂單，建議先透過 WhatsApp 發送付款連結，30 分鐘後再由 Messenger 跟進。`;
    if (/直播主|加場/.test(question)) reply = "MIXX COLLECTION 綜合評分 98、轉換率 4.5%，最值得加場；Ava Chan 適合承接美妝專場。";
    if (/商品|主推|選品/.test(question)) reply = "下一場建議主推韓版修身連身裙，並用法式針織外套做加購組合；兩款合計已創造超過 HK$1,030,000 銷售。";
    setAgentMessages((current) => [...current, { role: "user", text: question }, { role: "agent", text: reply }]);
    setAgentInput("");
  }

  function pageHeader(title: string, subtitle: string, action?: ReactNode) {
    return (
      <section className="welcome-row live-page-heading">
        <div>
          <p className="eyebrow">FACEBOOK LIVE COMMERCE ・ HONG KONG</p>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
        {action}
      </section>
    );
  }

  function metricGrid() {
    const metrics = [
      { label: "直播銷售額", value: money.format(totals.revenue), change: "+24.8%", helper: "較上個 7 日週期", tone: "blue", bars: [28, 44, 38, 62, 51, 70, 92] },
      { label: "累計觀看人次", value: number.format(totals.viewers), change: "+18.2%", helper: "兩場直播正在進行", tone: "violet", bars: [32, 35, 48, 46, 60, 72, 86] },
      { label: "直播訂單", value: number.format(totals.orders), change: "+16.9%", helper: `平均客單 ${money.format(totals.revenue / Math.max(totals.orders, 1))}`, tone: "green", bars: [22, 40, 45, 50, 67, 65, 84] },
      { label: "直播轉換率", value: `${totals.conversion.toFixed(2)}%`, change: "+0.7%", helper: "訂單 ÷ 觀看人次", tone: "amber", bars: [38, 34, 49, 55, 52, 70, 76] },
    ];
    return (
      <section className="stat-grid">
        {metrics.map((metric) => (
          <article className="stat-card" key={metric.label}>
            <div className="stat-top"><span>{metric.label}</span><button onClick={() => showToast(`${metric.label}明細已準備`)}>•••</button></div>
            <div className="stat-value-row"><strong>{metric.value}</strong><span className={`change-pill ${metric.tone}`}>{metric.change}</span></div>
            <p>{metric.helper}</p>
            <div className={`spark spark-${metric.tone}`} aria-hidden="true">{metric.bars.map((bar, index) => <span key={index} style={{ height: `${bar}%` }} />)}</div>
          </article>
        ))}
      </section>
    );
  }

  function renderLiveConsole() {
    const liveOrders = orders.filter((order) => order.sessionId === liveSession.id);
    return (
      <div className="page-wrap">
        {pageHeader("香港直播控制台", "同時掌握即時觀看、留言、商品與成交，數據以 HKD 顯示。", (
          <div className="live-heading-actions">
            <span className="connection-chip"><i /> 測試 Page 已連線</span>
            <button className="primary-button" onClick={() => setSessionModalOpen(true)}><span>＋</span> 新增直播場次</button>
          </div>
        ))}

        <section className="compliance-strip"><span>✓</span><p>只管理已授權的 Facebook Page、直播和訂單資料；目前為香港站測試資料，未連接真實 Page。</p><button onClick={() => showToast("Meta Page 授權流程將在下一階段接入")}>連線設定</button></section>

        <section className="live-command-card">
          <div className={livePaused ? "live-stage is-paused" : "live-stage"}>
            <div className="stage-glow" />
            <div className="live-badges"><span className="on-air"><i /> LIVE</span><span>01:34:28</span></div>
            <div className="stage-copy"><span className="stage-kicker">MIXX COLLECTION</span><h2>女裝爆款專場</h2><p>主打秋季穿搭・香港全站免運</p></div>
            <div className="host-chip"><span className="person-avatar violet">MX</span><span><strong>MIXX COLLECTION</strong><small>直播主・香港站</small></span></div>
            {livePaused ? <div className="paused-overlay"><span>Ⅱ</span><strong>監看已暫停</strong></div> : null}
          </div>
          <div className="live-control-data">
            <div className="live-control-top"><div><span className="pulse-dot" />直播狀態良好</div><span>最後更新：剛剛</span></div>
            <div className="live-kpi-grid">
              <div><span>目前在線</span><strong>6,918</strong><small>↑ 12.4%</small></div>
              <div><span>累計觀看</span><strong>{number.format(liveSession.viewers)}</strong><small>高峰 {number.format(liveSession.peak)}</small></div>
              <div><span>直播銷售</span><strong>{money.format(liveSession.revenue)}</strong><small>每分鐘 HK$3,864</small></div>
              <div><span>訂單 / 留言</span><strong>{number.format(liveSession.orders)} / 11.2K</strong><small>轉換 1.21%</small></div>
            </div>
            <div className="live-health"><div><span>串流健康度</span><strong>98%</strong></div><div className="health-track"><span /></div><p>畫面穩定・音訊正常・延遲 4.2 秒</p></div>
            <div className="live-actions">
              <button className="secondary-button" onClick={() => { setLivePaused((value) => !value); showToast(livePaused ? "已繼續監看直播" : "已暫停即時監看"); }}>{livePaused ? "▶ 繼續監看" : "Ⅱ 暫停監看"}</button>
              <button className="secondary-button" onClick={() => showToast("直播分享連結已複製")}>⌁ 分享連結</button>
              <button className="primary-button" onClick={() => showToast("將在串接 Meta 後開啟真實直播頁")}>前往直播頁 <span>↗</span></button>
            </div>
          </div>
        </section>

        <section className="live-work-grid">
          <article className="panel product-queue-panel">
            <div className="panel-heading"><div><h2>直播商品隊列</h2><p>點選商品可立即切換主推卡</p></div><button className="text-button" onClick={() => navigate("商品庫存")}>管理商品</button></div>
            <div className="active-product-card">
              <div className={`product-art product-${activeProduct.id.slice(-1)}`}><span>{activeProduct.category}</span><strong>{activeProduct.id.slice(-2)}</strong></div>
              <div><span className="mini-live-label">目前主推</span><h3>{activeProduct.name}</h3><p>{money.format(activeProduct.price)}・剩餘 {activeProduct.stock} 件</p><div className="product-progress"><span style={{ width: `${Math.min(100, 100 - activeProduct.stock / 2)}%` }} /></div></div>
              <button onClick={() => showToast(`${activeProduct.name} 已推送到直播留言置頂`)}>置頂商品</button>
            </div>
            <div className="queue-list">
              {products.slice(0, 5).map((product, index) => (
                <button key={product.id} className={selectedProduct === product.id ? "queue-item active" : "queue-item"} onClick={() => setSelectedProduct(product.id)}>
                  <span className="queue-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{product.name}</strong><small>{money.format(product.price)}・庫存 {product.stock}</small></span><b>{product.trend}</b>
                </button>
              ))}
            </div>
          </article>

          <article className="panel funnel-panel">
            <div className="panel-heading"><div><h2>即時成交漏斗</h2><p>從觀看到付款的直播轉換</p></div><span className="panel-live-dot"><i /> 即時</span></div>
            <div className="funnel-list">
              {[
                ["累計觀看", 36200, 100],
                ["互動留言", 11200, 72],
                ["加入購物車", 1860, 48],
                ["建立訂單", 438, 32],
                ["完成付款", 367, 22],
              ].map(([label, value, width], index) => (
                <div className="funnel-row" key={String(label)}><span><b>{index + 1}</b>{label}</span><div><i style={{ width: `${width}%` }} /></div><strong>{number.format(Number(value))}</strong></div>
              ))}
            </div>
            <div className="funnel-insight"><span>✦</span><p><strong>智能提示</strong>完成付款率為 83.8%，高於近 7 日平均 6.2%。</p></div>
          </article>

          <article className="panel realtime-orders-panel">
            <div className="panel-heading"><div><h2>即時訂單</h2><p>直播期間最新成交</p></div><button className="text-button" onClick={() => navigate("直播訂單")}>查看全部</button></div>
            <div className="realtime-order-list">
              {liveOrders.map((order) => (
                <button key={order.id} onClick={() => showToast(`已開啟 ${order.id} 訂單詳情`)}><span className="order-signal">✓</span><span><strong>{productName(order.productId)}</strong><small>{order.customer}・{order.channel}</small></span><span><strong>{money.format(order.amount)}</strong><small>{order.time}</small></span></button>
              ))}
            </div>
            <div className="order-total-strip"><span>本場已付款</span><strong>{money.format(liveOrders.filter((order) => order.status === "已付款" || order.status === "已出貨").reduce((sum, order) => sum + order.amount, 0))}</strong></div>
          </article>
        </section>

        <section className="panel schedule-panel">
          <div className="panel-heading"><div><h2>接下來的直播</h2><p>香港時間・未來 7 日排程</p></div><button className="secondary-button" onClick={() => navigate("直播場次")}>查看全部場次 <span>›</span></button></div>
          <div className="upcoming-grid">
            {sessions.filter((session) => session.status === "排期中").map((session) => (
              <article key={session.id}><div className="upcoming-date"><strong>{session.date.slice(8)}</strong><span>SEP</span></div><div><span>{session.time} HKT</span><h3>{session.title}</h3><p>{hostName(session.hostId)}・{productName(session.productId)}</p></div><button onClick={() => showToast(`已選取 ${session.id}`)}>•••</button></article>
            ))}
          </div>
        </section>
      </div>
    );
  }

  function renderOverview() {
    const bestHost = [...hosts].sort((a, b) => b.revenue - a.revenue)[0];
    return (
      <div className="page-wrap">
        {pageHeader("香港直播營運總覽", "把直播、成交、直播主與庫存放在同一個工作台。", <button className="primary-button" onClick={() => setSessionModalOpen(true)}><span>＋</span> 新增場次</button>)}
        {metricGrid()}
        <section className="content-grid overview-content">
          <article className="panel performance-panel">
            <div className="panel-heading"><div><h2>七日直播銷售趨勢</h2><p>每日成交額・港幣</p></div><button className="secondary-button" onClick={() => showToast("報表已準備匯出")}>↓ 匯出</button></div>
            <div className="chart-summary"><span><i className="legend-dot primary" />銷售額</span><strong>{money.format(weekly.reduce((sum, item) => sum + item.revenue, 0))}</strong><small>↑ 24.8%</small></div>
            <div className="bar-chart sales-chart">{weekly.map((item) => <div className="bar-column" key={item.day}><div className="bar-track"><span style={{ height: `${Math.round(item.revenue / 3800)}%` }}><b>{money.format(item.revenue)}</b></span></div><small>{item.day}</small></div>)}</div>
          </article>
          <article className="panel best-host-panel">
            <div className="panel-heading"><div><h2>最佳直播主</h2><p>綜合銷售與轉換表現</p></div><button className="text-button" onClick={() => navigate("直播主")}>排行榜</button></div>
            <div className="best-host-profile"><span className="person-avatar violet">{bestHost.initials}</span><div><span>本週冠軍</span><h3>{bestHost.name}</h3><p>{bestHost.handle}</p></div><strong>{bestHost.rating}</strong></div>
            <div className="host-score-grid"><div><span>銷售額</span><strong>{money.format(bestHost.revenue)}</strong></div><div><span>轉換率</span><strong>{bestHost.conversion}%</strong></div><div><span>訂單</span><strong>{number.format(bestHost.orders)}</strong></div><div><span>場次</span><strong>{bestHost.sessions}</strong></div></div>
            <button className="host-analysis-button" onClick={() => { navigate("營運智能體"); setAgentInput("分析 MIXX COLLECTION 下一場應該主推什麼？"); }}>讓智能體分析下一場策略 <span>›</span></button>
          </article>
        </section>
        <section className="panel schedule-panel">
          <div className="panel-heading"><div><h2>直播場次摘要</h2><p>目前直播中與待處理場次</p></div><button className="secondary-button" onClick={() => navigate("直播場次")}>場次管理 <span>›</span></button></div>
          <div className="compact-session-list">{sessions.slice(0, 5).map((session) => <button key={session.id} onClick={() => navigate("直播場次")}><span className={statusClass(session.status)}>{session.status === "直播中" ? <i /> : null}{session.status}</span><span><strong>{session.title}</strong><small>{session.date}・{session.time} HKT・{hostName(session.hostId)}</small></span><span>{session.revenue ? money.format(session.revenue) : "尚未開始"}</span><b>›</b></button>)}</div>
        </section>
      </div>
    );
  }

  function renderSessions() {
    const filters = ["全部", "直播中", "排期中", "待復盤", "已完成"];
    const rows = sessions.filter((session) => (sessionFilter === "全部" || session.status === sessionFilter) && `${session.title}${hostName(session.hostId)}${productName(session.productId)}`.toLowerCase().includes(search.toLowerCase()));
    return (
      <div className="page-wrap">
        {pageHeader("直播場次", "管理香港站全部直播、排程與復盤狀態。", <button className="primary-button" onClick={() => setSessionModalOpen(true)}><span>＋</span> 新增場次</button>)}
        <section className="panel data-panel">
          <div className="data-toolbar"><div className="segmented-control wide">{filters.map((filter) => <button key={filter} className={sessionFilter === filter ? "selected" : ""} onClick={() => setSessionFilter(filter)}>{filter}</button>)}</div><span>共 {rows.length} 場</span></div>
          <div className="table-scroll"><table className="data-table"><thead><tr><th>直播場次</th><th>狀態</th><th>直播主</th><th>主打商品</th><th>觀看</th><th>訂單</th><th>銷售額</th><th /></tr></thead><tbody>{rows.map((session) => <tr key={session.id}><td><strong>{session.title}</strong><small>{session.id}・{session.date} {session.time} HKT</small></td><td><span className={statusClass(session.status)}>{session.status === "直播中" ? <i /> : null}{session.status}</span></td><td>{hostName(session.hostId)}</td><td>{productName(session.productId)}</td><td>{number.format(session.viewers)}</td><td>{number.format(session.orders)}</td><td><strong>{money.format(session.revenue)}</strong></td><td><button onClick={() => showToast(`已開啟 ${session.id}`)}>•••</button></td></tr>)}</tbody></table></div>
        </section>
      </div>
    );
  }

  function renderOrders() {
    const filters = ["全部", "待付款", "已付款", "已出貨", "取消"];
    const rows = orders.filter((order) => (orderFilter === "全部" || order.status === orderFilter) && `${order.id}${order.customer}${productName(order.productId)}`.toLowerCase().includes(search.toLowerCase()));
    return (
      <div className="page-wrap">
        {pageHeader("直播訂單", "追蹤直播留言、Messenger、WhatsApp 與網站結帳。")}
        <section className="order-summary-grid"><article><span>今日訂單</span><strong>{orders.length}</strong><small>↑ 16.9%</small></article><article><span>已付款金額</span><strong>{money.format(orders.filter((order) => ["已付款", "已出貨"].includes(order.status)).reduce((sum, order) => sum + order.amount, 0))}</strong><small>付款率 78%</small></article><article><span>待付款</span><strong>{orders.filter((order) => order.status === "待付款").length}</strong><small>建議 30 分鐘內跟進</small></article></section>
        <section className="panel data-panel">
          <div className="data-toolbar"><div className="segmented-control wide">{filters.map((filter) => <button key={filter} className={orderFilter === filter ? "selected" : ""} onClick={() => setOrderFilter(filter)}>{filter}</button>)}</div><button className="secondary-button" onClick={() => showToast("訂單 CSV 已準備匯出")}>↓ 匯出 CSV</button></div>
          <div className="table-scroll"><table className="data-table"><thead><tr><th>訂單</th><th>顧客</th><th>商品</th><th>數量</th><th>金額</th><th>來源</th><th>狀態</th><th>操作</th></tr></thead><tbody>{rows.map((order) => <tr key={order.id}><td><strong>{order.id}</strong><small>{order.time}</small></td><td>{order.customer}</td><td>{productName(order.productId)}</td><td>{order.qty}</td><td><strong>{money.format(order.amount)}</strong></td><td>{order.channel}</td><td><span className={`order-status order-${order.status}`}>{order.status}</span></td><td>{order.status === "待付款" ? <button className="table-cta" onClick={() => markPaid(order.id)}>標記付款</button> : <button onClick={() => showToast(`已開啟 ${order.id}`)}>查看</button>}</td></tr>)}</tbody></table></div>
        </section>
      </div>
    );
  }

  function renderProducts() {
    const rows = products.filter((product) => `${product.name}${product.category}${product.id}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => b.revenue - a.revenue);
    return (
      <div className="page-wrap">
        {pageHeader("商品與庫存", "依直播銷售表現排序，快速發現低庫存商品。", <button className="secondary-button" onClick={() => showToast("商品資料 CSV 已準備匯入")}>↑ 匯入商品</button>)}
        <section className="inventory-alert"><span>!</span><div><strong>{products.filter((product) => product.stock <= 80).length} 款商品庫存偏低</strong><p>其中 MIXX 真皮肩背包只剩 36 件，建議在下一場直播前補貨。</p></div><button onClick={() => showToast("已建立低庫存補貨清單")}>建立補貨清單</button></section>
        <section className="panel data-panel"><div className="table-scroll"><table className="data-table product-table"><thead><tr><th>排名</th><th>商品</th><th>推薦直播主</th><th>銷量</th><th>銷售額</th><th>毛利</th><th>庫存</th><th>趨勢</th><th>操作</th></tr></thead><tbody>{rows.map((product, index) => <tr key={product.id}><td><span className={index < 3 ? "rank top" : "rank"}>{index + 1}</span></td><td><strong>{product.name}</strong><small>{product.id}・{product.category}</small></td><td>{hostName(product.hostId)}</td><td>{number.format(product.sold)}</td><td><strong>{money.format(product.revenue)}</strong></td><td>{product.margin}%</td><td><span className={product.stock <= 80 ? "stock-low" : "stock-ok"}>{product.stock} 件</span></td><td><span className="trend-up">{product.trend}</span></td><td><button className="table-cta" onClick={() => restock(product.id)}>補貨 +50</button></td></tr>)}</tbody></table></div></section>
      </div>
    );
  }

  function renderHosts() {
    return (
      <div className="page-wrap">
        {pageHeader("直播主數據", "比較場次、觀看、成交與轉換率，安排更合適的直播組合。")}
        <section className="host-card-grid">{[...hosts].sort((a, b) => b.rating - a.rating).map((host, index) => <article className="panel host-card" key={host.id}><div className="host-card-top"><span className={`person-avatar ${host.tone}`}>{host.initials}</span><div><span>{index === 0 ? "本週冠軍" : host.handle}</span><h2>{host.name}</h2><p>{host.handle}</p></div><strong>{host.rating}</strong></div><div className="host-card-metrics"><div><span>銷售額</span><strong>{money.format(host.revenue)}</strong></div><div><span>觀看</span><strong>{number.format(host.viewers)}</strong></div><div><span>轉換</span><strong>{host.conversion}%</strong></div><div><span>場次</span><strong>{host.sessions}</strong></div></div><div className="rating-track"><span style={{ width: `${host.rating}%` }} /></div><button onClick={() => { navigate("營運智能體"); setAgentInput(`分析 ${host.name} 下一場直播策略`); }}>智能分析下一場 <span>›</span></button></article>)}</section>
      </div>
    );
  }

  function renderAgent() {
    const prompts = ["下一場應該主推什麼？", "哪些商品要優先補貨？", "哪位直播主值得加場？", "待付款訂單怎樣跟進？"];
    return (
      <div className="page-wrap">
        {pageHeader("香港直播營運智能體", "根據目前直播、商品、庫存與訂單資料提供營運建議。")}
        <section className="agent-layout">
          <article className="panel agent-chat">
            <div className="panel-heading"><div><h2>與營運智能體對話</h2><p>回答只會使用目前系統內的測試資料</p></div><span className="agent-online"><i /> 已就緒</span></div>
            <div className="agent-message-list">{agentMessages.map((message, index) => <div key={index} className={`agent-message ${message.role}`}><span>{message.role === "agent" ? "✦" : "YO"}</span><p>{message.text}</p></div>)}</div>
            <div className="prompt-chips">{prompts.map((prompt) => <button key={prompt} onClick={() => askAgent(prompt)}>{prompt}</button>)}</div>
            <form className="agent-form" onSubmit={(event) => { event.preventDefault(); askAgent(); }}><textarea value={agentInput} onChange={(event) => setAgentInput(event.target.value)} placeholder="問我直播銷售、直播主、商品、庫存或訂單…" /><button className="primary-button" type="submit">發送 <span>↑</span></button></form>
          </article>
          <aside className="agent-insights">
            <article className="panel"><div className="panel-heading"><div><h2>即時洞察</h2><p>智能體目前看到的重點</p></div></div><div className="insight-list"><div><span>最高銷售直播主</span><strong>MIXX COLLECTION</strong><small>{money.format(1324800)}</small></div><div><span>最高銷售商品</span><strong>MIXX 韓版修身連身裙</strong><small>{money.format(616200)}</small></div><div><span>低庫存商品</span><strong>4 款需要關注</strong><small>最低只剩 36 件</small></div><div><span>待付款訂單</span><strong>{orders.filter((order) => order.status === "待付款").length} 筆</strong><small>{money.format(orders.filter((order) => order.status === "待付款").reduce((sum, order) => sum + order.amount, 0))}</small></div></div></article>
            <article className="agent-recommendation"><span>本週建議</span><h3>女裝直播延長 30 分鐘</h3><p>目前成交速度仍在上升，延長直播並主推連身裙＋針織外套組合，可望增加約 HK$42,000 銷售。</p><button onClick={() => showToast("建議已加入下次直播備註")}>加入直播備註</button></article>
          </aside>
        </section>
      </div>
    );
  }

  function renderReports() {
    return (
      <div className="page-wrap">
        {pageHeader("香港直播成效報表", "集中查看直播銷售、觀看與轉換成長。", <button className="secondary-button" onClick={() => showToast("完整報表已準備匯出")}>↓ 匯出報表</button>)}
        {metricGrid()}
        <section className="panel report-chart-panel"><div className="panel-heading"><div><h2>七日銷售表現</h2><p>直播成交額・HKD</p></div><span className="report-period">8月24日 — 8月30日</span></div><div className="report-bars">{weekly.map((item) => <div key={item.day}><span><i style={{ height: `${Math.max(20, item.revenue / 3800)}%` }} /></span><strong>{money.format(item.revenue)}</strong><small>{item.day}</small></div>)}</div></section>
      </div>
    );
  }

  function renderContent() {
    if (activeNav === "直播控制台") return renderLiveConsole();
    if (activeNav === "香港總覽") return renderOverview();
    if (activeNav === "營運智能體") return renderAgent();
    if (activeNav === "直播場次") return renderSessions();
    if (activeNav === "直播主") return renderHosts();
    if (activeNav === "商品庫存") return renderProducts();
    if (activeNav === "直播訂單") return renderOrders();
    return renderReports();
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}>
        <div className="brand-row"><div className="brand-mark">f</div><div className="brand-copy"><strong>FlowPilot</strong><span>香港直播營運中心</span></div><button className="mobile-close" onClick={() => setMobileNavOpen(false)} aria-label="關閉選單">×</button></div>
        <button className="workspace-switcher" onClick={() => showToast("目前工作區：香港直播站")}><span className="workspace-avatar">HK</span><span><strong>香港直播站</strong><small>Facebook Live Commerce</small></span><span className="chevron">⌄</span></button>
        <nav className="main-nav" aria-label="主要功能"><p className="nav-label">營運工作區</p>{navItems.map((item) => <button key={item.label} className={activeNav === item.label ? "nav-item active" : "nav-item"} onClick={() => navigate(item.label)}><span className="nav-icon">{item.icon}</span><span>{item.label}</span>{item.count ? <span className={`nav-count ${item.count === "LIVE" ? "live" : ""}`}>{item.count}</span> : null}</button>)}</nav>
        <div className="sidebar-bottom"><div className="sidebar-connection"><i /><span><strong>香港站測試資料</strong><small>HKD・未連接真實 Page</small></span></div><button className="nav-item" onClick={() => showToast("Meta Page 授權設定尚未完成")}><span className="nav-icon">⚙</span><span>系統設定</span></button><div className="profile-card"><span className="profile-avatar">YO</span><span><strong>Yoyo Chen</strong><small>超級管理員</small></span><span className="more">•••</span></div><p className="unofficial">非 Facebook 官方產品</p></div>
      </aside>

      {mobileNavOpen ? <button className="backdrop" aria-label="關閉選單" onClick={() => setMobileNavOpen(false)} /> : null}

      <main className="main-content">
        <header className="topbar"><button className="menu-button" onClick={() => setMobileNavOpen(true)} aria-label="開啟選單">☰</button><div className="search-box"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="搜尋直播、商品或訂單" placeholder="搜尋直播、商品或訂單…" /><kbd>⌘ K</kbd></div><div className="topbar-actions"><span className="timezone-chip">HKT 22:18</span><button className="icon-button notification-button" aria-label="通知" onClick={() => showToast("你有 5 則直播通知")}>♢<span /></button><button className="primary-button" onClick={() => setSessionModalOpen(true)}><span>＋</span> 新增場次</button></div></header>
        {renderContent()}
        <footer className="global-footer"><span>FlowPilot Hong Kong・資料更新於剛剛</span><span>Meta API 尚未連接・測試資料</span></footer>
      </main>

      {sessionModalOpen ? <div className="modal-layer" role="dialog" aria-modal="true" aria-labelledby="session-title"><button className="modal-backdrop" aria-label="關閉新增直播場次" onClick={() => setSessionModalOpen(false)} /><form className="composer-modal session-modal" onSubmit={addSession}><header><div><span className="modal-kicker">LIVE SESSION</span><h2 id="session-title">新增香港直播場次</h2></div><button type="button" onClick={() => setSessionModalOpen(false)} aria-label="關閉">×</button></header><div className="session-form-grid"><label><span>場次名稱</span><input name="title" required placeholder="例：MIXX 秋裝新品直播" /></label><label><span>直播主</span><select name="hostId">{hosts.map((host) => <option value={host.id} key={host.id}>{host.name}</option>)}</select></label><label><span>日期</span><input name="date" type="date" defaultValue="2026-09-03" required /></label><label><span>時間（HKT）</span><input name="time" type="time" defaultValue="20:00" required /></label><label className="full"><span>主打商品</span><select name="productId">{products.map((product) => <option value={product.id} key={product.id}>{product.name}・庫存 {product.stock}</option>)}</select></label><label className="full"><span>直播備註</span><textarea name="notes" placeholder="直播流程、優惠、免運或主持人提醒…" /></label></div><footer><button className="secondary-button" type="button" onClick={() => setSessionModalOpen(false)}>取消</button><button className="primary-button" type="submit">儲存直播排期</button></footer></form></div> : null}
      {toast ? <div className="toast" role="status"><span>✓</span>{toast}</div> : null}
    </div>
  );
}
