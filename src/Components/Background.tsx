import {Link} from 'react-router-dom';
import Footer from './Footer';
import {email, year, landAlt, footerImage_land} from './Constants';


function Background() {
  return (
    <>
     <section className="background-viewer">
      {/* This is one of the headings */}
      <h3>Background</h3>
      {/* This is a paragraph */}
      <p>
        my name is Yingzi Li, and I have a passion for computer programming.
        Since December 2018, I have been learning and developing several web and desktop
        applications using <em>Java</em>, <em>JavaScript</em>,
        <em>PHP</em>, <em>HTML</em>, <em>CSS</em>, and other database technologies.
        Front-end framework like React, front-end styling libraries such as
        Bootstrap and backend server technologies such as Tomcat server, XAMPP
        Apache Server and Express server are also involved.
      </p>
      <p>
        object-oriented methodology, MVC (Model-View-Controller) architectural
        pattern and client-server communications in a networked environment do
        influence and instruct my program design and implementation. These
        software development philosophies are always what I have been pursuing
        in solving real-world problems.
      </p>
      <p>
        although holding and Computer Science BSc. Degree from University of
        Calgary Computer Technology Diploma from Southern Alberta Institute of
        Technology y which I got quite a long time ago, I understand that I need
        to and also should keep on learning new computer technologies and updating
        myself so as to make myself catch up with and even stand in the front in
        this challenging field. <br /> <br />{" "}
        <span style={{ color: "orange" }}>R</span>ight now, I am engaging in
        University of Calgary Front-End Web Development Certificate courses
        studies. Without any doubt, it will help me to expand my horizons in
        using Javascript, HTML and CSS to enhance user experience in their
        visuals and interactions in the web. And I also want to take this chance
        to force myself to go to a next level as a <strong>web developer</strong>.
      </p>
     <div>
        <p>If you want to know me more, please click here </p>
        {/*This is a relative link that links to another webpage in component SecondPage*/}
        <Link to="/secondPage"><span style = {{ color: "#ff0000" }}>Know More...</span></Link>
     </div>
     <Footer image = {footerImage_land} alt = {landAlt} email = {email} year = {year}/>
     </section>
    </>
  );
}

export default Background;
