import logo from './logo.svg';
import './App.css';
import Mui_components from './Mui_components';
import Complain_Form from './Complain_Form';
import Sign_up from './Authentication/Sign_up';
import Sign_in from './Authentication/Sign_in';
import Complaint_form from './Citizen/Complaint_form';
import Header from './Components/Header';
import Header_sec from './Citizen/Header_sec';
import Complaint_sec from './Citizen/Complaint_sec';
import AboutUs_sec from './Citizen/AboutUs_sec';
import Services_sec from './Citizen/Services_sec';
import ContactUs from './Citizen/ContactUs';
import Footer from './Components/Footer';

function App() {
  return (
    <div className="App">

      {/* <Sign_up /> */}
      {/* <Sign_in /> */}
      {/* <Complaint_form /> */}
      <Header />
      <Header_sec />
      <Complaint_sec />
      <AboutUs_sec />
      <Services_sec />
      <ContactUs />
      <Footer />

      {/* <Mui_components/> */}
      {/* <Complain_Form/> */}
    </div>
  );
}

export default App;
