const axios = require("../../utils/axios.js");
const utils = require('../utils/UtilFunctions.js');
const yaml = require("js-yaml");
const fs = require("fs");
const config = yaml.load(fs.readFileSync( process.argv[2], 'utf8'));

  exports.getFromcustomerService = async (requestUrl,token) => {
    let serviceResponseObject = {};
    console.debug(`getcustomerService: partnerConfigURL=${requestUrl}`);
      let headers = {'Content-Type': 'application/json'};
      if(config.env!=='Team14') {
          headers= {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
          }
      }
    await axios.get(`${requestUrl}`,{
        headers: headers
    })
        .then((response) => {
          serviceResponseObject = response;
        })
        .catch(( e)=> {
        console.debug(e);
        throw e;
      })
        return serviceResponseObject;

  };



    exports.postTocustomerService = async (requestUrl, payload,token) => {
      let serviceResponseObject = {};

      console.debug(`postTocustomerService: partnerConfigURL=${requestUrl}`);
      console.debug(`postTocustomerService: payload=${utils.convertJSONToString(payload)}`);
      let headers = {'Content-Type': 'application/json'};
      if(config.env!=='Team14') {
          headers= {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
          }
      }
      await axios.post(`${requestUrl}`, payload,{

        headers: headers

      })
          .then((response) => {
            serviceResponseObject = response;
          })
          .catch(( e)=> {
              console.debug(e);
              throw e;
          })

      return serviceResponseObject;
    };