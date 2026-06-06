# gbchronic 慢病管理与随访平台

```bash
cp .env.example .env
docker compose up -d
```

gbchronic 是一个面向高血压、糖尿病、冠心病等慢性病患者的长期管理平台，提供患者档案、健康指标监测、随访计划、用药提醒、健康教育和医生工作台。

## 主要功能

- 患者慢病档案：疾病诊断、确诊日期、用药方案、并发症和主治医生。
- 健康指标监测：血压、血糖、心率等趋势曲线和异常标红预警。
- 随访计划与提醒：自动生成随访任务并归档随访结果。
- 用药管理：长期用药清单、服药提醒和依从性统计。
- 健康教育：按疾病类型推荐饮食、运动和健康文章。
- 医生工作台：按预警等级查看患者并生成慢病管理质量报表。

## 快速启动方式

```bash
cp .env.example .env
docker compose config --quiet
docker compose up -d
```

访问地址：

- 前端：http://localhost:18940
- 后端健康检查：http://localhost:19940/api/health/
- 后端工作台接口：http://localhost:19940/api/dashboard/

停止服务：

```bash
docker compose down
```

## 本地开发方式

后端：

```bash
cd backend
pip install -r requirements.txt
python manage.py runserver 0.0.0.0:8000
```

前端：

```bash
cd frontend
npm install
npm run dev
```

## 技术栈

| 层级 | 技术 |
| --- | --- |
| 前端 | React 18、TypeScript、Material UI、Vite、Recharts |
| 后端 | Django 5、Django REST Framework、Simple JWT |
| 数据库 | PostgreSQL 15 |
| 部署 | Docker Compose、Nginx、Gunicorn |

## 项目目录结构

```text
.
├── backend/
│   ├── Dockerfile
│   ├── gbchronic/
│   ├── manage.py
│   └── requirements.txt
├── database/
│   └── init.sql
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
├── docker-compose.yml
├── .env.example
└── README.md
```

## 环境变量说明

| 变量 | 说明 | 默认值 |
| --- | --- | --- |
| `COMPOSE_PROJECT_NAME` | Compose 项目名和容器名前缀 | `gbchronic` |
| `DB_NAME` | PostgreSQL 数据库名 | `gbchronic` |
| `DB_USER` | PostgreSQL 用户 | `gbchronic` |
| `DB_PASSWORD` | PostgreSQL 密码 | `gbchronic_pass` |
| `JWT_SECRET` | JWT 和 Django 密钥 | `change-me-gbchronic` |
| `FRONTEND_PORT` | 前端映射端口 | `18940` |
| `BACKEND_PORT` | 后端映射端口 | `19940` |

## Docker 部署说明

Compose 文件顶层声明 `name: gbchronic`，所有容器名都使用 `${COMPOSE_PROJECT_NAME:-gbchronic}` 前缀。前端容器通过 Nginx 将 `/api/` 反向代理到 Docker 内部服务 `http://backend:8000/`，因此可在任意目录名下启动，包括中文目录。

## License

MIT
