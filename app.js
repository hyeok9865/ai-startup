(function () {
  const STORAGE_KEY = 'round_standalone_v2';

  const THEMES = ['전체', '와인·라운지', '티타임', '뮤직·캐주얼', '진지한 만남', '돌싱'];

  const EVENTS = [
    {
      id: 'seongsu-sat', theme: '와인·라운지', title: '성수 저녁 6:6 로테이션', area: '성수동 라운지 르솔',
      date: '2027년 1월 16일 (토) 19:00', ageRange: '26 ~ 34세',
      price: '남 45,000원 / 여 35,000원', seatsM: { current: 5, total: 6 }, seatsF: { current: 6, total: 6 },
      mood: '와인 & 핑거푸드 · 차분한 대화 중심', badge: '마감 임박',
      companiesInRoom: ['카카오', '네이버', '삼성전자']
    },
    {
      id: 'gangnam-sun', theme: '티타임', title: '강남 오후 티타임 6:6', area: '신논현 북카페 아워',
      date: '2027년 1월 17일 (일) 15:00', ageRange: '28 ~ 37세',
      price: '남 42,000원 / 여 32,000원', seatsM: { current: 4, total: 6 }, seatsF: { current: 4, total: 6 },
      mood: '스페셜티 커피 · 직장인 주말 모임', badge: '모집 중',
      companiesInRoom: ['현대자동차', '쿠팡']
    },
    {
      id: 'euljiro-fri', theme: '뮤직·캐주얼', title: '을지로 금요 밤 6:6', area: '을지로3가 뮤직바 노크',
      date: '2027년 1월 22일 (금) 20:00', ageRange: '24 ~ 31세',
      price: '남 40,000원 / 여 30,000원', seatsM: { current: 3, total: 6 }, seatsF: { current: 5, total: 6 },
      mood: 'LP 음악 · 편안한 캐주얼 토크', badge: '얼리버드',
      companiesInRoom: ['토스', '라인']
    },
    {
      id: 'hannam-sat', theme: '진지한 만남', title: '한남 진지한 인연 6:6', area: '한남동 살롱 마레',
      date: '2027년 1월 23일 (토) 18:00', ageRange: '30 ~ 39세',
      price: '남 55,000원 / 여 45,000원', seatsM: { current: 5, total: 6 }, seatsF: { current: 5, total: 6 },
      mood: '결혼관·가족관 카드 포함 · 직장 인증 필수', badge: '인증 필수',
      companiesInRoom: ['LG전자', 'SK텔레콤']
    },
    {
      id: 'yeouido-sun', theme: '돌싱', title: '여의도 돌싱 편안한 6:6', area: '여의도 카페 브릿지',
      date: '2027년 1월 24일 (일) 16:00', ageRange: '32 ~ 44세',
      price: '남 48,000원 / 여 38,000원', seatsM: { current: 4, total: 6 }, seatsF: { current: 4, total: 6 },
      mood: '혼인관계 증빙 확인 · 비슷한 경험의 진중한 대화', badge: '신규 오픈',
      companiesInRoom: ['신한은행', 'KB국민']
    }
  ];

  const INTEREST_OPTIONS = [
    '카페투어', '러닝·헬스', '전시·미술', '영화·OTT', '요리·맛집', '와인·위스키',
    '독서', '등산·캠핑', '여행', '음악·공연', '사진', '보드게임'
  ];

  const QUICK_TAGS = [
    '대화가 잘 통함', '웃는 모습이 좋음', '유머 감각', '경청을 잘함',
    '가치관 공감', '스타일이 좋음', '차분한 분위기', '센스 있음',
    '취미가 겹침', '조금 어색했음'
  ];

  const RATING_OPTIONS = [
    { value: 5, label: '꼭 다시' },
    { value: 4, label: '호감' },
    { value: 3, label: '보통' },
    { value: 2, label: '글쎄' },
    { value: 1, label: '패스' }
  ];

  const MBTI_LIST = [
    'ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP',
    'ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'
  ];

  const ICEBREAKERS = [
    '요즘 퇴근하고 나서 가장 즐겁게 보내는 시간은 언제인가요?',
    '이번 주말에 딱 하루 아무 약속이 없다면 뭘 하고 싶으세요?',
    '최근에 다녀온 곳 중 친구에게 꼭 추천하고 싶은 공간이나 식당이 있나요?',
    '연애할 때 상대방에게 가장 고마웠던 사소한 습관이 있다면요?',
    '스스로 생각하는 나의 반전 매력 한 가지는 무엇인가요?',
    '올해 꼭 이루고 싶은 작은 버킷리스트가 있다면 알려주세요.',
    '스트레스를 받을 때 나만의 회복 루틴은 어떤 편인가요?',
    '여행 스타일은 철저한 계획파인가요, 기분 따라 움직이는 자유파인가요?',
    '첫 만남에서 은근히 눈여겨보는 포인트가 있으세요?',
    '가장 최근에 크게 웃었던 기억이 언제인지 떠오르시나요?'
  ];

  const DEFAULT_PARTICIPANTS = [
    {
      id: 'F-01', code: '#1', name: '서연', gender: 'F', birthYear: 1996, job: '브랜드 마케터', area: '성동구',
      mbti: 'ENFP', height: '165cm', verified: { identity: true, job: true },
      interests: ['카페투어', '전시·미술', '와인·위스키', '여행'],
      intro: '새로운 전시와 골목 카페 찾는 걸 좋아해요. 편하게 웃으면서 이야기해요.',
      appearanceHint: '아이보리 니트, 짧은 단발, 왼쪽 보조개',
      contact: '010-2910-4412', safeChannel: 'open.kakao.com/o/round-safe-f01',
      mutualNote: '전시 이야기 너무 즐거웠어요! 주말에 성수 카페 같이 가요.',
      likesMeRank: 1
    },
    {
      id: 'F-02', code: '#2', name: '지우', gender: 'F', birthYear: 1995, job: 'UX 디자이너', area: '마포구',
      mbti: 'INFJ', height: '163cm', verified: { identity: true, job: true },
      interests: ['독서', '영화·OTT', '사진', '카페투어'],
      intro: '깊은 대화를 좋아하고, 필름 카메라 들고 산책하는 주말을 사랑합니다.',
      appearanceHint: '블랙 자켓, 얇은 은테 안경',
      contact: '010-8832-1904', safeChannel: 'open.kakao.com/o/round-safe-f02',
      mutualNote: '차분하게 잘 들어주셔서 편안했어요. 다음에도 이야기 나눠요!',
      likesMeRank: 2
    },
    {
      id: 'F-03', code: '#3', name: '하은', gender: 'F', birthYear: 1997, job: '제약사 연구원', area: '송파구',
      mbti: 'ISFJ', height: '161cm', verified: { identity: true, job: true },
      interests: ['요리·맛집', '러닝·헬스', '여행', '보드게임'],
      intro: '한강 러닝하고 맛있는 거 먹는 게 행복이에요. 밝고 다정한 분과 만나고 싶어요.',
      appearanceHint: '베이지 트렌치, 묶은 머리',
      contact: '010-4721-3309', safeChannel: 'open.kakao.com/o/round-safe-f03',
      mutualNote: '러닝 코스 추천 기대할게요 :)',
      likesMeRank: 0
    },
    {
      id: 'F-04', code: '#4', name: '예린', gender: 'F', birthYear: 1994, job: '변호사', area: '강남구',
      mbti: 'ENTJ', height: '168cm', verified: { identity: true, job: true },
      interests: ['와인·위스키', '등산·캠핑', '음악·공연', '여행'],
      intro: '일할 땐 집중하지만 쉬는 날엔 재즈 공연이나 와인바에 자주 가요.',
      appearanceHint: '버건디 블라우스, 진주 귀걸이',
      contact: '010-6115-8023', safeChannel: 'open.kakao.com/o/round-safe-f04',
      mutualNote: '재즈바 이야기 반가웠어요!',
      likesMeRank: 0
    },
    {
      id: 'F-05', code: '#5', name: '민서', gender: 'F', birthYear: 1996, job: '초등학교 교사', area: '광진구',
      mbti: 'ESFJ', height: '164cm', verified: { identity: true, job: true },
      interests: ['요리·맛집', '카페투어', '영화·OTT', '사진'],
      intro: '소소한 일상을 잘 공유하고, 서로 배려할 수 있는 따뜻한 연애를 꿈꿔요.',
      appearanceHint: '하늘색 가디건, 웨이브 긴 머리',
      contact: '010-7259-5501', safeChannel: 'open.kakao.com/o/round-safe-f05',
      mutualNote: '대화하는 내내 웃어서 시간 가는 줄 몰랐어요.',
      likesMeRank: 1
    },
    {
      id: 'F-06', code: '#6', name: '수아', gender: 'F', birthYear: 1998, job: '영상 PD', area: '용산구',
      mbti: 'ISTP', height: '166cm', verified: { identity: true, job: false },
      interests: ['음악·공연', '영화·OTT', '러닝·헬스', '전시·미술'],
      intro: '솔직하고 담백한 편이에요. 취향이 겹치는 편안한 인연을 찾고 있어요.',
      appearanceHint: '올리브 셔츠, 시계 포인트',
      contact: '010-9043-1288', safeChannel: 'open.kakao.com/o/round-safe-f06',
      mutualNote: '영화 취향이 꽤 겹쳐서 신기했어요!',
      likesMeRank: 0
    }
  ];

  const DEFAULT_MEN = [
    { id: 'M-01', name: '도현', job: '데이터 분석가', voted: true },
    { id: 'M-02', name: '시우', job: '건축가', voted: true },
    { id: 'M-03', name: '민준', job: '프로덕트 매니저', voted: false },
    { id: 'M-04', name: '준호', job: '회계사', voted: true },
    { id: 'M-05', name: '태윤', job: '프론트엔드 개발자', voted: true },
    { id: 'M-06', name: '우진', job: 'MD / 기획자', voted: true }
  ];

  const DEFAULT_APPLICATIONS = [
    { id: 'APP-101', name: '정민', gender: 'M', birthYear: 1995, job: '소프트웨어 엔지니어', area: '분당', authStatus: '서류검토', rsvp: '미응답', avoidFlag: '없음', status: '대기', appliedAt: '2026-12-27 18:22' },
    { id: 'APP-102', name: '다은', gender: 'F', birthYear: 1996, job: '약사', area: '잠실', authStatus: '직장인증', rsvp: '확정', avoidFlag: '없음', status: '승인', appliedAt: '2026-12-27 21:05' },
    { id: 'APP-103', name: '현우', gender: 'M', birthYear: 1994, job: '마케터', area: '성수', authStatus: '직장인증', rsvp: '확정', avoidFlag: '중복 1건', status: '승인', appliedAt: '2026-12-28 11:40' }
  ];

  function createDefaultState() {
    return {
      theme: 'light',
      activeTab: 'apply',
      themeFilter: '전체',
      selectedEventId: 'seongsu-sat',
      applyStep: 'form',
      currentUser: {
        id: 'M-03', code: '남3', name: '민준', gender: 'M', birthYear: 1995,
        phone: '010-1234-5678', job: '프로덕트 매니저', area: '성동구',
        mbti: 'ENFJ', height: '178cm',
        interests: ['카페투어', '전시·미술', '와인·위스키', '러닝·헬스'],
        intro: '일상을 잘 나누고 함께 맛있는 곳 찾아다니는 걸 좋아합니다.',
        firstQuestion: '주말에 가장 자주 가는 동네가 어디인가요?',
        applied: true, ticketCode: 'RND-270116-M03',
        rsvp: '미응답', // '미응답' | '확정' | '불참'
        auth: {
          identity: true,
          jobMethod: 'health', // 'health' | 'doc' | 'none'
          jobVerified: true,
          singleConfirmed: true
        },
        avoidance: {
          enabled: true,
          excludePastMeetings: true,
          companies: ['토스', '현대자동차'],
          companyDraft: ''
        }
      },
      currentRound: 1,
      rotateView: 'focus',
      listFilter: 'all',
      listSearch: '',
      icebreakerIdx: 0,
      timer: { durationSec: 720, remainingSec: 720, running: false, soundOn: true },
      participants: JSON.parse(JSON.stringify(DEFAULT_PARTICIPANTS)),
      men: JSON.parse(JSON.stringify(DEFAULT_MEN)),
      applications: JSON.parse(JSON.stringify(DEFAULT_APPLICATIONS)),
      safetyReports: [],
      notes: {
        'F-01': {
          rating: 5,
          tags: ['대화가 잘 통함', '웃는 모습이 좋음', '취미가 겹침'],
          clue: '아이보리 니트, 짧은 단발, 왼쪽 보조개',
          memo: '성수 전시회 자주 가신다고 함. 다음 주 국립현대미술관 전시 이야기 공감대 큼.'
        },
        'F-02': {
          rating: 4,
          tags: ['경청을 잘함', '차분한 분위기'],
          clue: '블랙 자켓, 얇은 은테 안경',
          memo: '필름 카메라로 한강 노을 찍는 취미. 목소리가 차분하고 대화가 편안했음.'
        },
        'F-03': {
          rating: 3,
          tags: ['취미가 겹침'],
          clue: '베이지 트렌치, 묶은 머리',
          memo: '주말 러닝 크루 활동 중. 밝은 에너지가 좋음.'
        }
      },
      selection: {
        picks: ['F-01', 'F-02'],
        exchangeMode: 'safe', // 'safe' | 'direct'
        message: '오늘 대화 정말 즐거웠어요. 편하실 때 커피 한 잔 해요!',
        submitted: false,
        revealed: false
      },
      moreTab: 'schedule',
      guideCardIdx: 0,
      hostMatchingPublished: true,
      dynamicRecommendationOn: true,
      cloudMatches: null
    };
  }

  let state = loadState();
  let timerInterval = null;
  let modalCallback = null;
  let toastTimeout = null;

  // ------------------------------------------------------------------
  // Supabase 실시간 동기화 레이어
  //  - 행사 세션(라운드·타이머·결과 공개)은 Realtime으로 구독한다.
  //  - 네트워크가 없거나 연결 설정이 비어 있으면 기존 localStorage 데모로 자동 폴백.
  // ------------------------------------------------------------------
  const cloud = {
    client: null,
    ready: false,
    channel: null,
    slug: 'seongsu-sat',
    noteTimers: {}
  };

  function getClientKey() {
    return (state.currentUser && state.currentUser.id) || 'M-03';
  }

  function currentSlug() {
    return state.selectedEventId || 'seongsu-sat';
  }

  async function cloudRpc(fnName, params) {
    if (!cloud.ready || !cloud.client) return { ok: false, skipped: true };
    try {
      const { data, error } = await cloud.client.rpc(fnName, params);
      if (error) { console.warn('[ROUND] rpc ' + fnName + ' failed:', error.message); return { ok: false, error: error.message }; }
      return { ok: true, data };
    } catch (e) {
      console.warn('[ROUND] rpc ' + fnName + ' error:', e);
      return { ok: false, error: String(e) };
    }
  }

  function remainingFromRow(row) {
    let rem = Number(row.timer_remaining_sec ?? state.timer.durationSec);
    if (row.timer_running && row.timer_started_at) {
      const elapsed = Math.floor((Date.now() - new Date(row.timer_started_at).getTime()) / 1000);
      rem = rem - elapsed;
    }
    return Math.max(0, Number.isFinite(rem) ? rem : 0);
  }

  function applySessionRow(row, opts) {
    if (!row) return;
    const silent = opts && opts.silent;
    state.currentRound = Math.max(1, Number(row.current_round) || 1);
    state.timer.durationSec = Number(row.timer_duration_sec) || state.timer.durationSec;
    state.timer.remainingSec = remainingFromRow(row);
    state.hostMatchingPublished = !!row.matching_published;

    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    state.timer.running = false;
    if (row.timer_running && state.timer.remainingSec > 0) startTimer();

    saveState();
    if (!silent) render();

    if (state.hostMatchingPublished && state.selection.submitted && !Array.isArray(state.cloudMatches)) {
      cloudRefreshMatches();
    }
  }

  async function cloudLoadSession() {
    if (!cloud.ready) return;
    try {
      const { data, error } = await cloud.client
        .from('round_sessions')
        .select('*')
        .eq('slug', cloud.slug)
        .maybeSingle();
      if (error) { console.warn('[ROUND] session load failed:', error.message); return; }
      if (data) applySessionRow(data);
    } catch (e) { console.warn('[ROUND] session load error:', e); }
  }

  function subscribeSessionRealtime() {
    if (!cloud.ready || cloud.channel) return;
    try {
      cloud.channel = cloud.client
        .channel('round-session-' + cloud.slug)
        .on('postgres_changes', {
          event: 'UPDATE', schema: 'public', table: 'round_sessions', filter: 'slug=eq.' + cloud.slug
        }, payload => { if (payload && payload.new) applySessionRow(payload.new); })
        .subscribe(status => { if (status === 'CHANNEL_ERROR') console.warn('[ROUND] realtime channel error'); });
    } catch (e) { console.warn('[ROUND] realtime subscribe error:', e); }
  }

  function cloudPushSession() {
    if (!cloud.ready) return;
    cloudRpc('host_update_session', {
      p_slug: cloud.slug,
      p_current_round: state.currentRound,
      p_timer_duration_sec: state.timer.durationSec,
      p_timer_remaining_sec: state.timer.remainingSec,
      p_timer_running: !!state.timer.running,
      p_matching_published: !!state.hostMatchingPublished
    });
  }

  function cloudSaveNote(targetKey) {
    if (!cloud.ready) return;
    clearTimeout(cloud.noteTimers[targetKey]);
    cloud.noteTimers[targetKey] = setTimeout(() => {
      const n = state.notes[targetKey] || { rating: 0, tags: [], clue: '', memo: '' };
      cloudRpc('save_round_note', {
        p_session_id: cloud.slug,
        p_author_key: getClientKey(),
        p_target_key: targetKey,
        p_rating: n.rating || 0,
        p_tags: n.tags || [],
        p_clue: n.clue || '',
        p_memo: n.memo || ''
      });
    }, 450);
  }

  async function cloudLoadMyNotes() {
    if (!cloud.ready) return;
    const res = await cloudRpc('get_my_round_notes', { p_session_id: cloud.slug, p_author_key: getClientKey() });
    if (!res.ok || !Array.isArray(res.data) || res.data.length === 0) return;
    res.data.forEach(row => {
      state.notes[row.target_key] = {
        rating: row.rating || 0,
        tags: row.tags || [],
        clue: row.clue || '',
        memo: row.memo || ''
      };
    });
    saveState(); render();
  }

  function cloudSubmitApplication() {
    if (!cloud.ready) return;
    const u = state.currentUser;
    cloudRpc('submit_round_application', {
      p_session_id: cloud.slug,
      p_client_key: getClientKey(),
      p_payload: {
        code: u.code, name: u.name, gender: u.gender, birth_year: u.birthYear,
        job: u.job, area: u.area, mbti: u.mbti, height: u.height,
        interests: u.interests || [], intro: u.intro, first_question: u.firstQuestion,
        rsvp: u.rsvp || '미응답',
        auth_identity: !!(u.auth && u.auth.identity),
        auth_job_method: (u.auth && u.auth.jobMethod) || 'none',
        auth_job_verified: !!(u.auth && u.auth.jobVerified),
        single_confirmed: !!(u.auth && u.auth.singleConfirmed),
        avoid_enabled: !!(u.avoidance && u.avoidance.enabled),
        avoid_companies: (u.avoidance && u.avoidance.companies) || [],
        contact: u.phone || null,
        safe_channel: u.safeChannel || null,
        status: '승인'
      }
    });
  }

  function cloudUpdateRsvp(status) {
    if (!cloud.ready) return;
    cloudRpc('update_round_rsvp', { p_session_id: cloud.slug, p_client_key: getClientKey(), p_rsvp: status });
  }

  function cloudSaveSafetyReport(report) {
    if (!cloud.ready || !cloud.client) return;
    cloud.client.from('round_safety_reports').insert({
      session_id: cloud.slug,
      reporter_key: getClientKey(),
      target_code: report.partnerCode,
      target_name: report.partnerName,
      reason: report.reason,
      detail: report.detail
    }).then(({ error }) => { if (error) console.warn('[ROUND] safety report insert:', error.message); });
  }

  async function cloudSubmitSelections() {
    if (!cloud.ready) return;
    const picks = (state.selection.picks || []).map(pid => {
      const p = state.participants.find(x => x.id === pid) || { id: pid, code: '', name: '' };
      return { target_key: p.id, target_code: p.code, target_name: p.name };
    }).filter(p => p.target_key);
    if (picks.length === 0) return;
    const u = state.currentUser;
    const res = await cloudRpc('submit_round_selections', {
      p_session_id: cloud.slug,
      p_picker_key: getClientKey(),
      p_picks: picks,
      p_exchange_mode: state.selection.exchangeMode || 'safe',
      p_message: state.selection.message || '',
      p_contact: u.phone || null,
      p_safe_channel: u.safeChannel || null,
      p_picker_code: u.code || null,
      p_picker_name: u.name || null
    });
    if (res.ok) await cloudRefreshMatches();
  }

  async function cloudRefreshMatches() {
    if (!cloud.ready) return;
    const res = await cloudRpc('get_my_mutual_matches', { p_session_id: cloud.slug, p_user_key: getClientKey() });
    if (!res.ok) return;
    const rows = Array.isArray(res.data) ? res.data : [];
    state.cloudMatches = rows.map(r => ({
      targetKey: r.target_key, targetCode: r.target_code, targetName: r.target_name,
      myRank: r.my_rank, theirRank: r.their_rank, exchangeMode: r.exchange_mode,
      contact: r.contact, safeChannel: r.safe_channel, message: r.their_message || ''
    }));
    saveState(); render();
  }

  function cloudInit() {
    try {
      const cfg = window.ROUND_SUPABASE || {};
      if (!cfg.url || !cfg.anonKey || !window.supabase || !window.supabase.createClient) {
        console.warn('[ROUND] Supabase CDN/config missing — 로컬 데모로 동작합니다.');
        return;
      }
      cloud.client = window.supabase.createClient(cfg.url, cfg.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false }
      });
      cloud.ready = true;
      cloud.slug = currentSlug();
      cloudLoadSession();
      subscribeSessionRealtime();
      cloudLoadMyNotes();
      if (Array.isArray(state.cloudMatches) && state.selection.submitted) cloudRefreshMatches();
    } catch (e) {
      console.warn('[ROUND] Supabase init skipped:', e);
      cloud.ready = false;
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return Object.assign(def, parsed, {
        currentUser: Object.assign(def.currentUser, parsed.currentUser || {}, {
          auth: Object.assign(def.currentUser.auth, (parsed.currentUser && parsed.currentUser.auth) || {}),
          avoidance: Object.assign(def.currentUser.avoidance, (parsed.currentUser && parsed.currentUser.avoidance) || {})
        }),
        timer: Object.assign(def.timer, parsed.timer || {}, { running: false }),
        selection: Object.assign(def.selection, parsed.selection || {})
      });
    } catch { return createDefaultState(); }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function calcAge(y) { return 2027 - Number(y || 1995); }
  function formatTime(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }
  function getActiveEvent() { return EVENTS.find(e => e.id === state.selectedEventId) || EVENTS[0]; }
  function getPartner() { return state.participants[Math.max(0, Math.min(state.participants.length - 1, state.currentRound - 1))]; }
  function getNote(pid) {
    if (!state.notes[pid]) state.notes[pid] = { rating: 0, tags: [], clue: '', memo: '' };
    return state.notes[pid];
  }
  function getShared(p) {
    const mine = new Set(state.currentUser.interests || []);
    return (p.interests || []).filter(t => mine.has(t));
  }

  function getAvoidConflicts(ev) {
    const av = state.currentUser.avoidance || {};
    if (!av.enabled || !ev) return [];
    const list = (av.companies || []).map(c => c.trim().toLowerCase()).filter(Boolean);
    return (ev.companiesInRoom || []).filter(c => list.includes(c.toLowerCase()));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function openModal(title, bodyHtml, onConfirm, confirmLabel) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-confirm').textContent = confirmLabel || '확인';
    document.getElementById('modal-backdrop').hidden = false;
    modalCallback = onConfirm;
  }

  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    modalCallback = null;
  }

  function playChime() {
    if (!state.timer.soundOn) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.62);
    } catch { /* ignore */ }
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    state.timer.running = false;
  }

  function startTimer() {
    if (timerInterval) return;
    state.timer.running = true;
    timerInterval = setInterval(() => {
      if (state.timer.remainingSec > 0) {
        state.timer.remainingSec--;
        const disp = document.getElementById('live-timer-display');
        if (disp) {
          disp.textContent = formatTime(state.timer.remainingSec);
          disp.classList.toggle('timer-urgent', state.timer.remainingSec <= 60 && state.timer.remainingSec > 0);
        }
        const bar = document.getElementById('live-timer-bar');
        if (bar) bar.style.width = `${Math.max(0, Math.min(100, (state.timer.remainingSec / state.timer.durationSec) * 100))}%`;
        if (state.timer.remainingSec === 60) { playChime(); showToast('라운드 종료 1분 전입니다. 메모를 마무리해 주세요!'); }
      } else {
        stopTimer(); playChime(); showToast('라운드 종료! 다음 테이블로 이동해 주세요.'); render();
      }
    }, 1000);
  }

  function computeMatchingResults() {
    let myMatches;
    if (Array.isArray(state.cloudMatches)) {
      // Supabase RPC(get_my_mutual_matches) 결과 — 서로 선택한 상대만 내려온다.
      myMatches = state.cloudMatches.map(cm => ({
        partner: state.participants.find(x => x.id === cm.targetKey) || {
          id: cm.targetKey, code: cm.targetCode || '', name: cm.targetName || '', birthYear: 1995,
          job: '', interests: [], mutualNote: cm.message || '', contact: cm.contact, safeChannel: cm.safeChannel
        },
        myRank: cm.myRank, theirRank: cm.theirRank, matched: true,
        shareVia: cm.exchangeMode === 'direct' ? 'direct' : 'safe',
        contact: cm.contact, safeChannel: cm.safeChannel, message: cm.message || ''
      }));
    } else {
      myMatches = (state.selection.picks || []).map((pid, idx) => {
        const p = state.participants.find(x => x.id === pid);
        return p ? { partner: p, myRank: idx + 1, theirRank: p.likesMeRank || 0, matched: p.likesMeRank > 0 } : null;
      }).filter(Boolean);
    }

    const allPairs = [];
    myMatches.forEach(m => {
      if (m.matched && state.selection.submitted) {
        allPairs.push({ male: `${state.currentUser.name} (나)`, female: m.partner.name, rankInfo: `${m.myRank}순위 ↔ ${m.theirRank}순위`, isMine: true });
      }
    });
    allPairs.push(
      { male: '도현', female: '하은', rankInfo: '1순위 ↔ 1순위', isMine: false },
      { male: '시우', female: '예린', rankInfo: '1순위 ↔ 2순위', isMine: false },
      { male: '태윤', female: '수아', rankInfo: '1순위 ↔ 1순위', isMine: false }
    );

    const tagCounts = {};
    Object.values(state.notes).forEach(n => (n.tags || []).forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
    const topTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return { myMatches, allPairs, topTags };
  }

  function generateTableSchedule() {
    const tables = ['A', 'B', 'C', 'D', 'E', 'F'];
    const rounds = [];
    for (let r = 0; r < 6; r++) {
      rounds.push(tables.map((tbl, t) => {
        const m = state.men[(t + 2 - r + 6) % 6];
        return { table: tbl, male: m, female: state.participants[t], isMe: m.id === 'M-03' };
      }));
    }
    return rounds;
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    document.getElementById('btn-theme-toggle').textContent = state.theme === 'dark' ? '라이트' : '다크';
  }

  function updateHeader() {
    applyTheme();
    const ev = getActiveEvent();
    document.getElementById('header-event-label').textContent = `${ev.title} · ${ev.date}`;
    document.getElementById('header-user-pill').textContent = `${state.currentUser.code} ${state.currentUser.name}`;
    document.getElementById('role-badge').textContent = state.activeTab === 'more' && state.moreTab === 'host' ? '호스트 콘솔' : '참가자 뷰';
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.setAttribute('aria-selected', btn.dataset.tab === state.activeTab ? 'true' : 'false');
    });
  }

  function renderPolicyTableHtml() {
    return `
      <table class="policy-table">
        <thead><tr><th>구분</th><th>기준</th><th>처리 내용</th></tr></thead>
        <tbody>
          <tr><td><strong>환불</strong></td><td>14일 전까지 / 7~13일 전</td><td>100% / 70% 환불</td></tr>
          <tr><td><strong>환불</strong></td><td>5~6일 전 / 4일 전~당일</td><td>50% / 환불 불가 (금액권 선택 가능)</td></tr>
          <tr><td><strong>지각</strong></td><td>시작 5분 초과 도착</td><td>경고 누적 (3회 7일 · 6회 영구 제한)</td></tr>
          <tr><td><strong>노쇼</strong></td><td>사전 연락 없는 불참</td><td>환불 불가 · 1회 30일 / 2회 90일 제한</td></tr>
          <tr><td><strong>중복변경</strong></td><td>중복 회피 옵션 구매 시</td><td>동일 직장·기만남 발생 시 무료 변경</td></tr>
        </tbody>
      </table>
    `;
  }

  function renderApplyView() {
    const ev = getActiveEvent();
    const u = state.currentUser;
    const av = u.avoidance || { enabled: false, excludePastMeetings: true, companies: [], companyDraft: '' };
    const auth = u.auth || { identity: false, jobMethod: 'none', jobVerified: false, singleConfirmed: false };
    const conflicts = getAvoidConflicts(ev);
    const filteredEvents = state.themeFilter === '전체' ? EVENTS : EVENTS.filter(item => item.theme === state.themeFilter);

    if (state.applyStep === 'ticket') {
      const rsvpBadge = u.rsvp === '확정'
        ? '<span class="badge success">참석 확정됨</span>'
        : u.rsvp === '불참'
        ? '<span class="badge danger">불참 의사 전달됨</span>'
        : '<span class="badge warning">참석 재확인 필요</span>';

      return `
        <div class="view-enter card text-center" style="max-width:720px;margin:0 auto;">
          <div class="row" style="justify-content:center;margin-bottom:10px;">
            <span class="badge success">신청 완료</span>
            ${rsvpBadge}
          </div>
          <h2 class="section-title">참가 신청이 완료되었습니다</h2>
          <p class="muted" style="margin:6px 0 20px;">성비 균형을 위해 모임 전날까지 <strong>참석 확정</strong> 버튼을 꼭 눌러주세요.</p>

          <div class="ticket">
            <div class="ticket-head">
              <div>
                <div style="font-size:11px;opacity:.85;">ROUND ENTRY PASS · ${esc(ev.theme)}</div>
                <div style="font-size:16px;font-weight:800;margin-top:2px;">${esc(ev.title)}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:11px;opacity:.85;">번호</div>
                <div style="font-size:18px;font-weight:800;" class="tabular">${esc(u.code)}</div>
              </div>
            </div>
            <div class="ticket-body">
              <div class="row">
                ${auth.identity ? '<span class="badge success">✓ 본인인증</span>' : '<span class="badge warning">본인인증 대기</span>'}
                ${auth.jobVerified ? '<span class="badge success">✓ 직장인증</span>' : '<span class="badge subtle">직장 미인증</span>'}
                ${av.enabled ? `<span class="badge">중복회피 ${av.companies.length}곳</span>` : ''}
              </div>
              <div class="grid-2">
                <div><div class="muted">참가자</div><strong>${esc(u.name)} (${calcAge(u.birthYear)}세)</strong></div>
                <div><div class="muted">직업 / MBTI</div><strong>${esc(u.job)} · ${esc(u.mbti)}</strong></div>
              </div>
              <div><div class="muted">일시 / 장소</div><div>${esc(ev.date)} · ${esc(ev.area)}</div></div>
              <div class="divider-top row-between">
                <div>
                  <div class="muted">티켓 번호</div>
                  <div class="mono" style="font-size:12px;font-weight:700;">${esc(u.ticketCode)}</div>
                  <div class="muted" style="margin-top:4px;">관심사: ${esc((u.interests || []).join(', ') || '선택 없음')}</div>
                </div>
                <div class="qr-box" aria-label="체크인 QR 코드">
                  ${[1,1,1,0,1,1,0,1,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1].map(b => `<span class="${b ? 'qr-dot' : 'qr-empty'}"></span>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- RSVP Attendance Confirmation Box -->
          <div class="subcard" style="max-width:440px;margin:18px auto 0;text-align:left;">
            <div class="row-between" style="margin-bottom:8px;">
              <strong style="font-size:13px;">당일 참석 여부 재확인</strong>
              ${rsvpBadge}
            </div>
            <p class="muted" style="margin:0 0 10px;">미응답 시 모임 전날까지 1시간 간격으로 재알림이 발송되며, 무단 불참(노쇼) 시 30일 이용 제한이 적용됩니다.</p>
            <div class="row">
              <button type="button" data-rsvp="확정" class="btn ${u.rsvp === '확정' ? 'btn-primary' : 'btn-ghost'} btn-sm" style="flex:1;">참석 확정하기</button>
              <button type="button" data-rsvp="불참" class="btn btn-danger-ghost btn-sm">불참 의사 전달</button>
            </div>
          </div>

          <div class="row" style="justify-content:center;margin-top:20px;">
            <button id="btn-edit-apply" type="button" class="btn btn-ghost">신청 정보 수정</button>
            <button id="btn-go-rotate" type="button" class="btn btn-primary">로테이션 · 메모 시작하기 →</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="view-enter stack">
        <div class="security-banner">
          <span><strong>안심 매칭 시스템</strong> · 본인·직장 인증 확인 · 동일 직장/이전 만남 중복 회피 지원 · 개인정보 캡처 및 유포 금지</span>
          <span class="badge success">성비 1:1 정원제</span>
        </div>

        <div class="grid-split">
          <div class="stack">
            <section class="card stack-sm">
              <div class="row-between">
                <h2 class="card-title">진행 예정 모임 선택</h2>
                <span class="muted">${filteredEvents.length}개 회차</span>
              </div>

              <!-- Theme Filter -->
              <div class="row" role="group" aria-label="테마 필터">
                ${THEMES.map(th => `<button type="button" data-theme-filter="${esc(th)}" class="chip ${state.themeFilter === th ? 'active' : ''}">${esc(th)}</button>`).join('')}
              </div>

              ${filteredEvents.map(item => {
                const sel = item.id === state.selectedEventId;
                const remM = item.seatsM.total - item.seatsM.current;
                const remF = item.seatsF.total - item.seatsF.current;
                const evConflicts = getAvoidConflicts(item);
                return `
                  <button type="button" data-select-event="${item.id}" class="event-option ${sel ? 'selected' : ''}">
                    <div class="row-between" style="margin-bottom:4px;">
                      <div class="row" style="gap:6px;">
                        <strong class="text-sm">${esc(item.title)}</strong>
                        <span class="badge subtle">${esc(item.theme)}</span>
                      </div>
                      <span class="badge ${item.badge === '마감 임박' ? 'danger' : ''}">${esc(item.badge)}</span>
                    </div>
                    <div class="muted">${esc(item.date)} · ${esc(item.area)}</div>
                    <div class="muted" style="margin-top:3px;">${esc(item.mood)}</div>
                    ${evConflicts.length > 0 ? `<div class="badge warning" style="margin-top:6px;">⚠ 회피 직장 중복 감지 (${esc(evConflicts.join(', '))})</div>` : ''}
                    <div class="row-between divider-top" style="margin-top:10px;padding-top:8px;font-size:12px;">
                      <span class="tabular">남 ${remM === 0 ? '마감' : `${remM}자리`} · 여 ${remF === 0 ? '마감' : `${remF}자리`}</span>
                      <strong>${esc(item.ageRange)}</strong>
                    </div>
                  </button>
                `;
              }).join('')}
            </section>

            <!-- Avoidance / Duplicate Check Panel -->
            <section class="card stack-sm">
              <div class="row-between">
                <div>
                  <h3 class="card-title">중복자 · 지인 회피 설정</h3>
                  <div class="muted">부가 옵션 (+3,000원 상당 · 데모 무료 체험)</div>
                </div>
                <label class="row" style="font-size:12px;cursor:pointer;">
                  <input id="toggle-avoid-enabled" type="checkbox" ${av.enabled ? 'checked' : ''} />
                  <span>사용</span>
                </label>
              </div>

              ${av.enabled ? `
                <div class="stack-sm">
                  <div class="row" style="flex-wrap:nowrap;">
                    <input id="avoid-company-input" class="input" placeholder="피할 직장명 입력 (최대 5곳)" value="${esc(av.companyDraft || '')}" />
                    <button id="btn-add-avoid-company" type="button" class="btn btn-ghost btn-sm" style="white-space:nowrap;">추가</button>
                  </div>
                  <div class="row">
                    ${av.companies.length === 0 ? '<span class="muted">등록된 회피 직장이 없습니다.</span>' : av.companies.map(c => `
                      <span class="avoid-tag">${esc(c)} <button type="button" data-remove-avoid="${esc(c)}" aria-label="${esc(c)} 삭제">×</button></span>
                    `).join('')}
                  </div>
                  <label class="switch-row" style="cursor:pointer;">
                    <span>이전 모임에서 이미 만난 사람 자동 제외</span>
                    <input id="toggle-exclude-past" type="checkbox" ${av.excludePastMeetings ? 'checked' : ''} />
                  </label>
                  ${conflicts.length > 0 ? `
                    <div class="subcard-warning" style="font-size:12px;">
                      <strong>⚠ 중복 안내:</strong> 현재 선택하신 <strong>${esc(ev.title)}</strong>에 회피 대상 직장(<strong>${esc(conflicts.join(', '))}</strong>) 재직자 신청이 감지되었습니다. 수수료 없이 다른 회차로 변경할 수 있습니다.
                    </div>
                  ` : `
                    <div class="subcard-success" style="padding:10px 12px;font-size:12px;">
                      <strong style="color:var(--success);">✓ 중복 없음</strong> · 현재 선택 회차에 등록하신 회피 직장 인원이 없습니다.
                    </div>
                  `}
                </div>
              ` : `<p class="muted" style="margin:0;">옵션을 켜면 같은 직장 동료나 이전 모임 참여자를 사전에 피할 수 있습니다.</p>`}
            </section>
          </div>

          <form id="apply-form" class="card stack">
            <div class="row-between divider-bottom">
              <div>
                <h2 class="section-title">참가 신청서 작성</h2>
                <p class="muted" style="margin:3px 0 0;">선택 모임: <strong>${esc(ev.title)}</strong> (${esc(ev.theme)})</p>
              </div>
              ${u.applied ? `<button id="btn-view-ticket" type="button" class="btn btn-ghost btn-sm">내 입장권 보기</button>` : ''}
            </div>

            <!-- Verification Section -->
            <div class="subcard stack-sm">
              <div class="row-between">
                <strong style="font-size:13px;">신뢰 · 인증 상태 (데모 시뮬레이션)</strong>
                <span class="muted">입장권과 대화 카드에 배지 표시</span>
              </div>
              <div class="verify-box">
                <div>
                  <strong style="font-size:12px;">휴대폰 본인인증</strong>
                  <div class="muted">실명·연령 확인 (외부 비공개)</div>
                </div>
                <button id="btn-toggle-id-auth" type="button" class="btn ${auth.identity ? 'btn-primary' : 'btn-ghost'} btn-sm">${auth.identity ? '✓ 인증 완료' : '인증하기'}</button>
              </div>
              <div class="verify-box" style="flex-wrap:wrap;">
                <div>
                  <strong style="font-size:12px;">직장 · 재직 인증</strong>
                  <div class="muted">직장명은 상대에게 기본 비공개, 중복 회피에만 활용</div>
                </div>
                <div class="row">
                  <select id="f-job-auth-method" class="select" style="width:auto;padding:5px 8px;font-size:12px;">
                    <option value="health" ${auth.jobMethod === 'health' ? 'selected' : ''}>건강보험 자동인증</option>
                    <option value="doc" ${auth.jobMethod === 'doc' ? 'selected' : ''}>재직증명서 제출</option>
                    <option value="none" ${auth.jobMethod === 'none' ? 'selected' : ''}>추후 인증</option>
                  </select>
                  <span class="badge ${auth.jobVerified ? 'success' : 'warning'}">${auth.jobVerified ? '인증됨' : '대기'}</span>
                </div>
              </div>
              <label class="row" style="font-size:12px;cursor:pointer;">
                <input id="f-single-confirm" type="checkbox" ${auth.singleConfirmed ? 'checked' : ''} />
                <span>법률상 미혼(또는 돌싱 특집 해당)임을 확인합니다.</span>
              </label>
            </div>

            <div class="grid-2">
              <div class="field"><label for="f-name">닉네임 또는 이름 <span class="req">*</span></label><input id="f-name" class="input" required value="${esc(u.name)}" /></div>
              <div class="field">
                <label>성별 <span class="req">*</span></label>
                <div class="grid-2" style="grid-template-columns:1fr 1fr;gap:8px;">
                  <button type="button" data-gender="M" class="chip ${u.gender === 'M' ? 'active' : ''}" style="border-radius:10px;padding:9px;">남성</button>
                  <button type="button" data-gender="F" class="chip ${u.gender === 'F' ? 'active' : ''}" style="border-radius:10px;padding:9px;">여성</button>
                </div>
              </div>
              <div class="field"><label for="f-birth">출생연도 <span class="req">*</span></label><input id="f-birth" type="number" min="1975" max="2005" class="input tabular" required value="${esc(u.birthYear)}" /></div>
              <div class="field"><label for="f-phone">연락처 (매칭 시 공개) <span class="req">*</span></label><input id="f-phone" type="tel" class="input tabular" required value="${esc(u.phone)}" /></div>
              <div class="field"><label for="f-job">직업 / 업계 <span class="req">*</span></label><input id="f-job" class="input" required value="${esc(u.job)}" /></div>
              <div class="field"><label for="f-area">주 활동 지역</label><input id="f-area" class="input" value="${esc(u.area)}" /></div>
              <div class="field">
                <label for="f-mbti">MBTI</label>
                <select id="f-mbti" class="select">${MBTI_LIST.map(m => `<option value="${m}" ${u.mbti === m ? 'selected' : ''}>${m}</option>`).join('')}</select>
              </div>
              <div class="field"><label for="f-height">키 (선택)</label><input id="f-height" class="input" value="${esc(u.height)}" /></div>
            </div>

            <div class="field">
              <div class="row-between" style="margin-bottom:6px;"><label style="margin:0;">관심사 키워드 (최대 4개)</label><span class="muted tabular">${(u.interests || []).length} / 4</span></div>
              <div class="row">${INTEREST_OPTIONS.map(t => `<button type="button" data-interest="${esc(t)}" class="chip ${(u.interests || []).includes(t) ? 'active' : ''}">${esc(t)}</button>`).join('')}</div>
            </div>

            <div class="field"><label for="f-intro">한줄 자기소개</label><textarea id="f-intro" rows="2" maxlength="100" class="textarea">${esc(u.intro)}</textarea></div>
            <div class="field"><label for="f-question">상대에게 묻고 싶은 사전 질문</label><input id="f-question" class="input" value="${esc(u.firstQuestion)}" /></div>

            <details class="policy-details">
              <summary>
                <span>환불 · 지각 · 노쇼 규정 확인 (클릭하여 펼치기)</span>
                <span class="muted">${esc(ev.price)}</span>
              </summary>
              <div class="policy-details-body">
                ${renderPolicyTableHtml()}
                <p style="margin:8px 0 0;">※ 전날 저녁 8시 기준 최소 인원 미달 시 전액 환불되며, 수집된 증빙 자료는 확인 후 안전하게 파기됩니다.</p>
              </div>
            </details>

            <label class="subcard row" style="align-items:flex-start;cursor:pointer;font-size:12px;color:var(--text-muted);">
              <input id="f-agree" type="checkbox" checked style="margin-top:3px;" />
              <span>개인정보 수집·<strong>쌍방 매칭 시에만 연락처 전달</strong>, 무단 캡처 금지 및 환불·노쇼 규정에 동의합니다.</span>
            </label>

            <div class="row" style="justify-content:flex-end;">
              <button type="submit" class="btn btn-primary">${u.applied ? '신청 정보 저장 및 입장권 발급' : '참가 신청 완료하기'}</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function renderRotateView() {
    const p = getPartner();
    const n = getNote(p.id);
    const shared = getShared(p);
    const tbl = ['A', 'B', 'C', 'D', 'E', 'F'][(state.currentRound - 1) % 6];
    const pct = Math.max(0, Math.min(100, (state.timer.remainingSec / state.timer.durationSec) * 100));
    const memoCount = state.participants.filter(x => {
      const nt = state.notes[x.id];
      return nt && (nt.rating > 0 || (nt.tags || []).length > 0 || (nt.memo || '').trim() || (nt.clue || '').trim());
    }).length;

    let body = '';
    if (state.rotateView === 'focus') {
      body = `
        <div class="grid-split">
          <div class="stack">
            <section class="card stack-sm">
              <div class="row-between">
                <div class="row">
                  <div class="code-avatar">${esc(p.code)}</div>
                  <div>
                    <div class="row"><strong>${esc(p.name)}</strong><span class="badge subtle">${calcAge(p.birthYear)}세</span></div>
                    <div class="muted">${esc(p.job)} · ${esc(p.area)}</div>
                  </div>
                </div>
                <span class="badge">테이블 ${tbl}</span>
              </div>

              <!-- Verification & Safety Bar -->
              <div class="row-between">
                <div class="row" style="gap:6px;">
                  ${p.verified?.identity ? '<span class="badge success">✓ 본인인증</span>' : ''}
                  ${p.verified?.job ? '<span class="badge success">✓ 직장인증</span>' : '<span class="badge subtle">직장인증 진행 중</span>'}
                </div>
                <button id="btn-report-partner" type="button" class="btn btn-danger-ghost btn-sm">불편사항 신고</button>
              </div>

              <div class="grid-2" style="grid-template-columns:1fr 1fr;">
                <div class="subcard"><div class="muted">MBTI</div><strong>${esc(p.mbti)}</strong></div>
                <div class="subcard"><div class="muted">키</div><strong class="tabular">${esc(p.height)}</strong></div>
              </div>
              <p class="subcard text-sm" style="margin:0;">"${esc(p.intro)}"</p>
              <div>
                <div class="row-between" style="margin-bottom:6px;">
                  <span class="muted"><strong>관심사</strong></span>
                  ${shared.length > 0 ? `<span class="badge success">공통 ${shared.length}개</span>` : ''}
                </div>
                <div class="row">${p.interests.map(t => `<span class="badge ${shared.includes(t) ? 'success' : 'subtle'}">${shared.includes(t) ? '✓ ' : ''}${esc(t)}</span>`).join('')}</div>
              </div>
              <div class="subcard-primary">
                <div class="row-between" style="margin-bottom:4px;">
                  <strong style="font-size:12px;">대화 질문 추천</strong>
                  <button id="btn-next-icebreaker" type="button" class="btn btn-ghost btn-sm">다른 질문</button>
                </div>
                <div class="text-sm">${esc(ICEBREAKERS[state.icebreakerIdx % ICEBREAKERS.length])}</div>
              </div>
            </section>

            <section class="card stack-sm">
              <div class="row-between"><strong class="card-title">참가자 빠른 전환</strong><span class="muted tabular">메모 ${memoCount}/${state.participants.length}</span></div>
              <div class="grid-3">
                ${state.participants.map((item, i) => {
                  const itn = state.notes[item.id];
                  const active = i + 1 === state.currentRound;
                  return `
                    <button type="button" data-round-jump="${i + 1}" class="rate-btn ${active ? 'active' : ''}" style="text-align:left;padding:8px 10px;">
                      <div class="row-between" style="font-size:12px;"><strong>${esc(item.code)}</strong><span>${itn && itn.rating ? `${itn.rating}★` : '-'}</span></div>
                      <div style="font-size:12px;opacity:${active ? 1 : 0.78};">${esc(item.name)}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </section>
          </div>

          <section class="card stack">
            <div class="row-between divider-bottom">
              <div>
                <h3 class="card-title">${esc(p.code)} ${esc(p.name)}님 나만의 메모</h3>
                <div class="muted">최종 선택 화면에 그대로 표시되는 비공개 메모입니다.</div>
              </div>
              <span id="memo-save-status" class="badge success">자동 저장됨</span>
            </div>

            <div class="field">
              <div class="row-between" style="margin-bottom:6px;">
                <label style="margin:0;">첫인상 · 호감도</label>
                ${state.dynamicRecommendationOn && n.rating >= 4 ? '<span class="badge success">다음 회차 추천 취향 반영됨</span>' : ''}
              </div>
              <div class="grid-5">
                ${RATING_OPTIONS.map(o => `
                  <button type="button" data-set-rating="${o.value}" class="rate-btn ${n.rating === o.value ? 'active' : ''}">
                    <div class="tabular" style="font-weight:800;">${o.value}★</div>
                    <div style="font-size:11px;margin-top:2px;">${o.label}</div>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="field">
              <div class="row-between" style="margin-bottom:6px;">
                <label for="memo-clue" style="margin:0;">누가 누군지 기억 단서 (옷차림 · 특징)</label>
                <button id="btn-fill-clue" type="button" class="btn btn-ghost btn-sm">예시 채우기</button>
              </div>
              <input id="memo-clue" class="input" value="${esc(n.clue)}" placeholder="예: 아이보리 니트, 짧은 단발, 왼쪽 보조개" />
            </div>

            <div class="field">
              <label>인상 태그 (복수 선택)</label>
              <div class="row">${QUICK_TAGS.map(t => `<button type="button" data-toggle-tag="${esc(t)}" class="chip ${(n.tags || []).includes(t) ? 'active' : ''}">${esc(t)}</button>`).join('')}</div>
            </div>

            <div class="field">
              <label for="memo-text">대화 내용 · 기억하고 싶은 메모</label>
              <textarea id="memo-text" rows="4" class="textarea" placeholder="함께 나눈 이야기나 다시 만나고 싶은 이유를 기록하세요.">${esc(n.memo)}</textarea>
            </div>

            <div class="row-between divider-top">
              <button id="btn-prev-round-bottom" type="button" class="btn btn-ghost" ${state.currentRound <= 1 ? 'disabled' : ''}>← 이전 분</button>
              ${state.currentRound < state.participants.length
                ? `<button id="btn-next-round-bottom" type="button" class="btn btn-primary">다음 라운드 (${state.currentRound + 1}번) →</button>`
                : `<button id="btn-go-match" type="button" class="btn btn-primary">최종 선택하러 가기 →</button>`}
            </div>
          </section>
        </div>
      `;
    } else {
      const q = (state.listSearch || '').trim().toLowerCase();
      let list = state.participants.slice();
      if (state.listFilter === 'high') list = list.filter(x => (state.notes[x.id]?.rating || 0) >= 4);
      if (state.listFilter === 'memo') list = list.filter(x => (state.notes[x.id]?.memo || '').trim() || (state.notes[x.id]?.clue || '').trim());
      if (q) {
        list = list.filter(x => {
          const nt = state.notes[x.id] || {};
          return `${x.name} ${x.code} ${x.job} ${x.area} ${x.mbti} ${nt.clue || ''} ${nt.memo || ''} ${(nt.tags || []).join(' ')}`.toLowerCase().includes(q);
        });
      }
      list.sort((a, b) => (state.notes[b.id]?.rating || 0) - (state.notes[a.id]?.rating || 0));

      body = `
        <div class="stack">
          <div class="card row-between" style="padding:14px;">
            <div class="row">
              <button type="button" data-list-filter="all" class="chip ${state.listFilter === 'all' ? 'active' : ''}">전체 (${state.participants.length})</button>
              <button type="button" data-list-filter="high" class="chip ${state.listFilter === 'high' ? 'active' : ''}">호감 4점+</button>
              <button type="button" data-list-filter="memo" class="chip ${state.listFilter === 'memo' ? 'active' : ''}">메모 있음</button>
            </div>
            <input id="list-search-input" type="search" class="input" style="max-width:260px;" value="${esc(state.listSearch)}" placeholder="이름, 옷차림, 메모 검색..." />
          </div>
          ${list.length === 0 ? `<div class="card text-center muted">조건에 맞는 참가자 메모가 없습니다.</div>` : `
            <div class="grid-2">
              ${list.map(item => {
                const nt = getNote(item.id);
                const rIdx = state.participants.findIndex(x => x.id === item.id) + 1;
                return `
                  <article class="card stack-sm">
                    <div class="row-between">
                      <div class="row">
                        <div class="code-avatar sm">${esc(item.code)}</div>
                        <div><strong>${esc(item.name)}</strong> <span class="muted">(${calcAge(item.birthYear)}세 · ${esc(item.mbti)})</span><div class="muted">${esc(item.job)} · ${esc(item.area)}</div></div>
                      </div>
                      <span class="badge ${nt.rating >= 4 ? 'success' : 'subtle'} tabular">${nt.rating > 0 ? `${nt.rating}점` : '미평가'}</span>
                    </div>
                    ${nt.clue ? `<div class="subcard muted">단서: ${esc(nt.clue)}</div>` : ''}
                    <p class="text-sm" style="margin:0;">${nt.memo ? esc(nt.memo) : '<span class="muted">작성한 메모 없음</span>'}</p>
                    ${(nt.tags || []).length > 0 ? `<div class="row">${nt.tags.map(t => `<span class="badge subtle">${esc(t)}</span>`).join('')}</div>` : ''}
                    <div class="row divider-top" style="justify-content:flex-end;">
                      <button type="button" data-open-round="${rIdx}" class="btn btn-primary btn-sm">메모 편집하기</button>
                    </div>
                  </article>
                `;
              }).join('')}
            </div>
          `}
        </div>
      `;
    }

    return `
      <div class="view-enter stack">
        <div class="security-banner">
          <span><strong>개인정보 보호 안내</strong> · 타 참가자 프로필 화면의 무단 캡처·저장·외부 유포는 금지되며, 불편 사항은 즉시 스태프에게 신고할 수 있습니다.</span>
          <label class="row" style="cursor:pointer;font-size:12px;">
            <input id="toggle-dynamic-rec" type="checkbox" ${state.dynamicRecommendationOn ? 'checked' : ''} />
            <span>실시간 피드백 취향 학습</span>
          </label>
        </div>

        <section class="card stack-sm">
          <div class="row-between">
            <div class="row" style="gap:16px;">
              <div><div class="muted">라운드</div><strong class="tabular" style="font-size:18px;">${state.currentRound} / ${state.participants.length}</strong></div>
              <div>
                <div id="live-timer-display" class="timer-digits ${state.timer.remainingSec <= 60 && state.timer.remainingSec > 0 ? 'timer-urgent' : ''}">${formatTime(state.timer.remainingSec)}</div>
                <div class="muted">남성 참가자가 시계 방향으로 이동</div>
              </div>
            </div>
            <div class="row">
              <button id="btn-timer-toggle" type="button" class="btn btn-primary btn-sm">${state.timer.running ? '일시정지' : '타이머 시작'}</button>
              <button id="btn-timer-reset" type="button" class="btn btn-ghost btn-sm">초기화</button>
              <select id="timer-preset" class="select" style="width:auto;padding:6px 10px;">
                <option value="60" ${state.timer.durationSec === 60 ? 'selected' : ''}>1분</option>
                <option value="180" ${state.timer.durationSec === 180 ? 'selected' : ''}>3분</option>
                <option value="600" ${state.timer.durationSec === 600 ? 'selected' : ''}>10분</option>
                <option value="720" ${state.timer.durationSec === 720 ? 'selected' : ''}>12분</option>
                <option value="900" ${state.timer.durationSec === 900 ? 'selected' : ''}>15분</option>
              </select>
              <button id="btn-toggle-sound" type="button" class="btn btn-ghost btn-sm">${state.timer.soundOn ? '알림 ON' : '알림 OFF'}</button>
            </div>
          </div>
          <div class="progress-track"><div id="live-timer-bar" class="progress-fill" style="width:${pct}%;"></div></div>
          <div class="row-between divider-top">
            <div class="row">
              <button type="button" data-rotate-view="focus" class="chip ${state.rotateView === 'focus' ? 'active' : ''}">현재 대화 · 메모</button>
              <button type="button" data-rotate-view="list" class="chip ${state.rotateView === 'list' ? 'active' : ''}">전체 메모 비교</button>
            </div>
            <span class="muted">옷차림 단서를 적어두면 최종 선택 때 헷갈리지 않습니다.</span>
          </div>
        </section>
        ${body}
      </div>
    `;
  }

  function renderMatchView() {
    const picks = state.selection.picks || [];
    const { myMatches, allPairs, topTags } = computeMatchingResults();
    const matched = myMatches.filter(m => m.matched);
    const sorted = state.participants.slice().sort((a, b) => (state.notes[b.id]?.rating || 0) - (state.notes[a.id]?.rating || 0));
    const isSafeMode = state.selection.exchangeMode !== 'direct';

    return `
      <div class="view-enter stack">
        <section class="card stack">
          <div class="row-between divider-bottom">
            <div>
              <h2 class="section-title">최종 선택 (최대 2명)</h2>
              <p class="muted" style="margin:3px 0 0;">호감도·단서·메모를 보며 1순위와 2순위를 선택하세요.</p>
            </div>
            <div class="row">
              <span class="badge tabular">선택 ${picks.length} / 2명</span>
              ${state.selection.submitted ? '<span class="badge success">제출 완료</span>' : ''}
            </div>
          </div>

          <div class="grid-2">
            ${[0, 1].map(idx => {
              const p = state.participants.find(x => x.id === picks[idx]);
              return `
                <div class="pick-slot ${p ? 'filled' : ''} row-between">
                  <div>
                    <div class="muted"><strong>${idx + 1}순위 선택</strong></div>
                    <strong class="text-sm">${p ? `${esc(p.code)} ${esc(p.name)} (${esc(p.job)})` : '아래 카드에서 선택해 주세요'}</strong>
                  </div>
                  ${p && !state.selection.submitted ? `<button type="button" data-pick-toggle="${p.id}" class="btn btn-ghost btn-sm">해제</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div class="grid-3">
            ${sorted.map(p => {
              const n = getNote(p.id);
              const pickIdx = picks.indexOf(p.id);
              const isSel = pickIdx !== -1;
              return `
                <article class="${isSel ? 'subcard-primary' : 'subcard'} stack-sm" style="justify-content:space-between;">
                  <div class="stack-sm">
                    <div class="row-between">
                      <div>
                        <div class="row"><strong class="text-sm">${esc(p.code)} ${esc(p.name)}</strong>${isSel ? `<span class="badge primary">${pickIdx + 1}순위</span>` : ''}</div>
                        <div class="muted">${calcAge(p.birthYear)}세 · ${esc(p.job)} · ${esc(p.mbti)}</div>
                      </div>
                      <span class="badge subtle tabular">${n.rating > 0 ? `${n.rating}★` : '-'}</span>
                    </div>
                    ${n.clue ? `<div class="muted">단서: ${esc(n.clue)}</div>` : ''}
                    <p class="text-sm" style="margin:0;">${n.memo ? esc(n.memo) : '<span class="muted">메모 없음</span>'}</p>
                  </div>
                  <button type="button" data-pick-toggle="${p.id}" ${state.selection.submitted ? 'disabled' : ''} class="btn ${isSel ? 'btn-primary' : 'btn-ghost'} btn-sm" style="width:100%;">
                    ${isSel ? `${pickIdx + 1}순위 선택됨 (취소)` : picks.length >= 2 ? '다른 분 해제 후 선택' : `${picks.length + 1}순위로 선택`}
                  </button>
                </article>
              `;
            }).join('')}
          </div>

          <!-- Safe Contact Exchange Preference -->
          <div class="subcard stack-sm">
            <div class="row-between">
              <div>
                <strong style="font-size:12px;">매칭 성공 시 연락처 교환 방식</strong>
                <div class="muted">안심 교환을 선택하면 휴대폰 번호 대신 전용 오픈채팅 창구가 먼저 연결됩니다.</div>
              </div>
              <div class="row">
                <button type="button" data-exchange-mode="safe" ${state.selection.submitted ? 'disabled' : ''} class="chip ${isSafeMode ? 'active' : ''}">안심 링크 (권장)</button>
                <button type="button" data-exchange-mode="direct" ${state.selection.submitted ? 'disabled' : ''} class="chip ${!isSafeMode ? 'active' : ''}">직접 번호 공개</button>
              </div>
            </div>
            <div class="field">
              <label for="selection-msg">매칭 성공 시 상대에게 전할 한마디 (선택)</label>
              <input id="selection-msg" class="input" ${state.selection.submitted ? 'disabled' : ''} value="${esc(state.selection.message)}" />
            </div>
            <div class="row-between">
              <span class="muted">쌍방 매칭 성공 시에만 상대방에게 전달됩니다.</span>
              ${state.selection.submitted
                ? `<button id="btn-unlock-selection" type="button" class="btn btn-ghost btn-sm">다시 선택하기 (데모)</button>`
                : `<button id="btn-submit-selection" type="button" class="btn btn-primary">최종 선택 제출하기</button>`}
            </div>
          </div>
        </section>

        <section class="card stack">
          <div class="row-between divider-bottom">
            <div>
              <h2 class="section-title">선택 결과 &amp; 쌍방 매칭</h2>
              <p class="muted" style="margin:3px 0 0;">서로 1·2순위로 선택한 경우에만 매칭이 성사됩니다.</p>
            </div>
            ${state.selection.submitted && state.hostMatchingPublished
              ? `<button id="btn-toggle-reveal" type="button" class="btn ${state.selection.revealed ? 'btn-ghost' : 'btn-primary'} btn-sm">${state.selection.revealed ? '결과 가리기' : '결과 열기'}</button>` : ''}
          </div>

          ${!state.selection.submitted ? `<div class="text-center muted" style="padding:36px 0;">최종 선택을 먼저 제출하면 쌍방 매칭 결과를 확인할 수 있습니다.</div>`
          : !state.hostMatchingPublished ? `<div class="text-center muted" style="padding:36px 0;">호스트가 결과를 집계 중입니다. 그외 &gt; 호스트 콘솔에서 공개할 수 있습니다.</div>`
          : !state.selection.revealed ? `
            <div class="text-center stack-sm" style="padding:36px 0;align-items:center;">
              <strong style="font-size:17px;">매칭 결과가 도착했습니다</strong>
              <p class="muted" style="margin:0;">준비가 되셨다면 아래 버튼을 눌러 결과를 확인하세요.</p>
              <button id="btn-reveal-hero" type="button" class="btn btn-primary">결과 확인하기</button>
            </div>
          ` : `
            <div class="stack view-enter">
              ${matched.length > 0 ? `
                <div class="subcard-success stack-sm">
                  <div class="row-between">
                    <strong style="color:var(--success);font-size:16px;">축하합니다! ${matched.length}건의 쌍방 매칭이 성사되었습니다</strong>
                    <span class="badge success">${isSafeMode ? '안심 링크 연결' : '연락처 공개'}</span>
                  </div>
                  <div class="grid-2">
                    ${matched.map(m => {
                      const shareVia = m.shareVia || (isSafeMode ? 'safe' : 'direct');
                      const info = (shareVia === 'direct' ? (m.contact || m.partner.contact) : (m.safeChannel || m.partner.safeChannel)) || '';
                      const note = m.message || m.partner.mutualNote || '';
                      return `
                        <div class="card stack-sm" style="padding:16px;">
                          <div class="row-between">
                            <div><strong>${esc(m.partner.code)} ${esc(m.partner.name)}</strong> <span class="muted">${calcAge(m.partner.birthYear)}세 · ${esc(m.partner.job)}</span><div class="muted">내 선택 ${m.myRank}순위 ↔ 상대 선택 ${m.theirRank}순위</div></div>
                            <span class="badge success">MATCH</span>
                          </div>
                          <div class="subcard text-sm">"${esc(note)}"</div>
                          <div class="muted">${shareVia === 'direct' ? '휴대폰 연락처' : '안심 오픈채팅 (번호 노출 없음)'} · 무단 공유 금지</div>
                          <div class="row-between divider-top">
                            <span class="mono" style="font-size:12px;">${esc(info)}</span>
                            <button type="button" data-copy="${esc(info)}" class="btn btn-primary btn-sm">복사</button>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : `
                <div class="subcard text-center stack-sm" style="padding:28px;align-items:center;">
                  <strong>이번 회차에서는 쌍방 매칭이 이루어지지 않았어요</strong>
                  <span class="muted">모든 참가자에게 결과 안내가 발송됩니다. 다음 회차 우선 알림을 받아보세요.</span>
                  <button id="btn-notify-next" type="button" class="btn btn-ghost btn-sm">다음 회차 우선 알림</button>
                </div>
              `}

              <div class="grid-split grid-split-even">
                <div class="subcard stack-sm">
                  <div class="row-between"><strong class="card-title">전체 매칭 현황</strong><span class="muted tabular">${allPairs.length}커플 (${Math.round((allPairs.length / 6) * 100)}%)</span></div>
                  ${allPairs.map(pair => `
                    <div class="${pair.isMine ? 'subcard-primary' : 'card'} row-between" style="padding:10px 12px;font-size:12px;box-shadow:none;">
                      <span>${esc(pair.male)} ↔ ${esc(pair.female)}</span>
                      <span class="muted tabular">${esc(pair.rankInfo)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="subcard stack-sm">
                  <strong class="card-title">내가 많이 선택한 인상 태그</strong>
                  ${topTags.length === 0 ? `<span class="muted">기록된 인상 태그가 없습니다.</span>` : topTags.map(([tag, cnt]) => `
                    <div class="stack-sm" style="gap:4px;">
                      <div class="row-between" style="font-size:12px;"><span>${esc(tag)}</span><span class="muted tabular">${cnt}회</span></div>
                      <div class="progress-track"><div class="progress-fill" style="width:${Math.round((cnt / (topTags[0][1] || 1)) * 100)}%;"></div></div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          `}
        </section>
      </div>
    `;
  }

  function renderMoreView() {
    let sub = '';
    if (state.moreTab === 'schedule') {
      const schedule = generateTableSchedule();
      sub = `
        <section class="card stack-sm">
          <div class="row-between">
            <div><h2 class="section-title">라운드별 테이블 이동 배치표</h2><p class="muted" style="margin:3px 0 0;">강조된 칸이 내 위치입니다. 매 라운드 남성 참가자가 시계 방향으로 이동합니다.</p></div>
            <span class="badge">현재 Round ${state.currentRound}</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>테이블</th>${schedule.map((_, i) => `<th style="text-align:center;">R${i + 1}</th>`).join('')}</tr></thead>
              <tbody>
                ${['A', 'B', 'C', 'D', 'E', 'F'].map((tbl, t) => `
                  <tr>
                    <td><strong>테이블 ${tbl}</strong><div class="muted">${esc(state.participants[t].code)} ${esc(state.participants[t].name)}</div></td>
                    ${schedule.map((rp, r) => `<td><div class="cell-pill ${rp[t].isMe ? 'me' : r + 1 === state.currentRound ? 'current' : ''}">${esc(rp[t].male.name)}</div></td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      `;
    } else if (state.moreTab === 'guide') {
      sub = `
        <div class="stack">
          <div class="grid-split grid-split-even">
            <section class="card stack-sm">
              <h2 class="section-title">로테이션 에티켓 &amp; 대화 팁</h2>
              <div class="subcard-success stack-sm">
                <strong style="color:var(--success);font-size:13px;">추천해요</strong>
                <ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.8;">
                  <li>질문 후 상대 답변에 꼬리 질문으로 공감 표현하기</li>
                  <li>대화 시간의 50:50 비율을 유지하며 경청하기</li>
                  <li>주말 루틴, 좋아하는 공간, 가치관 중심으로 대화하기</li>
                </ul>
              </div>
              <div class="subcard-danger stack-sm">
                <strong style="color:var(--danger);font-size:13px;">피해주세요</strong>
                <ul style="margin:0;padding-left:18px;font-size:12px;line-height:1.8;">
                  <li>전 연인 이야기, 연봉·자산 등 무거운 질문</li>
                  <li>라운드 중 개인 연락처·SNS 직접 요구</li>
                  <li>타 참가자 프로필 화면 캡처 및 유포</li>
                </ul>
              </div>
            </section>
            <div class="stack">
              <section class="card stack-sm">
                <div class="row-between"><h3 class="card-title">대화 카드 덱</h3><span class="muted tabular">${(state.guideCardIdx % ICEBREAKERS.length) + 1} / ${ICEBREAKERS.length}</span></div>
                <div class="subcard-primary ice-card">${esc(ICEBREAKERS[state.guideCardIdx % ICEBREAKERS.length])}</div>
                <div class="row" style="justify-content:center;">
                  <button id="btn-guide-prev" type="button" class="btn btn-ghost btn-sm">← 이전</button>
                  <button id="btn-guide-random" type="button" class="btn btn-primary btn-sm">랜덤 뽑기</button>
                  <button id="btn-guide-next" type="button" class="btn btn-ghost btn-sm">다음 →</button>
                </div>
              </section>
              <section class="card stack-sm">
                <h3 class="card-title">타임테이블 (2시간)</h3>
                <div class="row-between divider-bottom text-sm"><span class="mono muted">18:45 ~ 19:00</span><span>체크인 · 자리 착석</span></div>
                <div class="row-between divider-bottom text-sm"><span class="mono muted">19:00 ~ 19:10</span><span>오프닝 · 진행 안내</span></div>
                <div class="row-between divider-bottom text-sm"><span class="mono muted">19:10 ~ 20:30</span><span>1:1 로테이션 (6회 × 12분)</span></div>
                <div class="row-between divider-bottom text-sm"><span class="mono muted">20:30 ~ 20:45</span><span>휴식 · 최종 선택 제출</span></div>
                <div class="row-between text-sm"><span class="mono muted">20:45 ~ 21:00</span><span>매칭 결과 발표 · 귀가</span></div>
              </section>
            </div>
          </div>
          <section class="card stack-sm">
            <h3 class="card-title">환불 · 지각 · 노쇼 운영 정책</h3>
            ${renderPolicyTableHtml()}
            <div class="muted">개인정보 보호 원칙: 본인·직장 인증 증빙 자료는 확인 직후 파기하며, 매칭 결과는 당사자 외 공개하지 않습니다.</div>
          </section>
        </div>
      `;
    } else {
      const approved = state.applications.filter(a => a.status === '승인').length;
      const rsvpConfirmed = state.applications.filter(a => a.rsvp === '확정').length;
      const voted = state.men.filter(m => m.id === 'M-03' ? state.selection.submitted : m.voted).length;
      sub = `
        <div class="stack">
          <div class="security-banner">
            <span><strong>실시간 동기화 모드 안내:</strong> ${cloud.ready ? 'Supabase Realtime에 연결되어 라운드·타이머·결과 공개 상태가 모든 참가자에게 실시간으로 동기화됩니다. 연결이 끊기면 브라우저 로컬 데모로 자동 전환됩니다.' : '현재는 브라우저 로컬 데모 모드입니다. Supabase에 연결되면 타이머와 최종 선택이 전 참가자에게 실시간 동기화됩니다.'}</span>
            <span class="badge ${cloud.ready ? 'success' : 'subtle'}">${cloud.ready ? 'SUPABASE REALTIME' : 'LOCAL DEMO'}</span>
          </div>

          <div class="grid-4">
            <div class="card"><div class="muted">참가 정원</div><div class="kpi-value">12 / 12명</div></div>
            <div class="card"><div class="muted">참석 확정 (신청자)</div><div class="kpi-value">${rsvpConfirmed} / ${state.applications.length}건</div></div>
            <div class="card"><div class="muted">선택 제출률 (남)</div><div class="kpi-value">${voted} / 6명</div></div>
            <div class="card">
              <div class="muted">결과 공개 상태</div>
              <button id="btn-toggle-publish" type="button" class="btn ${state.hostMatchingPublished ? 'btn-primary' : 'btn-ghost'} btn-sm" style="margin-top:8px;">
                ${state.hostMatchingPublished ? '공개 중 (끄기)' : '비공개 (공개하기)'}
              </button>
            </div>
          </div>

          <section class="card stack-sm">
            <div class="row-between">
              <h3 class="card-title">신청자 인증 · 참석 확정 · 승인 관리 (승인 ${approved}건)</h3>
              <button id="btn-export-json" type="button" class="btn btn-ghost btn-sm">결과 JSON 내보내기</button>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>이름</th><th>성별·나이</th><th>인증</th><th>참석확정</th><th>중복체크</th><th>상태</th><th style="text-align:right;">관리</th></tr></thead>
                <tbody>
                  ${state.applications.map(a => `
                    <tr>
                      <td><strong>${esc(a.name)}</strong><div class="muted">${esc(a.job)}</div></td>
                      <td>${a.gender === 'M' ? '남' : '여'} · ${calcAge(a.birthYear)}세</td>
                      <td><span class="badge ${a.authStatus === '직장인증' ? 'success' : 'warning'}">${esc(a.authStatus || '대기')}</span></td>
                      <td><span class="badge ${a.rsvp === '확정' ? 'success' : a.rsvp === '불참' ? 'danger' : 'warning'}">${esc(a.rsvp || '미응답')}</span></td>
                      <td><span class="badge ${(a.avoidFlag || '없음') === '없음' ? 'subtle' : 'warning'}">${esc(a.avoidFlag || '없음')}</span></td>
                      <td><span class="badge ${a.status === '승인' ? 'success' : a.status === '취소' ? 'danger' : 'warning'}">${esc(a.status)}</span></td>
                      <td style="text-align:right;">
                        <button type="button" data-app-status="${a.id}:승인" class="btn btn-ghost btn-sm">승인</button>
                        <button type="button" data-app-status="${a.id}:취소" class="btn btn-ghost btn-sm">취소</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>

          <div class="grid-split grid-split-even">
            <section class="card stack-sm">
              <h3 class="card-title">접수된 불편사항 · 신고 (${state.safetyReports.length}건)</h3>
              ${state.safetyReports.length === 0
                ? `<div class="subcard muted">접수된 신고가 없습니다. 로테이션 탭의 '불편사항 신고' 버튼으로 테스트할 수 있습니다.</div>`
                : state.safetyReports.map(rep => `
                  <div class="subcard-danger stack-sm" style="gap:4px;">
                    <div class="row-between"><strong>${esc(rep.partnerCode)} ${esc(rep.partnerName)} · ${esc(rep.reason)}</strong><span class="muted tabular">${esc(rep.createdAt)}</span></div>
                    ${rep.detail ? `<div class="text-sm">${esc(rep.detail)}</div>` : ''}
                  </div>
                `).join('')}
            </section>

            <section class="card stack-sm">
              <h3 class="card-title">매칭 시뮬레이션 설정 (테스트용)</h3>
              <div class="grid-2">
                ${state.participants.map(p => `
                  <div class="subcard row-between" style="padding:10px;">
                    <div><strong class="text-sm">${esc(p.code)} ${esc(p.name)}</strong><div class="muted">${esc(p.job)}</div></div>
                    <select data-sim-rank="${p.id}" class="select" style="width:auto;padding:5px 7px;">
                      <option value="0" ${p.likesMeRank === 0 ? 'selected' : ''}>미선택</option>
                      <option value="1" ${p.likesMeRank === 1 ? 'selected' : ''}>1순위</option>
                      <option value="2" ${p.likesMeRank === 2 ? 'selected' : ''}>2순위</option>
                    </select>
                  </div>
                `).join('')}
              </div>
            </section>
          </div>
        </div>
      `;
    }

    return `
      <div class="view-enter stack">
        <div class="row">
          <button type="button" data-more-tab="schedule" class="chip ${state.moreTab === 'schedule' ? 'active' : ''}">테이블 배치표</button>
          <button type="button" data-more-tab="guide" class="chip ${state.moreTab === 'guide' ? 'active' : ''}">에티켓 · 대화 카드 · 정책</button>
          <button type="button" data-more-tab="host" class="chip ${state.moreTab === 'host' ? 'active' : ''}">호스트 운영 콘솔${state.safetyReports.length ? ` (${state.safetyReports.length})` : ''}</button>
        </div>
        ${sub}
      </div>
    `;
  }

  function render() {
    updateHeader();
    const main = document.getElementById('main-content');
    if (state.activeTab === 'apply') main.innerHTML = renderApplyView();
    else if (state.activeTab === 'rotate') main.innerHTML = renderRotateView();
    else if (state.activeTab === 'match') main.innerHTML = renderMatchView();
    else main.innerHTML = renderMoreView();
    bindEvents();
  }

  function bindEvents() {
    const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };

    // Theme filter
    document.querySelectorAll('[data-theme-filter]').forEach(el => el.addEventListener('click', () => {
      state.themeFilter = el.dataset.themeFilter;
      const matching = state.themeFilter === '전체' ? EVENTS : EVENTS.filter(e => e.theme === state.themeFilter);
      if (matching.length > 0 && !matching.some(e => e.id === state.selectedEventId)) {
        state.selectedEventId = matching[0].id;
      }
      saveState(); render();
    }));

    document.querySelectorAll('[data-select-event]').forEach(el => el.addEventListener('click', () => { state.selectedEventId = el.dataset.selectEvent; saveState(); render(); }));
    document.querySelectorAll('[data-gender]').forEach(el => el.addEventListener('click', () => { state.currentUser.gender = el.dataset.gender; saveState(); render(); }));
    document.querySelectorAll('[data-interest]').forEach(el => el.addEventListener('click', () => {
      const t = el.dataset.interest;
      const list = state.currentUser.interests || [];
      const i = list.indexOf(t);
      if (i >= 0) list.splice(i, 1);
      else if (list.length >= 4) return showToast('관심사는 최대 4개까지 선택할 수 있습니다.');
      else list.push(t);
      state.currentUser.interests = list; saveState(); render();
    }));

    // Avoidance settings
    on('toggle-avoid-enabled', 'change', e => { state.currentUser.avoidance.enabled = e.target.checked; saveState(); render(); });
    on('toggle-exclude-past', 'change', e => { state.currentUser.avoidance.excludePastMeetings = e.target.checked; saveState(); });
    on('avoid-company-input', 'input', e => { state.currentUser.avoidance.companyDraft = e.target.value; });
    const addAvoid = () => {
      const av = state.currentUser.avoidance;
      const val = (av.companyDraft || '').trim();
      if (!val) return showToast('피할 직장명을 입력해 주세요.');
      if (av.companies.length >= 5) return showToast('회피 직장은 최대 5곳까지 등록할 수 있습니다.');
      if (av.companies.includes(val)) return showToast('이미 등록된 직장명입니다.');
      av.companies.push(val); av.companyDraft = ''; saveState(); render();
      showToast(`'${val}' 회피 대상에 등록되었습니다.`);
    };
    on('btn-add-avoid-company', 'click', addAvoid);
    on('avoid-company-input', 'keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addAvoid(); } });
    document.querySelectorAll('[data-remove-avoid]').forEach(el => el.addEventListener('click', () => {
      const name = el.dataset.removeAvoid;
      state.currentUser.avoidance.companies = state.currentUser.avoidance.companies.filter(c => c !== name);
      saveState(); render();
    }));

    // Verification toggles
    on('btn-toggle-id-auth', 'click', () => {
      state.currentUser.auth.identity = !state.currentUser.auth.identity;
      saveState(); render();
      showToast(state.currentUser.auth.identity ? '휴대폰 본인인증이 완료되었습니다.' : '본인인증이 해제되었습니다.');
    });
    on('f-job-auth-method', 'change', e => {
      state.currentUser.auth.jobMethod = e.target.value;
      state.currentUser.auth.jobVerified = e.target.value === 'health';
      saveState(); render();
      showToast(e.target.value === 'health' ? '건강보험 자격정보 자동 인증이 완료되었습니다.' : e.target.value === 'doc' ? '재직증명서 검토 대기 상태로 전환되었습니다.' : '추후 인증으로 설정되었습니다.');
    });
    on('f-single-confirm', 'change', e => { state.currentUser.auth.singleConfirmed = e.target.checked; saveState(); });

    // RSVP on ticket
    document.querySelectorAll('[data-rsvp]').forEach(el => el.addEventListener('click', () => {
      const status = el.dataset.rsvp;
      state.currentUser.rsvp = status;
      const meApp = state.applications.find(a => a.id === 'APP-ME');
      if (meApp) meApp.rsvp = status;
      saveState(); cloudUpdateRsvp(status); render();
      showToast(status === '확정' ? '당일 참석이 확정되었습니다!' : '불참 의사가 전달되었습니다.');
    }));

    const form = document.getElementById('apply-form');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      if (!document.getElementById('f-agree').checked) return showToast('개인정보, 캡처 금지 및 환불 규정 동의가 필요합니다.');
      if (!state.currentUser.auth.singleConfirmed) return showToast('미혼/참여조건 확인 체크가 필요합니다.');
      const u = state.currentUser;
      u.name = document.getElementById('f-name').value.trim();
      u.birthYear = Number(document.getElementById('f-birth').value);
      u.phone = document.getElementById('f-phone').value.trim();
      u.job = document.getElementById('f-job').value.trim();
      u.area = document.getElementById('f-area').value.trim();
      u.mbti = document.getElementById('f-mbti').value;
      u.height = document.getElementById('f-height').value.trim();
      u.intro = document.getElementById('f-intro').value.trim();
      u.firstQuestion = document.getElementById('f-question').value.trim();
      u.applied = true;
      u.code = u.gender === 'M' ? '남3' : '여3';
      u.ticketCode = `RND-270116-${u.gender}03`;
      const ev = getActiveEvent();
      const conflicts = getAvoidConflicts(ev);
      const existing = state.applications.find(a => a.id === 'APP-ME');
      const entry = {
        id: 'APP-ME', name: u.name, gender: u.gender, birthYear: u.birthYear, job: u.job, area: u.area || '-',
        authStatus: u.auth.jobVerified ? '직장인증' : u.auth.jobMethod === 'doc' ? '서류검토' : '미인증',
        rsvp: u.rsvp || '미응답',
        avoidFlag: conflicts.length > 0 ? `중복 ${conflicts.length}건` : '없음',
        status: '승인', appliedAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
      };
      if (existing) Object.assign(existing, entry); else state.applications.unshift(entry);
      state.applyStep = 'ticket'; saveState(); cloudSubmitApplication(); showToast('참가 신청이 저장되었습니다!'); render();
    });

    on('btn-view-ticket', 'click', () => { state.applyStep = 'ticket'; saveState(); render(); });
    on('btn-edit-apply', 'click', () => { state.applyStep = 'form'; saveState(); render(); });
    on('btn-go-rotate', 'click', () => { state.activeTab = 'rotate'; saveState(); render(); });

    // Rotation & Memo
    on('toggle-dynamic-rec', 'change', e => { state.dynamicRecommendationOn = e.target.checked; saveState(); render(); });
    on('btn-timer-toggle', 'click', () => { if (state.timer.running) stopTimer(); else { if (state.timer.remainingSec <= 0) state.timer.remainingSec = state.timer.durationSec; startTimer(); } cloudPushSession(); render(); });
    on('btn-timer-reset', 'click', () => { stopTimer(); state.timer.remainingSec = state.timer.durationSec; saveState(); cloudPushSession(); render(); });
    on('timer-preset', 'change', e => { stopTimer(); state.timer.durationSec = Number(e.target.value); state.timer.remainingSec = Number(e.target.value); saveState(); cloudPushSession(); render(); });
    on('btn-toggle-sound', 'click', () => { state.timer.soundOn = !state.timer.soundOn; saveState(); render(); });
    on('btn-next-icebreaker', 'click', () => { state.icebreakerIdx = (state.icebreakerIdx + 1) % ICEBREAKERS.length; saveState(); render(); });

    document.querySelectorAll('[data-rotate-view]').forEach(el => el.addEventListener('click', () => { state.rotateView = el.dataset.rotateView; saveState(); render(); }));
    document.querySelectorAll('[data-round-jump]').forEach(el => el.addEventListener('click', () => { state.currentRound = Number(el.dataset.roundJump); saveState(); cloudPushSession(); render(); }));
    document.querySelectorAll('[data-open-round]').forEach(el => el.addEventListener('click', () => { state.currentRound = Number(el.dataset.openRound); state.rotateView = 'focus'; saveState(); cloudPushSession(); render(); }));

    const p = getPartner();
    on('btn-report-partner', 'click', () => {
      const html = `
        <div class="stack-sm">
          <div class="muted">${esc(p.code)} ${esc(p.name)}님과 대화 중 불편한 점이 있으셨나요? 스태프에게만 비공개로 전달됩니다.</div>
          <select id="rep-reason" class="select">
            <option value="부적절한 언행">부적절한 언행 · 무례한 태도</option>
            <option value="연락처 직접 요구">라운드 중 연락처/SNS 직접 요구</option>
            <option value="프로필 허위 의심">프로필 정보 허위 의심</option>
            <option value="기타 불편사항">기타 불편사항</option>
          </select>
          <textarea id="rep-detail" rows="3" class="textarea" placeholder="상황을 간단히 적어주세요 (선택)"></textarea>
        </div>
      `;
      openModal('현장 스태프에 비공개 신고', html, () => {
        const reason = document.getElementById('rep-reason')?.value || '기타 불편사항';
        const detail = (document.getElementById('rep-detail')?.value || '').trim();
        const rep = {
          id: `REP-${Date.now()}`, partnerCode: p.code, partnerName: p.name,
          reason, detail, createdAt: new Date().toISOString().slice(11, 16)
        };
        state.safetyReports.unshift(rep);
        saveState(); cloudSaveSafetyReport(rep); showToast('스태프 콘솔에 비공개로 접수되었습니다.');
      }, '신고 접수');
    });

    document.querySelectorAll('[data-set-rating]').forEach(el => el.addEventListener('click', () => {
      const val = Number(el.dataset.setRating); const n = getNote(p.id); n.rating = n.rating === val ? 0 : val; saveState(); cloudSaveNote(p.id); render();
    }));
    document.querySelectorAll('[data-toggle-tag]').forEach(el => el.addEventListener('click', () => {
      const t = el.dataset.toggleTag; const n = getNote(p.id); const i = n.tags.indexOf(t); if (i >= 0) n.tags.splice(i, 1); else n.tags.push(t); saveState(); cloudSaveNote(p.id); render();
    }));
    on('memo-clue', 'input', e => { getNote(p.id).clue = e.target.value; saveState(); cloudSaveNote(p.id); const st = document.getElementById('memo-save-status'); if (st) st.textContent = '방금 저장됨'; });
    on('btn-fill-clue', 'click', () => { getNote(p.id).clue = p.appearanceHint; saveState(); cloudSaveNote(p.id); render(); });
    on('memo-text', 'input', e => { getNote(p.id).memo = e.target.value; saveState(); cloudSaveNote(p.id); const st = document.getElementById('memo-save-status'); if (st) st.textContent = '방금 저장됨'; });
    on('btn-prev-round-bottom', 'click', () => { if (state.currentRound > 1) { state.currentRound--; saveState(); cloudPushSession(); render(); } });
    on('btn-next-round-bottom', 'click', () => { if (state.currentRound < state.participants.length) { state.currentRound++; saveState(); cloudPushSession(); render(); } });
    on('btn-go-match', 'click', () => { state.activeTab = 'match'; saveState(); render(); });

    document.querySelectorAll('[data-list-filter]').forEach(el => el.addEventListener('click', () => { state.listFilter = el.dataset.listFilter; saveState(); render(); }));
    on('list-search-input', 'input', e => { state.listSearch = e.target.value; const pos = e.target.selectionStart; render(); const nx = document.getElementById('list-search-input'); if (nx) { nx.focus(); nx.setSelectionRange(pos, pos); } });

    // Match view
    document.querySelectorAll('[data-exchange-mode]').forEach(el => el.addEventListener('click', () => {
      if (state.selection.submitted) return;
      state.selection.exchangeMode = el.dataset.exchangeMode; saveState(); render();
    }));
    document.querySelectorAll('[data-pick-toggle]').forEach(el => el.addEventListener('click', () => {
      if (state.selection.submitted) return;
      const pid = el.dataset.pickToggle; const picks = state.selection.picks || []; const i = picks.indexOf(pid);
      if (i >= 0) picks.splice(i, 1);
      else if (picks.length >= 2) return showToast('최대 2명까지 선택할 수 있습니다.');
      else picks.push(pid);
      state.selection.picks = picks; saveState(); render();
    }));
    on('selection-msg', 'input', e => { state.selection.message = e.target.value; saveState(); });
    on('btn-submit-selection', 'click', () => {
      const picks = state.selection.picks || [];
      if (picks.length === 0) return showToast('최소 1명 이상 선택해 주세요.');
      const modeLabel = state.selection.exchangeMode === 'direct' ? '휴대폰 번호 직접 공개' : '안심 오픈채팅 링크';
      const html = `<ul style="padding-left:18px;margin:0 0 8px;">${picks.map((id, i) => { const x = state.participants.find(t => t.id === id); return `<li><strong>${i + 1}순위:</strong> ${esc(x?.code)} ${esc(x?.name)}</li>`; }).join('')}</ul><div style="font-size:12px;">교환 방식: <strong>${modeLabel}</strong></div>`;
      openModal('최종 선택을 제출할까요?', html, () => { state.selection.submitted = true; state.selection.revealed = false; state.cloudMatches = null; saveState(); showToast('최종 선택이 제출되었습니다!'); cloudSubmitSelections(); render(); }, '최종 제출');
    });
    on('btn-unlock-selection', 'click', () => { state.selection.submitted = false; state.selection.revealed = false; state.cloudMatches = null; saveState(); render(); });
    on('btn-reveal-hero', 'click', () => { state.selection.revealed = true; saveState(); if (cloud.ready) cloudRefreshMatches(); render(); });
    on('btn-toggle-reveal', 'click', () => { state.selection.revealed = !state.selection.revealed; saveState(); if (state.selection.revealed && cloud.ready) cloudRefreshMatches(); render(); });
    on('btn-notify-next', 'click', () => showToast('다음 회차 오픈 시 우선 알림을 보내드릴게요!'));
    document.querySelectorAll('[data-copy]').forEach(el => el.addEventListener('click', () => {
      const txt = el.dataset.copy;
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(() => showToast('복사되었습니다!')).catch(() => showToast(`복사: ${txt}`));
      else showToast(`복사: ${txt}`);
    }));

    // More view
    document.querySelectorAll('[data-more-tab]').forEach(el => el.addEventListener('click', () => { state.moreTab = el.dataset.moreTab; saveState(); render(); }));
    on('btn-guide-prev', 'click', () => { state.guideCardIdx = (state.guideCardIdx - 1 + ICEBREAKERS.length) % ICEBREAKERS.length; saveState(); render(); });
    on('btn-guide-next', 'click', () => { state.guideCardIdx = (state.guideCardIdx + 1) % ICEBREAKERS.length; saveState(); render(); });
    on('btn-guide-random', 'click', () => { state.guideCardIdx = Math.floor(Math.random() * ICEBREAKERS.length); saveState(); render(); });
    on('btn-toggle-publish', 'click', () => { state.hostMatchingPublished = !state.hostMatchingPublished; saveState(); cloudPushSession(); render(); });
    document.querySelectorAll('[data-app-status]').forEach(el => el.addEventListener('click', () => {
      const [id, st] = el.dataset.appStatus.split(':');
      const target = state.applications.find(a => a.id === id);
      if (target) {
        target.status = st; saveState();
        if (cloud.ready) cloudRpc('host_set_application_status', { p_session_id: cloud.slug, p_client_key: id === 'APP-ME' ? getClientKey() : id, p_status: st });
        showToast(`${target.name}님 상태가 '${st}'으로 변경되었습니다.`); render();
      }
    }));
    document.querySelectorAll('[data-sim-rank]').forEach(el => el.addEventListener('change', e => {
      const target = state.participants.find(x => x.id === el.dataset.simRank);
      if (target) { target.likesMeRank = Number(e.target.value); saveState(); showToast(`${target.name}님의 선택 시뮬레이션이 변경되었습니다.`); }
    }));
    on('btn-export-json', 'click', () => {
      const blob = new Blob([JSON.stringify({
        exportedAt: new Date().toISOString(), event: getActiveEvent(), currentUser: state.currentUser,
        notes: state.notes, selection: state.selection, safetyReports: state.safetyReports,
        matchingSummary: computeMatchingResults()
      }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'round-matching-result.json'; a.click(); URL.revokeObjectURL(url);
      showToast('결과 JSON 파일이 다운로드되었습니다.');
    });
  }

  document.querySelectorAll('.nav-tab').forEach(btn => btn.addEventListener('click', () => {
    state.activeTab = btn.dataset.tab; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }));
  document.getElementById('toggle-user-summary').addEventListener('click', () => {
    state.activeTab = 'apply'; state.applyStep = 'ticket'; saveState(); render();
  });
  document.getElementById('btn-theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark'; saveState(); applyTheme();
  });
  document.getElementById('btn-reset-demo').addEventListener('click', () => {
    openModal('데모 데이터 초기화', '작성한 신청 정보, 인증/회피 설정, 메모, 신고 내역을 초기 샘플 상태로 되돌릴까요?', () => {
      stopTimer(); localStorage.removeItem(STORAGE_KEY); state = createDefaultState(); showToast('초기 샘플 상태로 되돌렸습니다.'); render();
    }, '초기화');
  });
  document.getElementById('modal-cancel').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', e => { if (e.target.id === 'modal-backdrop') closeModal(); });
  document.getElementById('modal-confirm').addEventListener('click', () => { const cb = modalCallback; closeModal(); if (cb) cb(); });

  render();
  cloudInit();
})();
