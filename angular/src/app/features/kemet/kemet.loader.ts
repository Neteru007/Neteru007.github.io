import { KemetDataError } from './kemet.models';

export type LoadErrorKind = 'not-found' | 'network' | 'invalid-json' | 'invalid-data';

export class KemetLoadError extends Error {
  constructor(readonly kind: LoadErrorKind) {
    super(`Kemet load failed: ${kind}`);
  }
}

export async function loadJson<T>(
  url: string,
  parse: (value: unknown) => T,
  request: (url: string) => Promise<Response>,
): Promise<T> {
  let response: Response;
  try {
    response = await request(url);
  } catch {
    throw new KemetLoadError('network');
  }
  if (!response.ok) throw new KemetLoadError(response.status === 404 ? 'not-found' : 'network');
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new KemetLoadError('invalid-json');
  }
  try {
    return parse(body);
  } catch (error) {
    if (error instanceof KemetDataError) throw new KemetLoadError('invalid-data');
    throw error;
  }
}

export const LOAD_MESSAGES: Record<LoadErrorKind, string> = {
  'not-found': 'Текст не знайдено.',
  network: 'Помилка мережі. Перевірте з’єднання та спробуйте ще раз.',
  'invalid-json': 'Файл із даними пошкоджений.',
  'invalid-data': 'Дані мають неправильну структуру.',
};

export function loadMessage(error: unknown): string {
  return error instanceof KemetLoadError ? LOAD_MESSAGES[error.kind] : LOAD_MESSAGES.network;
}
