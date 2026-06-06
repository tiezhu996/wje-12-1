请根据以下要求生成项目代码和 README。

## 项目主要需求

**项目概述**：慢病管理与随访平台——为高血压、糖尿病、冠心病等慢性病患者提供长期健康档案管理、用药提醒、随访计划跟踪和健康指标监测，辅助医生进行慢病干预。
**项目类型**：全栈Web应用

### 功能需求

1. **患者慢病档案**：为每位慢病患者建立专属档案，记录疾病诊断（ICD编码）、确诊日期、当前用药方案、并发症情况、主治医生信息，支持一个患者同时管理多种慢病。

2. **健康指标录入与监测**：患者或护士可定期录入血压、血糖、心率、体重、BMI 等指标，系统自动生成趋势曲线图（近7天/30天/90天），指标异常时自动标红并触发预警通知。

3. **随访计划与提醒**：医生可为患者制定随访计划（随访频率、随访内容模板），系统根据计划自动生成随访任务，到期前通过站内消息提醒医生和患者，随访结果记录归档。

4. **用药管理与提醒**：维护患者的长期用药清单（药品、剂量、频次、服用时间），系统根据服药时间自动推送用药提醒，患者可标记"已服用"，医生可查看患者用药依从性统计。

5. **健康教育与知识库**：平台内置慢病相关的健康教育文章、饮食建议、运动指导，按疾病类型分类，患者可在个人中心查看与自己疾病相关的推荐内容。

6. **医生工作台与报表**：医生可查看自己负责的所有慢病患者列表（按预警等级排序），查看患者近期指标变化，批量处理随访任务，生成科室慢病管理质量报表。

### 技术要求

- **英文短名（用于 Docker Compose）**：`gbchronic`
- **前端端口**：`FRONTEND_PORT=18940`
- **后端端口**：`BACKEND_PORT=19940`
- **前端框架**：React 18 + TypeScript + Material UI
- **构建工具**：Vite
- **后端框架**：Django (Python 3.11) + Django REST Framework
- **数据库**：PostgreSQL
- **认证方式**：JWT + 角色权限控制
- **其他依赖**：图表库（如 Recharts）、日期处理（date-fns）

## 代码存放规则

这是前后端分离项目。

前端代码放在 `frontend/`：
页面、组件、路由、状态管理、API 请求、类型定义、样式和资源等放在对应的子文件夹

后端代码放在 `backend/`：
数据库脚本放在 `database/`。

## 部署要求

项目必须支持 Docker Compose 一键部署，且在 **任意目录名（包括中文目录名）** 下都能正常启动。

需要提供以下文件：
- 根目录 `docker-compose.yml`
- 根目录 `.env`：包含 `COMPOSE_PROJECT_NAME=gbchronic`
- `frontend/Dockerfile`：多阶段构建，Nginx 托管
- `backend/Dockerfile`
- `frontend/nginx.conf`
- `.env.example`

docker-compose.yml 要求：
- **不要写 `version:` 字段**
- 顶层声明 `name: gbchronic`
- 所有服务使用 `container_name`，带 `${COMPOSE_PROJECT_NAME:-gbchronic}` 前缀
- 数据库数据使用命名卷持久化（顶层 `volumes:` 声明）
- 前端通过 Nginx 反向代理后端 API（调用 `/api`，转发到 `backend:8000`，不要硬编码 `localhost`）
- 服务间通过 Docker 内部网络通信
- 数据库配置 `healthcheck`，后端 `depends_on` 数据库 healthy
- 后端也配置 `healthcheck`，前端 `depends_on` 后端
- 暴露端口：前端 `18940:80`，后端 `19940:8000`
- 支持 `docker compose up -d` 一条命令启动

`.env` / `.env.example` 必须包含的键：
- `COMPOSE_PROJECT_NAME=gbchronic`
- `DB_NAME` / `DB_USER` / `DB_PASSWORD`
- `JWT_SECRET`
- `FRONTEND_PORT=18940`、`BACKEND_PORT=19940`

Nginx 反向代理要求：
- `location /api/` 反向代理到 `http://backend:8000/`
- `try_files $uri $uri/ /index.html;` 支持 SPA 路由

## README 写法

根目录必须有 `README.md`，用中文说明项目。包含项目名称和介绍、主要功能、快速启动方式（Docker Compose）、本地开发方式、访问地址、技术栈（表格）、项目目录结构、环境变量说明、Docker 部署说明、License。Docker 部署命令放在最前面。首次启动前执行 `cp .env.example .env`。

## docker-compose.yml 参考骨架

```yaml
name: gbchronic

services:
  db:
    image: postgres:15
    container_name: ${COMPOSE_PROJECT_NAME:-gbchronic}-db
    restart: unless-stopped
    environment:
      POSTGRES_DB: ${DB_NAME}
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - db_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER} -d ${DB_NAME}"]
      interval: 5s
      timeout: 5s
      retries: 20

  backend:
    build: ./backend
    container_name: ${COMPOSE_PROJECT_NAME:-gbchronic}-backend
    restart: unless-stopped
    environment:
      DB_HOST: db
      DB_PORT: 5432
      DB_NAME: ${DB_NAME}
      DB_USER: ${DB_USER}
      DB_PASSWORD: ${DB_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy

  frontend:
    build: ./frontend
    container_name: ${COMPOSE_PROJECT_NAME:-gbchronic}-frontend
    restart: unless-stopped
    ports:
      - "${FRONTEND_PORT:-18940}:80"
    depends_on:
      - backend

volumes:
  db_data:
```

## Git 要求

代码编写完成后初始化 Git 并创建 `.gitignore`：

```
node_modules/
dist/
.env
.DS_Store
*.log
.idea/
.vscode/
__pycache__/
*.pyc
*.pyo
.venv/
```
