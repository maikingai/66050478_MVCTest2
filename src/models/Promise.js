export default class Promise {
  constructor(id, politicianId, detail, date, status) {
    this.id = id;                     
    this.politicianId = politicianId; 
    this.detail = detail;             
    this.date = date;                 
    this.status = status;           
  }

  canUpdate() {
    return this.status !== "เงียบหาย";
  }
}
