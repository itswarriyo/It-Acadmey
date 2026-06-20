const enqueryModle = require("../Molde/It-molde");



let enqueryInsert = async (req, res) => {
    try {
        let { name, email, pass1, pass2 ,country , otp  } = req.body;


        let enquiry = new enqueryModle({
            name,
            email,
            pass1,
            pass2,
            country,
            otp
        });

        await enquiry.save();


        res.send({ status: 1, message: "Information Saved Successfully!" , Data:enquiry });

    } catch (err) {
        res.send({ status: 0, message: "Error while saving data", error: err });
    }
}

module.exports = {enqueryInsert}

