const YOUTUBE_VIDEO_ID_PATTERN = /^[\w-]{11}$/;

/** Finds the video ID inside the different kinds of YouTube links people copy. */
function findYouTubeVideoId(youTubeUrl: string): string | null {
  let url: URL;
  try {
    url = new URL(youTubeUrl);
  } catch {
    return null;
  }

  const websiteName = url.hostname.replace(/^www\./, "");
  const pathParts = url.pathname.split("/").filter(Boolean);
  let possibleVideoId: string | null | undefined;

  if (websiteName === "youtu.be") {
    // https://youtu.be/VIDEO_ID
    possibleVideoId = pathParts[0];
  } else if (websiteName === "youtube.com" || websiteName === "m.youtube.com") {
    if (url.pathname === "/watch") {
      // https://www.youtube.com/watch?v=VIDEO_ID
      possibleVideoId = url.searchParams.get("v");
    } else if (pathParts[0] === "shorts" || pathParts[0] === "embed") {
      // https://www.youtube.com/shorts/VIDEO_ID
      possibleVideoId = pathParts[1];
    }
  }

  if (!possibleVideoId) return null;
  return YOUTUBE_VIDEO_ID_PATTERN.test(possibleVideoId) ? possibleVideoId : null;
}

/**
 * Turns any normal YouTube link into the link used for showing the video inside our page.
 * Gives back null when the link is not a valid YouTube video link.
 * Uses the "no cookie" address so visitors are not tracked until they press play.
 */
export function getYouTubeEmbedLink(youTubeUrl: string): string | null {
  const videoId = findYouTubeVideoId(youTubeUrl);
  if (!videoId) return null;
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
