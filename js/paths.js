// Helper tính đường dẫn tương đối theo vị trí module js/paths.js
// Giúp ứng dụng chạy ổn định cả trên localhost lẫn GitHub Pages (subpath)

const ROOT_URL = new URL('../', import.meta.url);

export function rootUrl(relPath = '') {
  return new URL(relPath.replace(/^\/+/, ''), ROOT_URL).href;
}

export function pageUrl(pagePath) {
  // pagePath ví dụ: 'student/lesson.html?id=2#bai-2-2-4' hoặc 'index.html'
  if (pagePath === 'index.html' || pagePath.startsWith('index.html?')) {
    return rootUrl(pagePath);
  }
  return rootUrl(`pages/${pagePath.replace(/^\/+/, '')}`);
}

export function dbUrl() {
  return rootUrl('db.json');
}
