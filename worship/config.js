// 부서별 예배현황 서버(구글 시트) 연결 설정
// 부서마다 구글시트 하나와 그 시트의 앱스 스크립트 웹앱 주소가 하나씩 있습니다.
// apiUrl: 시트 메뉴 [예배현황 > ② 웹앱 주소 확인]에서 복사한 주소 (https://script.google.com/macros/s/…/exec)
// sheetUrl: 그 부서 구글시트 주소 (화면의 [시트 열기] 버튼에 씀)
// apiUrl이 비어 있는 부서는 "아직 연결 안 됨" 안내가 나옵니다.
window.WORSHIP_CONFIG = {
  clientId: '620912991917-2tccdmtgc65t6kh2offurlkuau39ufus.apps.googleusercontent.com', // 두레교회 앱과 같은 구글 OAuth 클라이언트 ID
  depts: {
    '유치부':   { color: '#e3742b', apiUrl: 'https://script.google.com/macros/s/AKfycbxsXsC48Kb-AkJlSEksDexbfGQzOFNa4H7lVHO3Y2YPAbYuTcs3XhFHo-dqjLTu2MOo9g/exec', sheetUrl: 'https://docs.google.com/spreadsheets/d/1uqqre4tyIru4EiXY0K7hICsEN0S6swPupXzBDJbPM9Q/edit' },
    '유년부':   { color: '#1a7f37', apiUrl: 'https://script.google.com/macros/s/AKfycbxmuSzh1vdsz2O18QP8YxFow6pPMCq341UXKiCphsn3j8KCfpFxfw34j-uI-_vCFUqy/exec', sheetUrl: 'https://docs.google.com/spreadsheets/d/1ka1r8_b7m-CK7aB5SjdGficHD8pxFOGa71Vj1lIGyO4/edit' },
    '초등부':   { color: '#bf3989', apiUrl: 'https://script.google.com/macros/s/AKfycbzIfmJynU3tVT63u-htuRm0o1Ks1cFXfXf4yBa8jObOctoCd35yjJ-kuYx6QPyYtRZf/exec', sheetUrl: 'https://docs.google.com/spreadsheets/d/1dCMiIUDbPPGH829Kq7ZJofjzv7gCQh02Xk9hmIYpJ1U/edit' },
    '중고등부': { color: '#0969da', apiUrl: 'https://script.google.com/macros/s/AKfycbw4iGSXqSuDPmSSfcw3btEYmbbngUTBY1nRGwq90c330wwy9O5K4nWDBy2a0WHxy6-p/exec', sheetUrl: 'https://docs.google.com/spreadsheets/d/16FelFam6LTyZXBWwVE7IvOx_d2TQmXoGQR5n_iiLU5s/edit' },
    '대청부':   { color: '#6639ba', apiUrl: 'https://script.google.com/macros/s/AKfycbxTUrlPUJE5_78hWuSEtMDMXK0cASnn1OtLNpzjTe0gGv37B5uT1J0YJX7Ohr8NftF1/exec', sheetUrl: 'https://docs.google.com/spreadsheets/d/1l4NC85pgz0URdBlUI00XdBXQwscmPg4qJK2FiYIxm_U/edit' },
  },
};
