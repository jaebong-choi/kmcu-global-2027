/**
 * 계명문화대학교 2027 글로벌 현장학습 사전모집 진단 & 문의 수집용 Google Apps Script
 * 
 * [설치 방법]
 * 1. Google Sheets에서 새 스프레드시트를 만듭니다. (예: 2027 글로벌 현장학습 사전모집 문의)
 * 2. 상단 메뉴 [확장 프로그램] -> [Apps Script] 를 클릭합니다.
 * 3. 기본 코드를 지우고 이 파일의 내용을 그대로 붙여넣은 뒤 저장합니다.
 * 4. 우측 상단 [배포] -> [새 배포] -> 유형: [웹 앱]
 *    - 실행 주체: 나
 *    - 액세스 권한이 있는 사용자: 모든 사용자
 *    -> [배포] 후 발급된 `/exec` URL을 index.html의 `D.url.inquiry`에 붙여넣으면 자동 수집됩니다.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    // 첫 실행 시 헤더 자동 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        '접수일시',
        '이름',
        '학과',
        '학번/학년',
        '연락처',
        '이수학기',
        '누계학점',
        '공인어학성적',
        '관심국가',
        '취약계층/우대',
        '진단결과(추천전형)',
        '문의할 점'
      ]);
      sheet.getRange(1, 1, 1, 12).setFontWeight('bold').setBackground('#eef3fb');
    }

    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date(),
      data.name || '',
      data.dept || '',
      data.studentId || '',
      data.phone || '',
      data.semester || '',
      data.gpa || '',
      data.lang || '',
      data.country || '',
      data.benefit || '',
      data.recommendedTrack || '',
      data.question || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
