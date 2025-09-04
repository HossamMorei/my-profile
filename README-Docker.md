# موقع حسام الشخصي - Docker Compose

هذا المشروع يحتوي على موقع شخصي احترافي مبني بـ React مع دعم Docker Compose للنشر السهل.

## المتطلبات

- Docker
- Docker Compose

## التشغيل المحلي

### 1. تشغيل الموقع محلياً

```bash
# بناء وتشغيل الحاويات
docker-compose up --build

# تشغيل في الخلفية
docker-compose up -d --build
```

الموقع سيكون متاحاً على: http://localhost:7000

### 2. إيقاف الخدمات

```bash
docker-compose down
```

### 3. إيقاف الخدمات مع حذف البيانات

```bash
docker-compose down -v
```

## النشر في الإنتاج

### 1. تحديث إعدادات الإنتاج

قم بتعديل ملف `docker-compose.prod.yml`:

```yaml
# استبدل your-domain.com بدومينك الفعلي
- "traefik.http.routers.portfolio.rule=Host(`your-domain.com`)"

# استبدل your-email@example.com بإيميلك الفعلي
- --certificatesresolvers.letsencrypt.acme.email=your-email@example.com
```

### 2. تشغيل في الإنتاج

```bash
# تشغيل مع SSL وTraefik
docker-compose -f docker-compose.prod.yml up -d --build
```

## الأوامر المفيدة

### عرض الحاويات النشطة
```bash
docker-compose ps
```

### عرض السجلات
```bash
# عرض سجلات جميع الخدمات
docker-compose logs

# عرض سجلات خدمة محددة
docker-compose logs hossam-portfolio

# متابعة السجلات المباشرة
docker-compose logs -f
```

### إعادة بناء الحاويات
```bash
docker-compose build --no-cache
```

### تحديث الخدمات
```bash
docker-compose pull
docker-compose up -d
```

## الهيكل

```
hossam-portfolio/
├── docker-compose.yml          # للتطوير المحلي
├── docker-compose.prod.yml     # للإنتاج مع SSL
├── Dockerfile                  # بناء صورة React
├── nginx.conf                  # إعدادات Nginx
├── .dockerignore              # ملفات مستبعدة من Docker
└── README-Docker.md           # هذا الملف
```

## المميزات

- **Multi-stage build**: بناء محسن للحجم الأصغر
- **Nginx**: خادم ويب سريع مع ضغط Gzip
- **SSL/TLS**: شهادات SSL تلقائية مع Let's Encrypt
- **Traefik**: Load balancer وreverse proxy
- **Health checks**: فحص صحة الحاويات
- **Security headers**: رؤوس أمان محسنة

## استكشاف الأخطاء

### مشكلة في البناء
```bash
# حذف الصور والحاويات القديمة
docker system prune -a

# إعادة البناء من الصفر
docker-compose build --no-cache
```

### مشكلة في الشبكة
```bash
# إعادة إنشاء الشبكات
docker-compose down
docker network prune
docker-compose up
```

### فحص الحاوية من الداخل
```bash
docker-compose exec hossam-portfolio sh
```

## الأمان

- تم تطبيق security headers في Nginx
- استخدام صور Docker رسمية وآمنة
- عدم تشغيل العمليات كـ root
- شهادات SSL تلقائية

## الأداء

- ضغط Gzip للملفات
- Cache headers للملفات الثابتة
- صور Docker محسنة الحجم
- Multi-stage build لتقليل الحجم النهائي



## النشر على الخادم مع SSL

### 1. إعداد Nginx على الخادم المضيف

انسخ محتوى ملف `nginx-host.conf` إلى `/etc/nginx/sites-available/portfolio` على الخادم:

```bash
sudo cp nginx-host.conf /etc/nginx/sites-available/portfolio
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 2. النشر السريع

```bash
# استخدام سكريبت النشر التلقائي
./deploy.sh
```

أو يدوياً:

```bash
# للإنتاج على البورت 7000
docker-compose -f docker-compose.production.yml up -d --build
```

### 3. التحقق من الخدمة

```bash
# التحقق من حالة الحاويات
docker-compose -f docker-compose.production.yml ps

# اختبار الاتصال المحلي
curl http://localhost:7000

# عرض السجلات
docker-compose -f docker-compose.production.yml logs -f
```

## إعدادات الخادم

### Domain والSSL
- **Domain**: profile.185-227-111-98.cloud-xip.com
- **Port**: 7000 (داخلي)
- **SSL**: Let's Encrypt
- **Redirect**: HTTP → HTTPS تلقائياً

### Nginx Proxy
الموقع يعمل خلف Nginx reverse proxy مع:
- SSL termination
- Gzip compression
- Security headers
- Static file caching
- Error handling

## استكشاف الأخطاء الشائعة

### مشكلة في الاتصال
```bash
# التحقق من البورت
sudo netstat -tlnp | grep :7000

# التحقق من حالة الحاوية
docker ps | grep hossam-portfolio
```

### مشكلة في SSL
```bash
# التحقق من شهادة SSL
sudo certbot certificates

# تجديد الشهادة
sudo certbot renew --dry-run
```

### إعادة تشغيل كاملة
```bash
# إيقاف كامل
docker-compose -f docker-compose.production.yml down

# حذف الصور
docker image rm hossam-portfolio:latest

# إعادة البناء والتشغيل
./deploy.sh
```

