import React from "react";
import { Link } from "react-router-dom";

export default function HeadTwo() {
  return (
    <div>
      <p>HeadTwo</p>

     
      <form action="/action_page.php">
        <label htmlFor="fname">First name:</label>
        <br />
        <input type="text" id="fname" name="fname" />
        <br />

        <label htmlFor="lname">Last name:</label>
        <br />
        <input type="text" id="lname" name="lname" />
        <br />

       
        <Link to="/admin/HeadphoneOne" className="btn">
          Go to HeadphoneOne
        </Link>
      </form>
    </div>
  );
}
