const Candidate=require("../models/Candidate");
const About=require("../models/About");
const Resume=require("../models/Resume");
/*exports.loginPage=async(req,res)=>{
    res.render("login");
    */
   exports.signuppage = async(req,res) => {

    console.log("SIGNUP PAGE ROUTE HIT");

    res.render("signup");

}
exports.signup = async (req, res) => {
    try {
        console.log("SIGNUP STARTED");

        const { Name, Gmail, Password } = req.body;

        console.log("FORM DATA RECEIVED");

        let candidate = await Candidate.findOne({ Gmail });

        if (candidate) {
            return res.send("Email already exists");
        }

        console.log("MONGODB QUERY SUCCESS");

        candidate = new Candidate({
            Name,
            Gmail,
            Password
        });

        await candidate.save();

        console.log("CANDIDATE SAVED");

        req.session.candidateId = candidate._id;

        console.log("SESSION CREATED");

        return res.render("Dashboard", {
            user: candidate
        });

    } catch (error) {
        console.error("SIGNUP ERROR:", error);

        return res.status(500).send("Signup failed: " + error.message);
    }
};
exports.loginPage=async(req,res)=>{
    res.render("login");
}
exports.login=async(req,res)=>{
    const{Gmail,Password}=req.body;
    const candidate=await Candidate.findOne({
        Gmail:Gmail,
        Password:Password
    });
    if(!candidate){
        return res.send("Invalid credentials");
    }
    if(Password!==candidate.Password){
        return res.send("Invalid credentials");
    }
    req.session.candidateId=candidate._id;
    return res.render("Dashboard",{
        user:candidate
    });
}   
exports.logout=async(req,res)=>{
req.session.destroy((err) => {

        if (err) {
            return res.status(500).send("Unable to logout");
        }
        res.redirect("/login");
    });
}
