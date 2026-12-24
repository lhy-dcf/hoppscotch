import {
  parseTemplateString,
  HoppRESTRequest,
  Environment,
} from "@hoppscotch/data"

/**
 * The URL that actually goes on the wire: the request endpoint plus the active
 * rows from the Parameters tab. Signing auth schemes (Digest, HAWK) sign this
 * string, so leaving the Parameters tab out makes the server reject requests
 * whose query is defined there even though the sent URL is the same.
 */
export const getURLWithParams = (
  request: HoppRESTRequest,
  envVars: Environment["variables"]
): string => {
  const baseURL = parseTemplateString(request.endpoint, envVars)

  const query = request.params
    .filter((param) => param.active && param.key !== "")
    .map(
      (param) =>
        `${encodeURIComponent(
          parseTemplateString(param.key, envVars)
        )}=${encodeURIComponent(parseTemplateString(param.value, envVars))}`
    )
    .join("&")

  if (!query) return baseURL

  return `${baseURL}${baseURL.includes("?") ? "&" : "?"}${query}`
}
