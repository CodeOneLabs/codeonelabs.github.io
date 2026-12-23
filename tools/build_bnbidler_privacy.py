#!/usr/bin/env python3
"""Build both policies with python3 tools/build_bnbidler_privacy.py.

Keep privacy.html in Korean and preserve #support for App Store Connect.
"""
from build_privacy import SITE, EMAIL, MAIL, CSS_VERSION, ROOT, table

DIR = "bnbidler"
GAME = "크아 키우기: 붐힐마을"
LANGS = [
    ("en", "privacy-en.html", "English"),
    ("ko", "privacy.html", "한국어"),
]
PROVIDERS = [
    ("Unity", "https://unity.com/legal/game-player-and-app-user-privacy-policy"),
    ("Apple", "https://www.apple.com/legal/privacy/"),
    ("Google", "https://policies.google.com/privacy"),
    ("Oracle", "https://www.oracle.com/legal/privacy/"),
    ("GitHub", "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"),
]


def links(label):
    return "<ul>" + "".join(
        f'<li><a href="{url}">{name} {label}</a></li>' for name, url in PROVIDERS
    ) + "</ul>"


TEXT = {}
TEXT["ko"] = dict(
    title="개인정보처리방침", game=GAME,
    desc=f"미미게임즈(MeMe Games) {GAME} 개인정보처리방침.",
    nav_label="주요 메뉴", nav_home="홈", nav_privacy="개인정보", contact="문의",
    lang_label="언어",
    body=f"""
<p>미미게임즈(MeMe Games, 이하 “회사”)는 모바일 게임 <strong>{GAME}</strong>과 사전예약 웹사이트를 운영합니다. 이 방침은 게임을 플레이하거나 웹사이트를 방문할 때 회사가 어떤 정보를 왜 처리하는지, 이용자가 무엇을 선택할 수 있는지 설명합니다.</p>
<p class="small">시행일 2026년 12월 24일 · 개인정보처리자 미미게임즈 · 문의 {MAIL}</p>

<h2>1. 처리하는 정보와 목적</h2>
{table(["기능", "정보", "목적"], [
    ["기기 내 저장", "게임 진행 기록, 설정, 로그인 세션", "게임 진행과 설정 유지"],
    ["게스트 로그인", "Unity 플레이어 ID, 인증 세션, 접속 IP 주소, 대략적인 위치 정보", "게스트 계정 식별과 접속 유지"],
    ["클라우드 저장", "플레이어 ID, IP 주소, 진행도, 동료·아이템, 보유 재화, 미션, 저장 시각, 구매 지급·뽑기 기록", "같은 계정의 기록 저장과 동기화"],
    ["닉네임·길드·순위", "플레이어 ID, 닉네임, 최고 스테이지, 대표 캐릭터, 길드 가입·전투·보상 기록, 마지막 접속 시각, 길드 이름·소개·공지", "길드와 우편, 순위 제공, 다른 이용자에게 표시"],
    ["채팅", "플레이어 ID, 닉네임, 순위, 메시지 내용과 보낸 시각, 채널", "대화 전달, 도배와 부적절한 표현 차단"],
    ["채팅 신고와 제재", "신고된 메시지 원문, 채널, 보낸 시각, 신고 사유와 접수 시각, 신고자와 대상자의 해시한 식별자, 제재 종류와 기간", "신고 확인, 이용 제한과 이의제기 처리"],
    ["원격 알림(선택)", "플레이어 ID, 기기 알림 토큰, 운영체제 종류, 알림 설정, 발송 기록", "길드 소식과 보상 알림 발송"],
    ["게임 서버 접속", "접속 IP 주소, 요청 시각 등 접속 정보", "서버 제공, 보안과 장애 대응"],
    ["인앱 구매", "앱 계정 토큰, 상품·거래 ID, 가격, 구매 상태, 앱 설치·세션 식별자, 기기 모델, 운영체제, 언어, 국가·지역", "구매 처리, 상품 지급, 중복 지급 방지와 매출 보고"],
    ["서비스 이용과 오류 확인", "기기·앱 정보, 기능 이용 기록, 요청 결과, 오류 및 충돌 정보", "기능 개선과 장애 대응"],
    ["웹사이트 운영", "접속 IP 주소 등 웹 요청 정보", "웹사이트 제공과 보안"],
    ["문의", "이메일 주소와 문의 내용", "본인 확인과 답변, 요청 처리"],
])}

<h2>2. 게스트 로그인과 클라우드 저장</h2>
<p>게임을 실행하면 Unity Authentication으로 게스트 로그인을 시도합니다. 이름, 이메일 주소, 비밀번호를 입력할 필요가 없습니다. 로그인에 성공하면 Unity Cloud Save로 게임 진행 기록을 동기화합니다.</p>
<p>시작할 때 클라우드 기록을 불러오지 못하면 오프라인 모드로 플레이할 수 있지만, 이때의 진행은 저장되지 않습니다. 앱을 삭제하거나 기기를 바꾸면 기존 게스트 계정에 다시 접속하지 못할 수 있습니다.</p>
<p>로그인과 클라우드 저장 과정에서 계정에 연결된 대략적인 위치 정보가 처리될 수 있습니다. Unity는 접속 IP 주소에서 국가를 추정할 수 있습니다. iOS 앱은 GPS 위치 권한을 요청하지 않습니다.</p>

<h3>2.1 길드, 채팅과 알림</h3>
<p>닉네임, 최고 스테이지 순위, 길드 활동과 채팅 메시지는 다른 이용자에게 표시됩니다. 채팅은 여러 이용자가 함께 보는 공개 대화이므로 개인정보를 입력하지 마세요.</p>
<p>채팅 메시지는 채널에 새로 들어온 이용자에게 최근 대화를 보여 주고 신고를 확인하기 위해 서버 메모리에 최근 10분 동안만 보관합니다. 다른 이용자의 메시지는 <strong>신고</strong> 또는 <strong>숨기기</strong>를 선택할 수 있습니다. 신고하면 해당 메시지의 원문이 서버에 저장되며, 회사가 확인한 뒤 채팅 이용을 제한할 수 있습니다. 제한에 이의가 있으면 {MAIL}로 문의해 주세요.</p>
<p>원격 알림은 이용자가 켠 경우에만 보내며, 게임의 <strong>설정 → 알림</strong> 또는 기기 설정에서 끌 수 있습니다.</p>

<h2>3. 인앱 구매와 광고</h2>
<p>구매는 선택 사항입니다. Apple App Store 또는 Google Play에서 결제를 처리하며 회사는 결제 카드 번호를 받지 않습니다. 게임은 Unity 플레이어 ID와 앱 식별자를 해시한 계정 토큰을 스토어에 보내 주문과 계정을 연결합니다. Unity IAP는 결제 처리와 매출 보고에 필요한 거래·기기 정보를 처리합니다.</p>
<p>게임에 광고가 없으며, 다른 회사의 앱이나 웹사이트에서 이용자의 활동을 추적하지 않습니다.</p>

<h2>4. 보관과 파기</h2>
<ul>
<li>기기에 저장한 진행 기록과 설정은 계정이나 앱 데이터를 삭제할 때까지 보관합니다.</li>
<li>게스트 계정과 클라우드 기록은 계정 삭제가 완료될 때까지 보관합니다. 앱을 지우는 것만으로는 서버 기록이 삭제되지 않습니다.</li>
<li>닉네임과 길드 기록, 알림 토큰은 계정을 삭제하면 게임 서버에서 삭제합니다. 삭제 전에 만든 서버 백업에는 새 백업으로 교체될 때까지 남을 수 있습니다. 보낸 알림의 기록은 약 14일 동안 보관합니다.</li>
<li>신고된 채팅은 접수한 날의 기록에 모아 보관하고 마지막 기록 후 30일이 지나면 삭제합니다. 채팅 제재 기록은 제재가 끝날 때까지 보관하며 이후 정리합니다. 신고와 제재 기록은 계정을 삭제해도 위 기간 동안 남습니다.</li>
<li>최고 스테이지 순위 기록은 계정을 삭제해도 자동으로 삭제되지 않습니다. 아래 문의처로 요청하면 삭제합니다.</li>
<li>게임 서버 접속 기록은 보안과 장애 대응에 필요한 기간만 보관합니다.</li>
<li>스토어의 구매 내역과 Unity IAP의 거래 기록은 게임 계정과 별도로 각 업체의 방침에 따라 보관합니다.</li>
<li>문의 메일은 답변과 후속 처리에 필요한 기간만 보관합니다.</li>
</ul>
<p>보관 기간이 끝나거나 처리 목적을 달성하면 전자 파일을 복구할 수 없는 방법으로 삭제합니다. 법령에 따라 보관해야 하는 정보는 해당 기간 동안 별도로 보관합니다.</p>

<h2>5. 처리 위탁과 제3자 제공</h2>
<p>회사는 다음 업체의 서비스를 이용합니다. 각 업체의 업무와 개인정보처리방침은 아래와 같습니다.</p>
<ul>
<li><strong>Unity Technologies</strong>는 게스트 인증, 클라우드 저장, 순위표, 인앱 구매 지원과 서비스 진단을 담당합니다.</li>
<li><strong>Oracle Corporation</strong>은 길드, 채팅과 알림을 처리하는 게임 서버를 호스팅합니다.</li>
<li><strong>Apple Inc. 및 Google LLC</strong>는 앱 배포, 스토어 결제와 기기 알림 전달(Apple 푸시 알림, Firebase Cloud Messaging)을 처리합니다.</li>
<li><strong>GitHub, Inc.</strong>는 웹사이트를 호스팅합니다.</li>
</ul>
<p>회사는 개인정보를 판매하거나 광고 목적으로 제공하지 않습니다. 게임에서 정보를 전달받는 업체에도 이 방침과 동등한 수준의 보호를 요구합니다.</p>
{links("개인정보처리방침")}

<h2>6. 사전예약 웹사이트</h2>
<p>이 웹사이트는 GitHub Pages에서 제공합니다. 코디와 빌리지 기능을 이용할 때 이메일 주소를 입력할 필요가 없습니다.</p>
<p>닉네임과 코디는 브라우저에 저장되며 사이트 데이터를 지우면 삭제됩니다. 공유 링크와 사진에는 닉네임과 코디가 포함됩니다.</p>

<h2>7. 이용자의 권리와 선택</h2>
<p>게임에서 <strong>설정 → 계정 → 관리 → 계정 삭제 → 삭제하기</strong>를 선택하고 확인하면 클라우드 기록, 닉네임과 길드 기록, 게스트 계정과 기기 내 게임 기록을 삭제합니다. 계정 삭제 뒤에도 남는 기록은 제4항에서 확인할 수 있습니다. 삭제에는 인터넷 연결이 필요합니다.</p>
<p>이용자와 법정대리인은 {MAIL}로 개인정보 열람·정정·삭제·처리 정지를 요청할 수 있습니다. 회사는 필요한 경우 본인 확인을 거쳐 관련 법령이 정한 기간 안에 답변합니다.</p>

<h2>8. 해외 이용자</h2>
<h3>8.1 국외 이전</h3>
<p>회사는 대한민국에 있습니다. 로그인, 저장, 길드, 채팅, 알림, 구매, 웹사이트 접속 시 서비스 제공에 필요한 정보가 네트워크를 통해 아래 업체로 전송될 수 있습니다. 업체별 연락처는 제5항의 개인정보처리방침에서 확인할 수 있습니다.</p>
{table(["이전받는 자", "국가", "항목", "목적", "보유 기간"], [
    ["Unity Technologies", "미국 등 서비스 운영 지역", "플레이어 ID, IP 주소, 게임 기록, 거래·기기·진단 정보", "인증, 저장, 구매 지원과 진단", "계정·저장 기록은 삭제 시까지, 순위 기록은 삭제 요청 시까지, 그 외는 Unity 방침에 따름"],
    ["Oracle Corporation", "일본(도쿄)", "플레이어 ID, 닉네임, 길드 기록, 채팅과 신고 기록, 알림 토큰, 접속 정보", "길드, 채팅과 알림 서버 호스팅", "제4항의 보관 기간에 따름"],
    ["Apple Inc. / Google LLC", "미국 등 서비스 운영 지역", "계정 토큰, 주문 정보, 알림 토큰과 알림 내용", "인앱 결제와 알림 전달", "각 업체 방침에 따름"],
    ["GitHub, Inc.", "미국", "웹사이트 접속 정보", "웹사이트 호스팅과 보안", "GitHub 방침에 따름"],
], wide=True)}
<p>국외 이전에 관한 문의나 거부 요청은 {MAIL}로 보내 주세요. 이전을 거부하면 해당 온라인 기능을 이용하기 어려울 수 있습니다. 오프라인 모드로 플레이할 수 있지만 진행은 저장되지 않습니다.</p>
<h3>8.2 유럽경제지역, 영국, 스위스</h3>
<p>해당 지역의 법령이 적용되는 경우 서비스 제공에 필요한 계약 이행, 보안과 장애 대응을 위한 정당한 이익 및 법적 의무에 따라 정보를 처리합니다. 이용자는 처리에 반대하거나 데이터 이동을 요청하고 관할 감독기관에 민원을 제기할 수 있습니다.</p>
<h3>8.3 미국 캘리포니아 및 기타 주</h3>
<p>회사는 개인정보를 판매하거나 맞춤형 광고를 위해 공유하지 않습니다. 이용자는 직접 또는 대리인을 통해 열람·정정·삭제를 요청할 수 있으며, 권리 행사를 이유로 차별받지 않습니다.</p>
<h3>8.4 대한민국</h3>
<p>개인정보 보호 관련 문의는 미미게임즈({MAIL})에서 담당합니다. 개인정보 침해에 관한 상담은 <a href="https://privacy.kisa.or.kr/">개인정보침해신고센터</a>(118) 또는 <a href="https://www.kopico.go.kr/">개인정보분쟁조정위원회</a>(1833-6972)에 요청할 수 있습니다.</p>

<h2>9. 아동</h2>
<p>대한민국에서 만 14세 미만 아동의 개인정보를 동의에 근거하여 처리할 때에는 법정대리인의 동의가 필요합니다. 법정대리인은 아동의 개인정보에 대한 열람이나 삭제를 요청할 수 있습니다. 필요한 동의 없이 정보가 제공되었다면 회사에 알려 주세요.</p>

<h2>10. 안전성 확보 조치</h2>
<p>회사는 웹사이트와 게임 서버 통신을 암호화합니다. 채팅 신고와 제재 기록에는 플레이어 ID 대신 해시한 식별자를 저장합니다. 게임 계정에 연결된 저장 기록은 로그인한 계정을 기준으로 관리하며, 상품 지급 시 주문의 계정 토큰을 확인합니다.</p>

<h2>11. 방침 변경</h2>
<p>게임이나 관련 법령이 바뀌면 이 방침을 개정하고 상단에 새 시행일을 표시합니다. 중요한 변경 사항은 게임이나 이 웹사이트에서 알립니다.</p>

<h2 id="support">12. 언어와 문의</h2>
<p>이 방침은 한국어와 영어로 제공됩니다. 게임 이용, 계정 삭제, 개인정보 관련 문의는 아래 주소로 보내 주세요. 비밀번호나 결제수단 번호는 보내지 마세요.</p>
<p>미미게임즈 · {MAIL}</p>
""",
)

