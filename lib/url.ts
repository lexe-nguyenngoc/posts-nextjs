import qs from "query-string";

interface UrlQueryParams {
  paramsStr: string;
  addObj?: Record<string, string | number>;
  removeKeys?: string[];
}

export const formUrlQuery = ({
  paramsStr,
  addObj,
  removeKeys
}: UrlQueryParams) => {
  const query = qs.parse(paramsStr);

  if (addObj && Object.keys(addObj).length > 0) {
    Object.keys(addObj).forEach((x) => {
      delete query[x];
      query[x] = addObj[x].toString().trim();
    });
  }

  if (removeKeys && removeKeys.length > 0) {
    removeKeys.forEach((x) => {
      delete query[x];
    });
  }

  return qs.stringifyUrl({
    url: window.location.pathname,
    query
  });
};
