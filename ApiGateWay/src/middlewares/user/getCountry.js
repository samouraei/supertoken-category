const Country = require('../models/countryModel');
const catchAsync = require('../utils/catchAsync');
const {message} = require('../utils/messages_user');




exports.findCountry = catchAsync(async (req, res, next) => {
    // Get page number from query, default to 1 if not provided
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 20; // Number of countries per page
    const skip = (page - 1) * limit; // Calculate how many items to skip
    
    // Find countries with pagination
    const countryList = await Country.find()
        .skip(skip)
        .limit(limit)
        .select('name _id'); // Select both the name and _id fields
    
    // Get total count of countries for pagination metadata
    const totalCountries = await Country.countDocuments();

    // Return the country list along with pagination info
    return message('custom_message', {
        countryList,
        status: 200,
        totalCountries,
        currentPage: page,
        totalPages: Math.ceil(totalCountries / limit)
    }, req, res);
});
