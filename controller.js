const ls = require("./helper");
const { mavisMapping, CAmavisMapping } = require("./services");

const handler = async (queryString, body, callback) => {
  try {
    const { type } = queryString;

    ls.log.Info("Type", type);

    // get all the values from settings
    const {
      ALUMINI_TB_ID,
      MAVIS_API_BASE_URL,
      DB_ID,
      orgcode,
      SAVINGS_ACCOUNT_DB_ID,
      SAVINGS_ACCOUNT_TB_ID,
      EMPANELED_TB_ID,
      MAVIS_ORGCODE,
      CC_NoFee_TB_ID,
      CC_NoFee__DB_ID,
      CASA_SalCorp_TB_ID,
      NO_FEE_PRODUCT_DB_ID,
      NO_FEE_PRODUCT_TB_ID,
      SAVINGS_ACCOUNT_DISTA_TB_ID,
      NRI_NCA_DB_ID,
      NRI_NCA_TB_ID,
    } = ls.SETTINGS;

    const typeJson = {
      Alumini: {
        url: `${MAVIS_API_BASE_URL}/${DB_ID}/${ALUMINI_TB_ID}/rows/query?orgcode=${orgcode}`,
        selectFor: ["Company_Name", "URL"],
        orderBy: [{ Company_Name: "Asc" }],
      },
      Empaneled: {
        url: `${MAVIS_API_BASE_URL}/${DB_ID}/${EMPANELED_TB_ID}/rows/query?orgcode=${orgcode}`,
        filterFor: "Employer_Name",
        selectFor: ["Employer_Name"],
        orderBy: [{ Employer_Name: "Asc" }],
      },
      SavingsAccountPincode: {
        url: `${MAVIS_API_BASE_URL}/${SAVINGS_ACCOUNT_DB_ID}/${SAVINGS_ACCOUNT_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
        filterFor: "Pincode",
        selectFor: ["Pincode", "Branch_Name", "SOL_ID", "City", "State"],
        compareOp: "$eq",
      },
      SavingsAccountDistaPincode: {
        url: `${MAVIS_API_BASE_URL}/${SAVINGS_ACCOUNT_DB_ID}/${SAVINGS_ACCOUNT_DISTA_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
        filterFor: "Pincode",
        selectFor: ["Pincode", "Branch_Name", "Sol_ID", "City", "State","Assign_o_Dista"],
        compareOp: "$eq",
      },
      noFee: {
        url: `${MAVIS_API_BASE_URL}/${CC_NoFee__DB_ID}/${CC_NoFee_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
        filterFor: "Company_Name",
        selectFor: ["Company_Name", "Top_Corporates"],
        compareOp: "$contains",
      },
      noFeeProduct: {
        url: `${MAVIS_API_BASE_URL}/${NO_FEE_PRODUCT_DB_ID}/${NO_FEE_PRODUCT_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
        filterFor: "Company_Name",
        selectFor: ["Company_Name", "Top_Corporate", "Domain_Name"],
        compareOp: "$contains",
      },
      salCorp: {
        url: `${MAVIS_API_BASE_URL}/${CC_NoFee__DB_ID}/${CASA_SalCorp_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
        filterFor: "Company_Name",
        selectFor: ["Company_Name", "GCC"],
        compareOp: "$contains",
      },

      NRI_NCA_Country: {
  url: `${MAVIS_API_BASE_URL}/${NRI_NCA_DB_ID}/${NRI_NCA_TB_ID}/rows/query?orgcode=${MAVIS_ORGCODE}`,
  selectFor: ["Country", "CountryCode"],
  compareOp: "$contains",
},
    };

    // Alumini page
    if (type === "Alumini") {
      const url = typeJson[type]["url"];
      let payload = {
        Select: typeJson[type]["selectFor"],
        Paging: {
          PageIndex: "1",
          PageSize: "1000",
        },
        OrderBy: [
          {
            Company_Name: "Asc",
          },
        ],
      };
      const { Data, Count } = await mavisMapping(url, payload);
      callback(null, { Data, Count });
    } else if (type === "Empaneled") {
      const url = typeJson[type]["url"];
      let payload = {
        Select: typeJson[type]["selectFor"],
        Paging: {
          PageIndex: "1",
          PageSize: "10000",
        },
        OrderBy: [
          {
            Employer_Name: "Asc",
          },
        ],
      };
      const { Data, Count } = await mavisMapping(url, payload);
      callback(null, { Data, Count });
      // const { company } = body;
      //   // check for company length to call api
      //   if (company && company.length >= 4 && company.length <= 10) {
      //     const url = typeJson[type]["url"];
      //     const filterVar = typeJson[type]["filterFor"];
      //     const companyPayload = {
      //       Select: typeJson[type]["selectFor"],
      //       Paging: {
      //         PageIndex: "1",
      //         PageSize: "1000",
      //       },
      //       Filter: {
      //         $and: [
      //           {
      //             [filterVar]: {
      //               $contains: `${company}`,
      //             },
      //           },
      //         ],
      //       },
      //       OrderBy: [
      //         {
      //           [filterVar]: "Asc",
      //         },
      //       ],
      //     };
      //     ls.log.Info("payload", companyPayload);
      //     const { Data, Count } = await mavisMapping(url, companyPayload);
      //     callback(null, { Data, Count });
      //   } else {
      //     callback(null, { Data: {}, Count: 0 });
      //   }
    
    } else if (type === "NRI_NCA_Country") {
  const url = typeJson[type].url;
  const payload = {
    Select: typeJson[type].selectFor,
    Paging: { PageIndex: "1", PageSize: "1000" },
    OrderBy: [{ Country: "Asc" }],
  };
  const { Data, Count } = await mavisMapping(url, payload);
  callback(null, { Data, Count });

    } else if (
      type === "noFee" ||
      type === "noFeeProduct" ||
      type === "salCorp"
    ) {
      const { company } = body;
      // check for company length to call api
      if (company && company.length >= 2 && company.length <= 10) {
        const url = typeJson[type]["url"];
        const filterVar = typeJson[type]["filterFor"];
        const companyPayload = {
          Select: typeJson[type]["selectFor"],
          Paging: {
            PageIndex: "1",
            PageSize: "1000",
          },
          Filter: {
            $and: [
              {
                [filterVar]: {
                  $contains: `${company}`,
                },
              },
            ],
          },
          OrderBy: [
            {
              [filterVar]: "Asc",
            },
          ],
        };
        ls.log.Info("payload", companyPayload);
        const { Data, Count } = await mavisMapping(url, companyPayload);
        callback(null, { Data, Count });
      } else {
        callback(null, { Data: {}, Count: 0 });
      }
    } else if (type === "CApincode" || type === "SavingsAccountPincode" || type === "SavingsAccountDistaPincode") {
      const { pincode } = body;
      const url = typeJson[type]["url"];
      const filterVar = typeJson[type]["filterFor"];
      const compOp = typeJson[type]["compareOp"];
      let payload = {
        Select: typeJson[type]["selectFor"],
        Paging: {
          PageIndex: "1",
          PageSize: "1000",
        },
        Filter: {
          $and: [
            {
              [filterVar]: {
                [compOp]: `${pincode}`,
              },
            },
          ],
        },
      };
      // ls.log.Info("payload", { url, payload });
      const { Data, Count } = await CAmavisMapping(url, payload);
      // ls.log.Info("starting Count", Count);
      // const { uniqueArray, filteredCount } = getUniquePairs(Data, "Pincode");
      // callback(null, { uniqueArray, filteredCount });

      callback(null, { Data, Count });
    }
    // type params is missing
    callback(null, "Something went wrong! Check Params and Logs!");
  } catch (error) {
    ls.log.Error("Error is", error);
    callback(error);
  }
};

module.exports = { handler: handler };
