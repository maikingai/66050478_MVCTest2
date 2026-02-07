import db from "../data/database.json";

export function getAllPromises() {
  return db.promises
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(p => {
      const politician = db.politicians.find(
        pol => pol.id === p.politicianId
      );

      return {
        ...p,
        politicianName: politician?.name,
        party: politician?.party
      };
    });
}

export function getPromiseDetail(id) {
  const promise = db.promises.find(p => p.id === id);
  if (!promise) return null;

  const politician = db.politicians.find(
    p => p.id === promise.politicianId
  );

  return {
    promise,
    politician,
    updates: db.updates.filter(u => u.promiseId === id)
  };
}

export function addUpdate(promiseId, detail) {
  const promise = db.promises.find(p => p.id === promiseId);

  if (!promise) {
    return { success: false, message: "ไม่พบคำสัญญา" };
  }

  if (promise.status === "เงียบหาย") {
    return {
      success: false,
      message: "คำสัญญานี้ไม่สามารถอัปเดตได้"
    };
  }

  db.updates.push({
    promiseId,
    date: new Date().toISOString().split("T")[0],
    detail
  });

  return { success: true };
}
