import Footer from './Footer';
import {email, year, bisonAlt, footerImage_bison} from './Constants';

function ThirdPage() {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <title>React App - Website Design 3</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Web site created using create-react-app"/>
		    <script src="https://cdnjs.cloudflare.com/ajax/libs/modernizr/3.13.1/modernizr.min.js"></script>
		    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet" />
		    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@400;700&display=swap" rel="stylesheet"/>
		    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css"></link>
      </head>
      <body>
        <section className="list-viewer">
          <h3>Applications developed (in list format)</h3>
          <ul>
            <li style={{ color: "red" }}>
              Online Student Registration System (OSRS)
            </li>
            <ol>
              <li>
                <span style={{ color: "#0af454" }}>JSP-TomCat version</span> --
                Java Server Page, HTML, CSS, SQL, MySQL database
              </li>
              <li>
                <span style={{ color: "#0af454" }}>Java version</span> --
                Java, SQL, MySQL database
              </li>
              <li>
                <span style={{ color: "#0af454" }}>Javascript-PHP version</span>{" "}
                -- Javascript, JQuery, PHP, HTML, CSS, SQL, XAMPP server, MySQL
                database
              </li>
              <li>
              <span style={{ color: "#0af454" }}>React-PHP version</span> -- React, BootStrap, Javascript, SQL, PHP,
                XAMPP server, MySQL database
              </li>
            </ol>
            <br />
            <li style={{ color: "red" }}>Calendar System</li>
            <ol>
              <li><span style={{ color: "#0af454" }}>Java version</span> -- Java</li>
              <li>
              <span style={{ color: "#0af454" }}>Javascript-PHP version</span> -- Javascript, SQL, PHP, MySQL database
              </li>
              <li>
              <span style={{ color: "#0af454" }}>Jvascript</span> -- Javascript, SQL, Node.js, JSON server, Express
                Server, MySQL database
              </li>
            </ol>
          </ul>
        </section>
        <br />
        <section>
          <h3>Applications developed (in table format)</h3>
      
          <div className="table-viewer">
            <table className ="table table-hover table-striped myTable">
            <tr className = "row justify-content-center">
                <th style={{ color: "blue", backgroundColor: "lightGray" }}>System</th>
                <th colSpan={7} style={{ color: "red"}}>Calendar System</th>
            </tr>
            <tr>
              <td rowSpan = {7} style={{ color: "blue", backgroundColor: "lightGray" }}>Technologies</td>
              <td style={{ borderBottom: "5px solid red" }}>Java</td>
            </tr>
            <tr>
                <td>Javascript</td>
            </tr>
            <tr>
                <td>HTML, CSS</td>
            </tr>
            <tr>
                <td>Node.js</td>
            </tr>
            <tr>
                <td>PHP</td>
            </tr>
            <tr>
                <td>JSON Server</td>
            </tr>
            <tr>
                <td>Express Server</td>
            </tr>  
          </table>

          <table className = "myTable">
            <tr style={{ color: "blue", backgroundColor: "lightGray" }}>
                <th>System</th>
                <th colSpan={7}>Technologies</th>
            </tr>
            <tr style={{ borderBottom: "5px solid red" }}>
                <td rowSpan={2} style={{color: "red", width: "10px", borderBottom: "none" }}>Online Student Registration System</td>
                <td>Java</td>
                <td>SQL</td>
                <td>MySQL</td>
                <td colSpan={4}></td>
            </tr>
            <tr>
              <td>Javascript</td>
              <td>SQL</td>
              <td>MySQL</td>
              <td>HTML, CSS</td>
              <td>Node.Js</td>
              <td>PHP</td>
              <td>XAMPP</td>
          </tr>
          </table>
        </div>
  
        </section>
        <Footer image = {footerImage_bison} alt = {bisonAlt} email = {email} year = {year}/>
      </body>
    </html>
  );
}

export default ThirdPage;
