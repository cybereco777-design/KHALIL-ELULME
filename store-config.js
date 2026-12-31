// ============================================================================
//  إعدادات المتجر الخاص المستقل — عدّل هذا الملف فقط عند التسليم للزبون
//  Standalone Private Store Config — Dual Supabase (Store Data + Media Images)
// ============================================================================
//
//  1) المشروع الأول (بيانات المتجر العامة: منتجات، فئات، طلبات، إعدادات، دخول):
//     - ضع رابط ومفتاح المشروع في supabaseUrl و supabaseAnonKey.
//
//  2) المشروع الثاني (اختياري — مخصص لصور المتجر المضغوطة فقط لتخفيف الضغط):
//     - نفّذ القسم الأول من ملف media-storage-setup.sql داخل SQL Editor في مشروع الصور.
//     - ضع رابط ومفتاح مشروع الصور في mediaSupabaseUrl و mediaSupabaseAnonKey.
//     - إذا تركتها فارغة، سيُستخدم المشروع الأول تلقائياً للصور أيضاً.
//
//  تنبيه: لا تضع service_role key أو أي مفتاح سري هنا أبداً!
// ============================================================================

window.__STORE_CONFIG__ = {
  // المشروع الأول: قاعدة بيانات المتجر (النصوص، الطلبات، المستخدمون، الإعدادات)
  supabaseUrl: 'https://rhsauauhconcdbkaeqbc.supabase.co',
  supabaseAnonKey: 'sb_publishable_M6pVEy5Kk3SnB8xe-HRyxQ_AeY0E4Aj',

  // المشروع الثاني (منفصل ومضغوط): تخزين صور المتجر فقط
  mediaSupabaseUrl: '',
  mediaSupabaseAnonKey: '',
  mediaBucket: 'media',

  storeSlug: 'main',
  storeName: '19 BRICO',
  platformMode: false,
  singleStoreMode: true
};