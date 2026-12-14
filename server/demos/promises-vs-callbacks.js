// DEMO 3: callbacks vs promises vs async/await

function getUserCb(id, cb) {
  setTimeout(() => {
    if (id < 0) return cb(new Error("bad id"));
    cb(null, { id, name: "User" + id });
  }, 20);
}

function getUserPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id < 0) return reject(new Error("bad id"));
      resolve({ id, name: "User" + id });
    }, 20);
  });
}

// 1) Callbacks: errors are handled at every level, and nesting grows
getUserCb(1, (err, user) => {
  if (err) return console.error("callback error:", err.message);
  console.log("callback level 1:", user.name);
  getUserCb(2, (err2, user2) => {
    if (err2) return console.error("callback error:", err2.message);
    console.log("callback level 2:", user2.name);
  });
});

// 2) Promises: a flat chain with one catch
setTimeout(() => {
  getUserPromise(1)
    .then((u) => {
      console.log("promise step 1:", u.name);
      return getUserPromise(2);
    })
    .then((u) => console.log("promise step 2:", u.name))
    .catch((err) => console.error("promise error:", err.message))
    .finally(() => console.log("promise finally"));
}, 100);

// 3) async/await with try/catch, and Promise.all for parallel work
setTimeout(async () => {
  try {
    const [x, y] = await Promise.all([getUserPromise(3), getUserPromise(4)]);
    console.log("Promise.all:", x.name, y.name);
    await getUserPromise(-1);
  } catch (err) {
    console.error("async/await caught:", err.message);
  }
}, 250);

// Where this is in TeamFinder:
// - client/src/context/AuthProvider.jsx uses getMe(token).then().catch().finally()
// - client/src/api/client.js and the pages use async/await
// - client/src/pages/HackathonDetail.jsx uses Promise.all for two requests at once
// - Callbacks: app.listen(port, cb), res.on("finish", cb), onChange handlers, .map(cb)