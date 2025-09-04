#!/bin/bash

# سكريبت نشر موقع حسام الشخصي
# يجب تشغيله من مجلد المشروع

set -e

echo "🚀 بدء عملية النشر..."

# التحقق من وجود Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker غير مثبت. يرجى تثبيت Docker أولاً."
    exit 1
fi

# التحقق من وجود Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose غير مثبت. يرجى تثبيت Docker Compose أولاً."
    exit 1
fi

# إيقاف الحاويات القديمة إن وجدت
echo "🛑 إيقاف الحاويات القديمة..."
docker-compose -f docker-compose.production.yml down || true

# حذف الصور القديمة
echo "🗑️ حذف الصور القديمة..."
docker image rm hossam-portfolio:latest || true

# بناء الصور الجديدة
echo "🔨 بناء الصور الجديدة..."
docker-compose -f docker-compose.production.yml build --no-cache

# تشغيل الحاويات
echo "▶️ تشغيل الحاويات..."
docker-compose -f docker-compose.production.yml up -d

# التحقق من حالة الحاويات
echo "✅ التحقق من حالة الحاويات..."
sleep 5
docker-compose -f docker-compose.production.yml ps

# اختبار الاتصال
echo "🔍 اختبار الاتصال..."
if curl -f http://localhost:7000 > /dev/null 2>&1; then
    echo "✅ الموقع يعمل بنجاح على البورت 7000!"
else
    echo "❌ فشل في الاتصال بالموقع. يرجى التحقق من السجلات:"
    docker-compose -f docker-compose.production.yml logs
    exit 1
fi

echo "🎉 تم النشر بنجاح!"
echo "📍 الموقع متاح على: http://localhost:7000"
echo "🌐 الموقع متاح عبر الدومين: https://profile.185-227-111-98.cloud-xip.com"

echo ""
echo "أوامر مفيدة:"
echo "  عرض السجلات: docker-compose -f docker-compose.production.yml logs -f"
echo "  إيقاف الخدمة: docker-compose -f docker-compose.production.yml down"
echo "  إعادة التشغيل: docker-compose -f docker-compose.production.yml restart"

