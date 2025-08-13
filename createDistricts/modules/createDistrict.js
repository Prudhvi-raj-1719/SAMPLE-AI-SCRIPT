createDistrict.js
const customerService = require('../../services/services/customerService');
const utils = require('../../utils/UtilFunctions');
const yaml = require('js-yaml');
const fs = require('fs');
const config = yaml.load(fs.readFileSync(process.argv[2], 'utf8'));
exports.execute = async (input, token) => {
    let Location = utils.isEmptyOrNull(input.Location) ? constants.NOT_FOUND : input.Location;
    Location = Location.substring(0, 50);
    console.debug(`execute: Location=${Location}`);

    const districtCreationPayload = {
        partner:
            {
                customName: input.agencyName,
                ncesName: input.agencyName,
                organizationNumber: input.agencyCode,
                Location: input.Location,
                timeZone: input.timeZone,
                editedBy: config.scriptConfig.EDITED_BY_LABEL,

            },
    };
    const createDistrictResponse = await createDistrict(districtCreationPayload, token);

    return createDistrictResponse;

};

async function createDistrict(districtCreationPayload, token) {
    let responseData = {};
    await customerService.postTocustomerService(config.pyron.coloGatewayUrl + '/partnerConfig/partners', districtCreationPayload, token)
        .then((response) => {
            if (response.status === 201 && (response.data && response.data.businessIdentifier !== null)) {
                responseData = {
                    businessIdentifier: response.data.businessIdentifier,
                    status: 'SUCCESS',
                };
            } else {
                console.error(`Creation of district failed with response=${utils.convertJSONToString(response)}`);
            }
        })
        .catch((err) => {
            console.error(err);
            throw err;
        });
    return responseData;
}