TEXT["en"] = dict(
    title="Privacy Policy", game=GAME,
    desc=f"Privacy Policy for {GAME} by MeMe Games.",
    nav_label="Main menu", nav_home="Home", nav_privacy="Privacy", contact="Contact",
    lang_label="Language",
    body=f"""
<p>MeMe Games (“we”) operates the mobile game <strong>{GAME}</strong> and its pre-order website. This policy explains what we process when you play the game or visit the website, why we process it and what choices you have.</p>
<p class="small">Effective December 24, 2026 · Controller MeMe Games · Contact {MAIL}</p>

<h2>1. Information we process and why</h2>
{table(["Feature", "Information", "Purpose"], [
    ["Local saves", "Progress, settings and sign-in session", "Keep your progress and preferences"],
    ["Guest sign-in", "Unity Player ID, session, IP address, approximate location", "Identify the guest account and maintain the session"],
    ["Cloud saves", "Player ID, IP address, stage, companions, items, balances, missions, save time, purchase fulfillment and draw records", "Save and sync progress for the same account"],
    ["Nickname, guilds and rankings", "Player ID, nickname, best stage, main character, guild membership, battle and reward records, last active time, guild name, description and notice", "Provide guilds, mail and rankings and display them to other players"],
    ["Chat", "Player ID, nickname, rank, message, time sent and channel", "Deliver messages and block spam and abusive language"],
    ["Chat reports and restrictions", "Text of the reported message, channel, time sent, reason, time received, hashed identifiers of the reporter and the reported player, type and length of restriction", "Review reports, restrict use and handle appeals"],
    ["Push notifications (optional)", "Player ID, device notification token, operating system, notification settings and delivery records", "Send guild and reward notifications"],
    ["Game server connections", "IP address, request time and other connection data", "Operate and secure the servers and resolve issues"],
    ["In-app purchases", "App account token, product and transaction IDs, price, purchase status, installation and session IDs, device model, OS, language and region", "Process purchases, deliver items, prevent duplicates and report revenue"],
    ["Usage and diagnostics", "App and device information, feature usage, request outcomes, errors and crash data", "Improve features and resolve issues"],
    ["Website operation", "Web request data including IP address", "Serve and secure the site"],
    ["Support", "Email address and message", "Verify and respond to requests"],
])}

<h2>2. Guest sign-in and cloud saves</h2>
<p>The game attempts guest sign-in with Unity Authentication at launch. You do not need to enter a name, email address or password. When signed in, Unity Cloud Save syncs your progress.</p>
<p>If your cloud save cannot be loaded at launch, you can play in offline mode, but that progress is not saved. If you delete the app or change devices, you may lose access to your guest account.</p>
<p>Sign-in and cloud saves may involve approximate location linked to your account. Unity may infer your country from your IP address. The iOS app does not ask for GPS location permission.</p>

<h3>2.1 Guilds, chat and notifications</h3>
<p>Other players can see your nickname, best stage rank, guild activity and chat messages. Chat is a public conversation, so please do not share personal information in it.</p>
<p>We keep chat messages in server memory for the last 10 minutes only, to show recent conversation to players joining a channel and to verify reports. You can choose <strong>신고 (Report)</strong> or <strong>숨기기 (Hide)</strong> on another player’s message. Reporting stores the text of that message on our server, and we may restrict chat access after review. To appeal a restriction, contact {MAIL}.</p>
<p>We send push notifications only if you turn them on. You can turn them off under <strong>Settings → Notifications</strong> in the game or in your device settings.</p>

<h2>3. In-app purchases and advertising</h2>
<p>Purchases are optional. The Apple App Store or Google Play handles payment. We do not receive your card number. The game sends the store a token derived by hashing the Unity Player ID and app identifier to associate orders with the account. Unity IAP processes transaction and device data for purchases and revenue reporting.</p>
<p>The game has no ads. We do not track your activity across other companies’ apps or websites.</p>

<h2>4. Storage and retention</h2>
<ul>
<li>Local progress and preferences remain until you delete your account or app data.</li>
<li>We keep the guest account and cloud saves until account deletion completes. Uninstalling the app alone leaves the server records in place.</li>
<li>We delete your nickname, guild records and notification tokens from the game server when you delete your account. Server backups made earlier may contain them until replaced by newer backups. We keep records of sent notifications for about 14 days.</li>
<li>Chat reports are stored in daily files and deleted 30 days after the last entry in the file. Restriction records are kept until the restriction ends and are then cleared. Report and restriction records remain for these periods even if you delete your account.</li>
<li>Your best stage ranking record is not deleted automatically with your account. We delete it on request at the contact address below.</li>
<li>We keep game server connection logs only as long as needed for security and troubleshooting.</li>
<li>Store purchase histories and Unity IAP transaction records are kept separately under each provider’s retention policy.</li>
<li>We keep support email only as long as needed to answer and follow up.</li>
</ul>
<p>We permanently delete electronic records when their retention period ends or their purpose has been fulfilled. Records that must be retained by law are kept separately for the required period.</p>

<h2>5. Service providers and third parties</h2>
<ul>
<li><strong>Unity Technologies</strong> provides guest authentication, cloud saves, leaderboards, in-app purchase support and diagnostics.</li>
<li><strong>Oracle Corporation</strong> hosts the game server for guilds, chat and notifications.</li>
<li><strong>Apple Inc. and Google LLC</strong> distribute the game, handle store purchases and deliver notifications (Apple Push Notification service, Firebase Cloud Messaging).</li>
<li><strong>GitHub, Inc.</strong> hosts the website.</li>
</ul>
<p>We do not sell personal information or provide it for advertising. We require providers receiving data from the game to offer equivalent protection.</p>
{links("Privacy Policy")}

<h2>6. Pre-order website</h2>
<p>GitHub Pages hosts the website. You can use the outfit editor and village without entering an email address. Your browser stores your nickname and outfit until you clear the site data. Shared links and pictures include your nickname and outfit.</p>

<h2>7. Your rights and choices</h2>
<p>While connected, open <strong>Settings → Account → Manage → Delete account → Delete</strong> and confirm. This deletes cloud progress, nickname and guild records, the guest account and local game records. Section 4 lists the records that remain after deletion.</p>
<p>You or your legal representative may request access, correction, deletion or restriction of processing at {MAIL}. We may verify your identity and will respond within the time required by applicable law.</p>

<h2>8. International users</h2>
<h3>8.1 International transfers</h3>
<p>We are based in the Republic of Korea. When you sign in, save, use guilds, chat or notifications, buy items or visit the site, necessary data may be sent over the network to the providers below. Their policies in section 5 include contact information.</p>
{table(["Recipient", "Country", "Information", "Purpose", "Retention"], [
    ["Unity Technologies", "United States and other service regions", "Player ID, IP address, progress, transaction, device and diagnostic data", "Sign-in, storage, purchase support and diagnostics", "Account and saves until deletion, ranking records until deletion is requested, other records per Unity policy"],
    ["Oracle Corporation", "Japan (Tokyo)", "Player ID, nickname, guild records, chat and report records, notification token, connection data", "Hosting for guilds, chat and notifications", "See section 4"],
    ["Apple Inc. / Google LLC", "United States and other service regions", "Account token, order information, notification token and content", "Store purchases and notification delivery", "Per provider policy"],
    ["GitHub, Inc.", "United States", "Web request data", "Hosting and security", "Per GitHub policy"],
], wide=True)}
<p>Contact {MAIL} to ask about or object to transfers. Some online features may then be unavailable. You can play in offline mode, but progress is not saved.</p>
<h3>8.2 EEA, United Kingdom and Switzerland</h3>
<p>Where applicable, we rely on contract performance for the service, legitimate interests for security and troubleshooting, and legal obligations. You may object to processing, request data portability and complain to a supervisory authority.</p>
<h3>8.3 California and other U.S. states</h3>
<p>We do not sell personal information or share it for targeted advertising. You or an authorized agent may request access, correction or deletion without discrimination.</p>
<h3>8.4 Republic of Korea</h3>
<p>Contact MeMe Games at {MAIL} about privacy. You may also contact the <a href="https://privacy.kisa.or.kr/">Privacy Infringement Report Center</a> (118) or the <a href="https://www.kopico.go.kr/">Personal Information Dispute Mediation Committee</a> (1833-6972).</p>

<h2>9. Children</h2>
<p>In Korea, processing the personal information of a child under 14 on the basis of consent requires consent from a legal guardian. Guardians can request access or deletion. Contact us if information was provided without the required consent.</p>

<h2>10. Security</h2>
<p>Traffic to the website and game servers is encrypted. Chat report and restriction records store a hashed identifier instead of the Player ID. We manage cloud saves under the signed-in account and check the order’s account token before granting purchases.</p>

<h2>11. Changes to this policy</h2>
<p>We update this policy when the game or the law changes and post the new effective date above. We will announce significant changes in the game or on this site.</p>

<h2 id="support">12. Languages and contact</h2>
<p>This policy is available in Korean and English. For game support, account deletion or privacy requests, use the email address below. Please do not send passwords or payment details.</p>
<p>MeMe Games · {MAIL}</p>
""",
)


