// ============================================================================
//  إعدادات المتجر الخاص المستقل — عدّل هذا الملف فقط عند التسليم للزبون
//  Standalone Private Store Config — edit with the client's Supabase project
// ============================================================================
//
// 1) أنشئ مشروع Supabase جديد خاص بهذا المتجر فقط.
// 2) نفّذ ملف store-setup.sql داخل SQL Editor.
// 3) من Supabase -> Project Settings -> API: انسخ Project URL و anon/publishable key.
// 4) ضع القيم أسفله. (لا تضع service_role key أو أي مفتاح سري هنا أبداً!)
// ============================================================================

window.__STORE_CONFIG__ = {
  supabaseUrl: 'https://rhsauauhconcdbkaeqbc.supabase.co',       // مثال: https://xxxxxxxxxxxx.supabase.co
  supabaseAnonKey: 'sb_publishable_M6pVEy5Kk3SnB8xe-HRyxQ_AeY0E4Aj',   // مثال: eyJhbGci... أو sb_publishable_...
  storeSlug: 'main',     // اسم المتجر في جدول public.stores (الافتراضي: main)
  storeName: '19 BRICO',
  platformMode: false,
  singleStoreMode: true
};