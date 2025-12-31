async function fetchRemoteOK() {
  const res = await fetch("https://remoteok.com/api");
  const data = await res.json();

  return data
    .filter(j =>
      j.position &&
      /junior|fresher|entry/i.test(j.position)
    )
    .map(j => ({
      role: j.position,
      company: j.company,
      location: "Remote",
      source: "RemoteOK",
      link: j.url,
      date: j.date
    }));
}
