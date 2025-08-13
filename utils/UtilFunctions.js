const moment = require('moment');
const constants = require('../utils/constants');
let launchDarklyConfig = {};

exports.generateErrorObject = (err) => {
  let errorObj = {};
  if (process.env.NODE_ENV !== 'unittest') {
    console.debug(`generateErrorObject=${exports.convertJSONToString(err)}`);
    errorObj = {
      error: {
        errorstatuscode: err.response.status,
        errormessagefromservice: err.response.data && err.response.data.errorMessage,
        errormessage: err.message,
        additionalerrorinfo: err.response.data && err.response.data.additionalErrorInfo,
      },
    };
  }
  return errorObj;
};

exports.updateStatusObject = (status, statusMessage) => {
  console.debug(`status=${status}, statusMessage=${statusMessage}`);
  return {
    queuestatus: status,
    queuemessage: statusMessage,
  };
};

exports.getQueueStatus = (message) => exports.convertStringToJSON(message).queuestatus;

exports.getQueueMessage = (message) => exports.convertStringToJSON(message).queuemessage;

exports.isExistingPartner = (message) => Boolean(exports.convertStringToJSON(message).isexistingpartner);

exports.isReturnedPartner = (message) => Boolean(exports.convertStringToJSON(message).isreturnedpartner);

exports.isMapGrowthAvailable = (message) => {
  const products = exports.convertStringToJSON(message).products;
  return products.find((item) => item.type === constants.MAP_GROWTH_PRODUCT)  ? true : false;
}

exports.isFluencyAvailable = (message) => {
  const products = exports.convertStringToJSON(message).products;
  return products.find((item) => item.type === constants.FLUENCY_PRODUCT)  ? true : false;
}

exports.isCoachAvailable = (message) => {
  const products = exports.convertStringToJSON(message).products;
  return products.find((item) => item.type === constants.COACH_PRODUCT)  ? true : false;
}

exports.shouldSkipTesting = (payload) => {
  const isExistingPartner = exports.isExistingPartner(payload);
  const isReturnedPartner = exports.isReturnedPartner(payload);
  const hasMapProduct = exports.isMapGrowthAvailable(payload);
  const shouldSkip = (isExistingPartner && !isReturnedPartner) || (isExistingPartner && isReturnedPartner && !hasMapProduct);
  console.debug(`shouldSkipTesting: isexistingpartner=${isExistingPartner}, isreturnedpartner=${isReturnedPartner}, hasMapProduct=${hasMapProduct}, shouldSkipTesting=${shouldSkip}`);
  return shouldSkip;
};
exports.getProduct = (message, productName) => (exports.convertStringToJSON(message).products).find((product) => product.type === productName);


exports.convertStringToJSON = (content) => {
  if (typeof (content) !== 'object') {
    try{
      return JSON.parse(content);
    } catch(err){
      console.debug(`convertStringToJSON=${err}`);
      return content
    }
  }
  return content;
};
exports.sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

exports.convertJSONToString = (content) => {
  if (typeof (content) === 'object') {
    try{
      return JSON.stringify(content);
    }
    catch(err){
      console.debug(`convertJSONToString=${err}`);
      return content
    }

  }
  return content;
};

exports.getUTCTimeInString = () => moment.utc(new Date()).format('MM/DD/YYYY HH:mm:ss');

exports.isEmptyOrNull = (value) => (value === '' || value === null || value === undefined);

exports.getMessageOrigin = (messageBody) => messageBody.messageorigin || '';

exports.getTargetEnvironment = (origin) => {
  let result;
  if (origin.toLowerCase() === 'dev') {
    result = 'TEAM14';
  } else if (origin.toLowerCase() === 'qa') {
    result = 'INT03';
  } else {
    result = origin;
  }
  console.debug(`getTargetEnvironment: origin[${origin}], transformed result[${result}]`);
  return result;
};

exports.setFeatureFlagInfo = (response) => {
  console.debug(`launchDarklyConfig: ${JSON.stringify(response)}`);
  launchDarklyConfig = response;
}
exports.getFeatureFlagInfo = (configName) => launchDarklyConfig[configName];