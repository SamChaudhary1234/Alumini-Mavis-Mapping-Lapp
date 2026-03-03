const controller = require("./controller");

/*
Don't modify the code above this line.
**************** About this Lapp template ***********************************************************
This is a default template. It shows sample code of some of the operations you can perform
1. store data to db
2. get data from db
3. make an api call
4. use async await

*****************************************************************************************************

Create the following Settings before executing this Lapp:
1. LS_API_BASE_URL - the base API URL for the destination LeadSquared account
2. LS_ACCESS_KEY - API AccessKey of the target account
3. LS_SECRET_KEY - API SecretKey of the target account

*****************************************************************************************************
*/

//Every Lapp code must have a 'main' function, that accepts following 3 parameters:
// 	** queryString : contains request query string parameters as a JSON object
// 	** body: contains request body as a JSON object
//	** callback - is a function which you need to call to return response to the API caller. If you fail to call this, your code will still work but request will be logged as failure.

function main(queryString, body, callback) {
  let run = async () => {
    try {
      let response = await controller.handler(queryString, body, callback);
      callback(null, response);
    } catch (error) {
      ls.log.Error("Error caught", error);
      callback(error);
    }
  };
  run();
}
