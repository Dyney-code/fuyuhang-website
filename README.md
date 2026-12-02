# 个人简历网站

一个使用原生 HTML / CSS / JavaScript 编写的单页个人简历网站，作为《开发工具与工程实践》课程期末作品。网站部署在云服务器上，可通过公网 IP 访问。

作者：付宇航（学号 2026116040048，四川传媒学院智慧广电学院，计算机科学与技术专业）

## 项目简介

网站为单页滚动结构，包含首页、关于我、技能、经历、联系我五个板块，采用冷色科技风（终端 / 系统界面美学），具有以下特性：

- 顶部系统状态栏（在线状态、学号、实时时钟）与全屏扫描线
- 终端提示符、Glitch 故障字标题、HUD 角标与六边形头像框
- 等宽字体数据面板、技能进度条、菱形节点时间线
- 粒子背景、滚动渐入、数字递增、打字机动画与鼠标跟随光晕
- 顶部导航锚点平滑滚动，移动端自动适配

项目不依赖任何第三方框架或 CDN，解压后可直接用浏览器打开 `index.html`。

## 技术栈

- HTML5
- CSS3（Flexbox / Grid / 媒体查询）
- JavaScript（原生 DOM 操作）
- Git + GitHub / Gitee
- Linux（Ubuntu 22.04）+ Nginx

## 目录结构

```
.
├── index.html          # 网站首页
├── assets/
│   ├── style.css       # 全站样式
│   ├── script.js       # 导航交互与滚动高亮
│   └── avatar.png      # 头像图片
└── README.md           # 项目说明
```

## 本地预览

直接双击 `index.html`，或在当前目录执行：

```bash
python -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 功能亮点

- 系统状态栏：在线状态指示、学号标识与实时时钟
- 终端交互：打字机效果、`whoami` 命令输出、Glitch 故障字标题
- 数据可视化：数字滚动递增、技能熟练度进度条
- 视觉氛围：Canvas 粒子背景、CRT 扫描线、HUD 角标、六边形头像
- 响应式：桌面端与移动端完整适配

## 部署说明

以下以 Ubuntu 22.04 + Nginx 为例，站点根目录为 `/var/www/html`。

```bash
# 1. 安装并启动 Nginx
sudo apt update
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# 2. 克隆仓库到站点目录
sudo rm -rf /var/www/html
sudo git clone https://github.com/Dyney-code/fuyuhang-website.git /var/www/html

# 3. 配置 Nginx
sudo nano /etc/nginx/sites-available/mywebsite
```

配置内容：

```nginx
server {
    listen 80 default_server;
    server_name _;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

```bash
# 4. 启用配置并检查语法
sudo ln -s /etc/nginx/sites-available/mywebsite /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 版本更新流程

```bash
# 本地
git add .
git commit -m "更新网站内容"
git push

# 服务器
cd /var/www/html
sudo git pull
```

刷新浏览器即可看到更新后的内容。
