import Header from './Header';
import Background from './Background';
import {welcomeMsg, photoAlt, imagePhoto, photo_width, photo_height} from './Constants';

function Home() {
    return(
      <div className="App">
        <Header welcomeMsg={welcomeMsg} image = {imagePhoto} alt = {photoAlt} 
          width = {photo_width} height = {photo_height}/>
        <Background />
      </div>
    )
}

export default Home;