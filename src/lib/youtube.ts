/** YouTube URL helpers shared by the video selection and the project window. */

const PLAYER_PARAMS = 'autoplay=1&rel=0&modestbranding=1&playsinline=1';

export function embedSrc(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?${PLAYER_PARAMS}`;
}

/** Vertical Shorts have an original-ratio (9:16) thumbnail; horizontal videos use maxres. */
export function thumbSrc(id: string, vertical: boolean): string {
  return `https://i.ytimg.com/vi/${id}/${vertical ? 'oar2' : 'maxresdefault'}.jpg`;
}
