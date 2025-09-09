interface FetchOptions extends RequestInit {
  timeout?: number;
  requestPayload?: unknown;
}

const fetchHandler = async <T>(
  url: string,
  options: FetchOptions
): Promise<ActionResponse<T>> => {
  const {
    timeout = 5000,
    requestPayload,
    headers: customerHeaders,
    ...restOptions
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  const headers = { "Content-Type": "application/json", ...customerHeaders };

  if (requestPayload) {
    restOptions.body = JSON.stringify(requestPayload);
  }

  const configs: RequestInit = {
    ...restOptions,
    headers,
    signal: controller.signal
  };

  const response = await fetch(url, configs);
  clearTimeout(timeoutId);

  const data: ActionResponse<T> = await response.json();
  return data;
};

export default fetchHandler;
