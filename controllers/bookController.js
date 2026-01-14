const bookModel = require("../models/bookModels");
// 1 Add Book Controller
exports.AddBookController = async (req, res) => {
  console.log(req.user);
  try {
    // Extract Data From Request Body
    let {
      title,
      author,
      noOfPages,
      imageUrl,
      price,
      discountPrice,
      abstract,
      publisher,
      language,
      ISBN,
      category,

      // uplodedImages,:files that are   availabale only be at req
    } = req.body;
    let imageArray = []
    req.files.forEach((eachfile) => imageArray.push(eachfile.filename));
    // from token
    let userMail = req.user;
    // Checks if all required fields exist
    if (
      title &&
      author &&
      noOfPages &&
      imageUrl &&
      price &&
      discountPrice &&
      abstract &&
      publisher &&
      language &&
      ISBN &&
      category &&
     imageArray
    ) {
      // proceed to add data
      // Check If Book Already Exists
      let existingBook = await bookModel.findOne({ title: title });
      if (existingBook) {
        // error
        res
          // conflict
          .status(409)
          .json({ message: "book with this title is already added" });
      } else {
        // procces to add
        let newBook = new bookModel({
          title,
          author,
          noOfPages,
          imageUrl,
          price,
          discountPrice,
          abstract,
          publisher,
          language,
          ISBN,
          category,
          uplodedImages:imageArray,
          userMail
        });
        await newBook.save();
        res.status(201).json({ message: "succesffuly added", newBook });
      }
      // 3
    } else {
      res.status(400).json({ message: "fields are not filled" });
    }
    // 2
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
// Get All Books Controller
exports.AllBookController=async(req,res)=>{
  try {
    let searchKey=req.query.search;
    let query={
      title:{
$regex:searchKey,
$options:'i',
      },
    };

    let bookData=await bookModel.find(query)  
    res.status(200).json({message:"succes",bookData})
   
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"somthing went wrong in server"})
  }
}
exports.getlimitedBook=async(req,res)=>{
  try {
    let limitedData=await bookModel.find().limit(6)
    res.status(200).json({message:"success",limitedData})
    
  } catch (error) {
    console.log(error)
    res.staus(500).json({message:"something went wrong"})
  }
}
//  find single book 


exports.getSingleBook=async(req,res)=>{
  try {
    let id=req.params.id
    let singleBookData=await bookModel.findById({_id:id})
     res.status(200).json(singleBookData)
    
  } catch (error) {
     console.log(error)
    res.status(500).json({message:"something went wrong"})
  }
}

