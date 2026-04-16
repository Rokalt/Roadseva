/**
 * districts.js
 * All Indian states/UTs with key districts.
 */

const INDIA_STATES = {
  'Andhra Pradesh': [
    'Visakhapatnam','Vijayawada','Guntur','Nellore','Kurnool',
    'Tirupati','Kakinada','Rajahmundry','Anantapur','Kadapa'
  ],
  'Assam': [
    'Guwahati','Dibrugarh','Silchar','Jorhat','Nagaon',
    'Tezpur','Tinsukia','Bongaigaon'
  ],
  'Bihar': [
    'Patna','Gaya','Muzaffarpur','Bhagalpur','Darbhanga',
    'Purnia','Ara','Begusarai','Munger','Samastipur'
  ],
  'Chhattisgarh': [
    'Raipur','Bilaspur','Durg','Korba','Rajnandgaon',
    'Jagdalpur','Raigarh','Ambikapur'
  ],
  'Delhi': [
    'New Delhi','North Delhi','South Delhi','East Delhi','West Delhi',
    'Central Delhi','Shahdara','Dwarka'
  ],
  'Goa': [
    'Panaji','Margao','Vasco da Gama','Mapusa','Ponda'
  ],
  'Gujarat': [
    'Ahmedabad','Surat','Vadodara','Rajkot','Bhavnagar',
    'Jamnagar','Junagadh','Gandhinagar','Anand','Kutch'
  ],
  'Haryana': [
    'Gurugram','Faridabad','Panipat','Ambala','Karnal',
    'Hisar','Rohtak','Sonipat','Yamunanagar'
  ],
  'Himachal Pradesh': [
    'Shimla','Manali','Dharamshala','Mandi','Solan',
    'Kullu','Hamirpur','Bilaspur'
  ],
  'Jharkhand': [
    'Ranchi','Jamshedpur','Dhanbad','Bokaro','Deoghar',
    'Hazaribagh','Giridih','Dumka'
  ],
  'Karnataka': [
    'Bengaluru','Mysuru','Mangaluru','Hubli-Dharwad','Belagavi',
    'Davangere','Bellary','Gulbarga','Shimoga','Tumkur'
  ],
  'Kerala': [
    'Thiruvananthapuram','Kochi','Kozhikode','Thrissur','Kollam',
    'Palakkad','Alappuzha','Kannur','Kottayam','Malappuram'
  ],
  'Madhya Pradesh': [
    'Bhopal','Indore','Jabalpur','Gwalior','Ujjain',
    'Sagar','Rewa','Satna','Dewas','Ratlam'
  ],
  'Maharashtra': [
    'Mumbai','Pune','Nagpur','Nashik','Aurangabad',
    'Thane','Solapur','Kolhapur','Amravati','Navi Mumbai'
  ],
  'Odisha': [
    'Bhubaneswar','Cuttack','Rourkela','Berhampur','Sambalpur',
    'Puri','Balasore','Baripada'
  ],
  'Punjab': [
    'Chandigarh','Ludhiana','Amritsar','Jalandhar','Patiala',
    'Bathinda','Mohali','Pathankot','Hoshiarpur'
  ],
  'Rajasthan': [
    'Jaipur','Jodhpur','Udaipur','Kota','Ajmer',
    'Bikaner','Alwar','Bhilwara','Sikar','Bharatpur',
    'Sri Ganganagar','Pali','Tonk','Chittorgarh','Jaisalmer'
  ],
  'Tamil Nadu': [
    'Chennai','Coimbatore','Madurai','Tiruchirappalli','Salem',
    'Tirunelveli','Erode','Vellore','Thoothukudi','Thanjavur'
  ],
  'Telangana': [
    'Hyderabad','Warangal','Nizamabad','Karimnagar','Khammam',
    'Mahbubnagar','Nalgonda','Adilabad'
  ],
  'Uttar Pradesh': [
    'Lucknow','Kanpur','Agra','Varanasi','Prayagraj',
    'Meerut','Noida','Ghaziabad','Bareilly','Aligarh'
  ],
  'West Bengal': [
    'Kolkata','Howrah','Durgapur','Siliguri','Asansol',
    'Darjeeling','Bardhaman','Kharagpur','Haldia'
  ],
};

/** Get sorted list of all state names */
export const getStates = () => Object.keys(INDIA_STATES).sort();

/** Get districts for a given state */
export const getDistricts = (state) => INDIA_STATES[state] || [];

/** Flat list of all districts (for backward compat) */
const DISTRICTS = Object.values(INDIA_STATES).flat();

export { INDIA_STATES };
export default DISTRICTS;