def lang_switcher(current, label):
    items = []
    for code, file, name in LANGS:
        cur = ' aria-current="page"' if code == current else ""
        items.append(f'<a href="{file}" hreflang="{code}" lang="{code}"{cur}>{name}</a>')
    return f'<p class="langs" role="navigation" aria-label="{label}">' + " <span aria-hidden=\"true\">·</span> ".join(items) + "</p>"


def page(code, file):
    t = TEXT[code]
    alternates = "".join(f'<link rel="alternate" hreflang="{c}" href="{SITE}/{DIR}/{f}">' for c, f, _ in LANGS)
    alternates += f'<link rel="alternate" hreflang="x-default" href="{SITE}/{DIR}/privacy.html">'
    body = " ".join(line.strip() for line in t["body"].strip().splitlines() if line.strip())
    return (
        f'<!doctype html><html lang="{code}"><head><meta charset="utf-8">'
        f'<meta name="viewport" content="width=device-width,initial-scale=1">'
        f'<meta name="description" content="{t["desc"]}"><title>{t["title"]} · {GAME} · MeMe Games</title>'
        f'<link rel="canonical" href="{SITE}/{DIR}/{file}">{alternates}'
        f'<link rel="icon" type="image/png" href="./assets/ui/icon.png"><link rel="stylesheet" href="../style.css?v={CSS_VERSION}"></head><body>'
        f'<nav aria-label="{t["nav_label"]}"><a class="brand" href="../index.html">MeMe Games / {GAME}</a>'
        f'<div><a href="../index.html">{t["nav_home"]}</a><a href="{file}">{t["nav_privacy"]}</a></div></nav>'
        f'<main class="policy"><span class="eyebrow">PRIVACY</span><h1>{t["title"]}</h1>'
        f'{lang_switcher(code, t["lang_label"])}{body}</main>'
        f'<footer><span>© 2026 MeMe Games · {t["game"]}</span>'
        f'<span><a href="{file}">{t["title"]}</a> · <a href="mailto:{EMAIL}">{t["contact"]}</a></span></footer>'
        f"</body></html>\n"
    )


if __name__ == "__main__":
    (ROOT / DIR).mkdir(exist_ok=True)
    for code, file, _ in LANGS:
        (ROOT / DIR / file).write_text(page(code, file), encoding="utf-8")
        print("wrote", f"{DIR}/{file}")
