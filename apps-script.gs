/**
 * 계명문화대학교 2027 글로벌 현장학습 — 사전 수요조사 / 사전문의 수집용 Google Apps Script
 *
 * [설치 방법]
 * 1. Google Sheets에서 새 스프레드시트를 만듭니다. (예: 2027 글로벌 현장학습 사전 수요조사)
 * 2. 상단 메뉴 [확장 프로그램] -> [Apps Script] 를 클릭합니다.
 * 3. 기본 코드를 지우고 이 파일의 내용을 그대로 붙여넣은 뒤 저장합니다.
 * 4. 우측 상단 [배포] -> [새 배포] -> 유형: [웹 앱]
 *    - 실행 주체: 나
 *    - 액세스 권한이 있는 사용자: 모든 사용자
 *    -> [배포] 후 권한 승인, 발급된 `/exec` URL을 복사합니다.
 * 5. index.html 의 `const SHEET_URL = '';` 따옴표 안에 그 주소를 붙여넣습니다.
 *    (guide.html 의 사전문의 양식도 쓰려면 `D.url.inquiry` 에도 같은 주소를 넣습니다.)
 *
 * 응답은 시트 탭 두 개로 나뉘어 쌓입니다.
 *  - '수요조사' 탭: index.html 사전 수요조사
 *  - '사전문의' 탭: guide.html 지원자격 진단 · 사전문의
 */

var SHEETS = {
  survey: {
    name: '수요조사',
    headers: ['접수일시', '이름', '학번', '학과', '학년', '연락처', '이메일',
              '수료학기', '누계평점', '공인어학성적', '어학 시험·점수', '희망국가',
              '참가의향', '설명회 참석', '궁금한 점', '개인정보 동의'],
    keys: ['name', 'studentId', 'dept', 'grade', 'phone', 'email',
           'semester', 'gpa', 'lang', 'langScore', 'country',
           'intent', 'briefing', 'question', 'agree']
  },
  inquiry: {
    name: '사전문의',
    headers: ['접수일시', '이름', '학과', '학번/학년', '연락처', '이수학기', '누계학점',
              '공인어학성적', '관심국가', '취약계층/우대', '진단결과(추천전형)', '문의할 점'],
    keys: ['name', 'dept', 'studentId', 'phone', 'semester', 'gpa',
           'lang', 'country', 'benefit', 'recommendedTrack', 'question']
  }
};

function getSheet_(conf) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(conf.name) || ss.insertSheet(conf.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(conf.headers);
    sheet.getRange(1, 1, 1, conf.headers.length).setFontWeight('bold').setBackground('#eef3fb');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var data = JSON.parse(e.postData.contents);
    var conf = SHEETS[data.type === 'survey' ? 'survey' : 'inquiry'];
    var row = [new Date()].concat(conf.keys.map(function (k) { return data[k] || ''; }));
    getSheet_(conf).appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
