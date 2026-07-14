import { Link } from "react-router-dom";
import Footer from './Footer';
import {email, year, oceanAlt, footerImage_ocean} from './Constants';

function SecondPage() {
  
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
        <title>React App - Website Design 2</title>
      </head>
      <body>
        <section className="background-viewer">
          <h3>Life with Quora</h3>
          <p>
            i started writing as an amateur writer to answer questions for its
            readers in July 2018.{" "}
            <a
              href="https://en.wikipedia.org/wiki/Q%26A_software/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Quora-A place to share knowledge and experience. A place towards a
              better life.
            </a>
            From then until the end of 2022, I answered nearly 10,000 questions
            on this forum with topics covering from computer technology (215
            questions), science, philosophy in life to mostly my personal
            experiences at the early stage, social media puzzles to searching
            and presenting information, etc.
          </p>
          <p>
            what I was trying to do and also encouraged me to continue was to
            help people to live a better and more interesting and informative
            life. I illustrated my personal life experiences no matter they were
            successful or not and provided what I found from what I read on
            internet to them so that they could avoid going detours in their own
            life.
          </p>
          <p>
            although I am not working for Quora right now, these 4-5 years of
            living with her did expand my horizons and give me a chance to let
            me understand this world in a better way. During this journey, I
            grew with my audiences and we moved forward together.
          </p>
          <h3>In Calgary Food Bank</h3>
          <p>
            I worked for Calgary Food Bank{" "}
            <a
              href="https://www.calgaryfoodbank.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Calgary Food Bank
            </a> for 8 months as a volunteer. There, I worked in Warehouse, on
            Distribution Line, and also in Admin office as a greeter. I couldn't
            forget those days when I worked with side by side with those young
            people who were much younger than me to package the food for the
            clients at the end of the distribution line. I was proud of my work
            and thankful of the pleasure and confidence that Food Bank had
            brought to me. Calgary Food Bank will forever live in my memory!
          </p>
          <div>
            <p>If you want to know me more, please click here </p>
            {/*This is a relative link that links to another webpage in component SecondPage*/}
            <Link to="/thirdPage">
              <span style={{ color: "#ff0000" }}>Know More...</span>
            </Link>
          </div>
          <Footer image = {footerImage_ocean} alt = {oceanAlt} email = {email} year = {year}/>
        </section>
      </body>
    </html>
  );
}

export default SecondPage;
