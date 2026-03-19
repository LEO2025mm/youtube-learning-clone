import "./App.css";

const tabs = ["首页", "番剧", "直播", "游戏", "知识", "科技", "音乐", "动画"];

const featuredVideo = {
  title: "开学生活第一镜",
  desc: "vlog 记录校园日常，分享开学的第一周。",
  author: "校园Vlog官方",
  views: "120.3万",
  link: "https://www.bilibili.com", // 示例链接
};

const videos = [
  {
    title: "Claude + Obsidian 知识管理",
    author: "知识UP主",
    views: "8.7万",
    link: "https://www.bilibili.com",
  },
  {
    title: "用 AI 学 Python 一小时入门",
    author: "AI 学习君",
    views: "5.3万",
    link: "https://www.bilibili.com",
  },
  {
    title: "一个人开发 AI 应用",
    author: "独立开发者",
    views: "12.1万",
    link: "https://www.bilibili.com",
  },
  {
    title: "谁在渲染 AI 焦虑？",
    author: "思考频道",
    views: "3.2万",
    link: "https://www.bilibili.com",
  },
  {
    title: "起床黄金 7 小时",
    author: "生活 Vlog",
    views: "9.9万",
    link: "https://www.bilibili.com",
  },
];

function App() {
  return (
    <div className="page">
      {/* 顶部栏 */}
      <header className="top-bar">
        <div className="logo">MyVideo</div>
        <nav className="top-nav">
          <button
            className="nav-btn primary"
            onClick={() => alert("这里是登录示例～")}
          >
            登录
          </button>
          <button
            className="nav-btn"
            onClick={() => alert("这里只是注册示例～")}
          >
            注册
          </button>
        </nav>
      </header>

      {/* 顶部横幅 + 用户信息 */}
      <section className="banner">
        <div className="banner-overlay" />
        <div className="banner-content">
          <div className="user-info">
            <div className="avatar">L</div>
            <div>
              <div className="username">Liang</div>
              <div className="user-meta">LV7 · 正在学习 React</div>
            </div>
          </div>
        </div>
      </section>

      {/* 标签导航 */}
      <section className="tabs">
        {tabs.map((t, i) => (
          <button key={t} className={`tab-btn ${i === 0 ? "active" : ""}`}>
            {t}
          </button>
        ))}
      </section>

      {/* 主内容：左大右小 */}
      <main className="content">
        <div className="main-row">
          {/* 左侧大卡片 */}
          <section
            className="featured-card"
            onClick={() => alert(`正在播放：${featuredVideo.title}`)}
          >
            <div className="featured-image" />
            <div className="featured-info">
              <h2 className="featured-title">{featuredVideo.title}</h2>
              <p className="featured-desc">{featuredVideo.desc}</p>
              <div className="featured-meta">
                <span>{featuredVideo.author}</span>
                <span>·</span>
                <span>{featuredVideo.views} 播放</span>
              </div>
            </div>
          </section>

          {/* 右侧视频列表 */}
          <section className="side-list">
            {videos.map((v, index) => (
              <article
                key={index}
                className="side-card"
                onClick={() => alert(`正在播放：${v.title}`)}
              >
                <div className="side-thumb" />
                <div className="side-text">
                  <h3 className="side-title">{v.title}</h3>
                  <div className="side-meta">
                    <span>{v.author}</span>
                    <span>·</span>
                    <span>{v.views} 播放</span>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;