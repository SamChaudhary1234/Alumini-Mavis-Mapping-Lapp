const ls = require("./helper");
const request = require("request");

const mavisMapping = (URL, payload) => {
  // ls.log.Info("URL", URL)
  var options = {
    method: "POST",
    url: `${URL}`,
    headers: {
      "x-api-key": `${ls.SETTINGS.X_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };
  ls.log.Info("settings", options);
  return new Promise((resolve, reject) => {
    request.post(options, (error, response, body) => {
      ls.log.Info("request referer");
      // ls.log.Info("****************");
      // ls.log.Info("req", request);
      // ls.log.Info("req", request.referer);
      // ls.log.Info("****************");
      //   ls.log.Info("response", response)
      if (error) {
        ls.log.Error("error in calling mavis api", error);
        reject(error);
      } else {
        if (response.statusCode === 200) {
          resolve(JSON.parse(body));
        } else {
          ls.log.Error("Error in status code ", body);
          reject(body);
        }
      }
    });
  });
};

const CAmavisMapping = (URL, payload) => {
  var options = {
    method: "POST",
    url: `${URL}`,
    headers: {
      "x-api-key": `${ls.SETTINGS.MAVIS_X_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  };
  // ls.log.Info("settings", options);
  return new Promise((resolve, reject) => {
    request.post(options, (error, response, body) => {
      // ls.log.Info("request referer");
      // ls.log.Info("****************");
      // ls.log.Info("req", request);
      // ls.log.Info("req", request.referer);
      // ls.log.Info("****************");
      if (error) {
        ls.log.Error("error in calling mavis api", error);
        reject(error);
      } else {
        if (response.statusCode === 200) {
          resolve(JSON.parse(body));
        } else {
          ls.log.Error("Error in status code ", body);
          reject(body);
        }
      }
    });
  });
};

const getUniquePairs = (Data, keyName) => {
  var uniqueArray = [];
  // ls.log.Info("data", Data);
  for (i = 0; i < Data.length; i++) {
    if (!uniqueArray.find((x) => x[`${keyName}`] === Data[i][`${keyName}`])) {
      uniqueArray.push(Data[i]);
    }
  }
  // ls.log.Info("uniqueArray", uniqueArray);
  let filteredCount = uniqueArray.length;
  ls.log.Info("filteredCount", filteredCount);
  // console.log(uniqueArray);
  return { uniqueArray, filteredCount };
};

module.exports = {
  mavisMapping,
  getUniquePairs,
  CAmavisMapping,
};
