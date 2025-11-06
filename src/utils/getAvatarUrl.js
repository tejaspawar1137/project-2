export const getAvatarUrl = (username) => {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    username
  )}&size=250&background=random&bold=true`;
};
