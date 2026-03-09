const { v4: uuidv4 } = require("uuid");

module.exports = (type) => {
  const id = uuidv4();

  switch (type) {
    case "zoom":
      return `https://zoom.us/j/${id}`;
    case "google_meet":
      return `https://meet.google.com/${id.slice(0, 3)}-${id.slice(3, 7)}-${id.slice(7, 11)}`;
    case "teams":
      return `https://teams.microsoft.com/l/meetup-join/${id}`;
    case "skype":
      return `https://join.skype.com/${id}`;
    default:
      return "";
  }
};
