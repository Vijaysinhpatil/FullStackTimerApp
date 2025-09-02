const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const app = express();
const PORT = 4000;
const fs = require("fs");
const { error, time } = require("console");
const { join } = require("path");
const DATAFILE = "timeData.json";

// middlewares
app.use(cors());
app.use(bodyParser.json());

//get route to display time

app.get("/time", (req, res) => {
  fs.readFile(DATAFILE, "utf-8", async (err, data) => {
    if (err) {
      console.log("Error", err);
      return res.status(400).json({
        error: "Not able to read The Data",
      });
    }
    try {
      const parseData = await JSON.parse(data || "{}");
      res.json({
        time: parseData.time || 0,
        success: "Data Fetched Successfully",
      });
    } catch (err) {
      console.log("Error => ", err);
      return res.status(400).json({
        error: "Invalid Format",
      });
    }
  });
});

//post => Saving Data 

app.post('/time' , (req , res) => {

  const {time} = req.body;

  //validations
  if(typeof time !== 'number')
  {
    return res.status(400).json({
      error : "Value Must Be Integer"
    })
  }
  
  //saving data

  const DataToSave = JSON.stringify({ time })
  //writing the data to the file
 
   fs.writeFile(DATAFILE , DataToSave , async(err ) => {
     
             if(err)
             {
               console.log("Error is Occured");
                return res.status(400).json({
                  error : "Enable to save Data"
                })               
             }
   })

   res.json({
    time : time,
    success : "Data saved Successfully"
   })

})

//resetting the data
app.post('/time/reset' , (req , res) => {

     const resetData = JSON.stringify({time : 0})

    fs.writeFile(DATAFILE , resetData , (err) => {
      if(err)
      {
        console.log("Error =>" , err);
        return res.status(400).json({
          error : "Can not able to reset the data"
        })
      }
    })

    res.json({
      time : 0 ,
      success : "Data resetted"
    })
})
app.listen(PORT, () => {
  console.log(`Server is Getting Connected at PORT ${PORT}`);
});
