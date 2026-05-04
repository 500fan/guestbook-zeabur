# 留言板 - Zeabur 版

## 部署步骤

### 1. 注册 Zeabur 账号
- 访问 https://zeabur.com
- 用 GitHub 账号登录

### 2. 创建项目
- 点 **Create Project**
- 名称：`guestbook`
- 区域：选择 **China**（国内最快）

### 3. 添加 Redis 数据库
- 在项目页面点 **Add Service** → **Database** → **Redis**
- 等待创建完成

### 4. 部署后端
- 在项目页面点 **Add Service** → **Git**
- 连接你的 GitHub 仓库
- 选择 `guestbook-zeabur` 目录
- 点 **Deploy**

### 5. 配置环境变量
- 在服务页面点 **Environment**
- 添加变量：
  - `REDIS_URL` = Redis 连接地址（从 Redis 服务页面复制）

### 6. 绑定域名（可选）
- 在服务页面点 **Networking**
- 点 **Generate Domain** 生成免费域名
- 或绑定自定义域名

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm start

# 访问 http://localhost:3000
```

## 项目结构

```
guestbook-zeabur/
├── public/
│   ├── index.html      # 主页面
│   ├── style.css       # 样式
│   └── script.js       # 前端逻辑
├── server.js           # Express 后端
└── package.json        # 依赖
```

## API 接口

| 接口 | 方法 | 说明 |
|------|------|------|
| `/api/messages` | GET | 获取所有留言 |
| `/api/messages` | POST | 发布新留言 |
| `/api/messages` | DELETE | 删除留言 |
| `/api/upload` | POST | 上传图片 |
| `/api/image?id=xxx` | GET | 读取图片 |

## 免费额度

Zeabur Free Plan：
- 512MB 内存
- 1GB 磁盘
- 100GB 流量/月
- Redis：256MB

留言板完全免费。
