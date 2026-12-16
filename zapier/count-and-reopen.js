// Code by Zapier (JavaScript) step, after "Find or Create Record" in Jasper Issues.
// Input Data:
//   timesSeen  -> Airtable step: Times Seen
//   status     -> Airtable step: Status
//   wasFound   -> Airtable step: Zap Search Was Found Status
//   alerted    -> Airtable step: Alerted
// Output: newCount, newStatus, shouldAlert

const timesSeen = Number(inputData.timesSeen || 0);
const status = (inputData.status || 'Open').trim();
const wasFound = String(inputData.wasFound).toLowerCase() === 'true';
const alerted = String(inputData.alerted).toLowerCase() === 'true';

// A Resolved or Won't fix issue that fails again comes back as Open.
const reopened = wasFound && (status === 'Resolved' || status === "Won't fix");
const newStatus = reopened ? 'Open' : (status || 'Open');

output = {
  newCount: timesSeen + 1,
  newStatus,
  reopened: reopened ? 'true' : 'false',
  // Alert only for a brand-new issue, a reopened one, or one never alerted.
  shouldAlert: (!wasFound || reopened || !alerted) ? 'true' : 'false',
};
