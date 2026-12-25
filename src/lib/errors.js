const AUTH_MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않습니다.',
  user_already_exists: '이미 가입된 이메일입니다. 로그인해 주세요.',
  email_exists: '이미 가입된 이메일입니다. 로그인해 주세요.',
  email_not_confirmed: '이메일 인증이 끝나지 않았습니다. 받은 편지함을 확인해 주세요.',
  weak_password: '비밀번호가 너무 단순합니다. 더 길게 입력해 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소입니다.',
  over_email_send_rate_limit: '가입 메일을 너무 많이 보냈습니다. 잠시 후 다시 시도하세요.',
  over_request_rate_limit: '요청이 너무 많습니다. 잠시 후 다시 시도하세요.',
}

export class PermissionError extends Error {}

/** 라이브러리 오류를 사용자가 읽을 수 있는 한국어 문장으로 바꾼다. */
export function toMessage(error) {
  if (AUTH_MESSAGES[error?.code]) return AUTH_MESSAGES[error.code]

  // 42501: RLS 정책 위반, PGRST301/303: 로그인 토큰이 없거나 만료됨
  if (error instanceof PermissionError || ['42501', 'PGRST301', 'PGRST303'].includes(error?.code)) {
    return '권한이 없습니다. 본인이 쓴 기록인지, 로그인되어 있는지 확인하세요.'
  }
  if (/fetch|network/i.test(error?.message ?? '')) {
    return '서버에 연결하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요.'
  }
  return '요청에 실패했습니다. 다시 시도하세요.'
}
