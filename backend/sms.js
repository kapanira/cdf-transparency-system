async function sendSMS(to, msg) {
  console.log("SMS SENT");
  console.log("TO:", to);
  console.log("MESSAGE:", msg);

  return {
    success: true
  };
}

module.exports = sendSMS;