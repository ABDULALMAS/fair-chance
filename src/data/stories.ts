import type { Dream } from "./dreams";

export interface Story {
  id: string;
  name: string;
  city: string;
  state: string;
  dream: Dream;
  story: string;
  sharedAt: string;
  anonymous?: boolean;
}

export const STORIES: Story[] = [
  {
    id: "s1",
    name: "Ananya Kumari",
    city: "Patna",
    state: "Bihar",
    dream: "Civil Servant",
    story:
      "I want to serve my district as a collector. My mother, a schoolteacher, believes a fair system is the only inheritance she can leave me.",
    sharedAt: "Today",
  },
  {
    id: "s2",
    name: "Rohit Sharma",
    city: "Kota",
    state: "Rajasthan",
    dream: "Engineer",
    story:
      "Two attempts, thousands of hours, one small hostel room. I don't want to top the country - I just want the paper to be honest.",
    sharedAt: "Today",
  },
  {
    id: "s3",
    name: "Fatima Sheikh",
    city: "Hyderabad",
    state: "Telangana",
    dream: "Doctor",
    story:
      "My grandmother died in a village with no doctor. I promised her I'd become one. Please let the process be worth her memory.",
    sharedAt: "Yesterday",
  },
  {
    id: "s4",
    name: "Karthik Raja",
    city: "Chennai",
    state: "Tamil Nadu",
    dream: "Scientist",
    story:
      "I grew up watching ISRO launches on a borrowed TV. Every mark I earn belongs partly to my neighbours who cheered along.",
    sharedAt: "Yesterday",
  },
  {
    id: "s5",
    name: "Meera Iyer",
    city: "Jaipur",
    state: "Rajasthan",
    dream: "Teacher",
    story:
      "I want to teach the girls in my village that they can sit for any exam in this country. Fairness is the first lesson.",
    sharedAt: "2 days ago",
  },
  {
    id: "s6",
    name: "Suresh Sahu",
    city: "Balasore",
    state: "Odisha",
    dream: "Civil Servant",
    story:
      "In my village, the postman is the most respected person. I want to earn that kind of trust - one honest exam at a time.",
    sharedAt: "2 days ago",
  },
  {
    id: "s7",
    name: "Priya Deshmukh",
    city: "Pune",
    state: "Maharashtra",
    dream: "Engineer",
    story:
      "I code late into the night on a second-hand laptop. My dream is small: a job where nobody asks whose daughter I am.",
    sharedAt: "3 days ago",
  },
  {
    id: "s8",
    name: "Aditya Verma",
    city: "Lucknow",
    state: "Uttar Pradesh",
    dream: "Civil Servant",
    story:
      "My father drives an auto. Every kilometre he drives is a page of my notebook. I owe him a fair result.",
    sharedAt: "3 days ago",
  },
  {
    id: "s9",
    name: "Neha Banerjee",
    city: "Kolkata",
    state: "West Bengal",
    dream: "Artist",
    story:
      "Art scholarships changed my life. I want every child in Kumartuli to know that talent is enough, if the process is clean.",
    sharedAt: "4 days ago",
  },
  {
    id: "s10",
    name: "Vikram Singh",
    city: "Chandigarh",
    state: "Punjab",
    dream: "Doctor",
    story:
      "My sister is my first patient - she quizzes me every night on anatomy. Her belief is bigger than any coaching class.",
    sharedAt: "4 days ago",
  },
  {
    id: "s11",
    name: "Anjali Nair",
    city: "Kochi",
    state: "Kerala",
    dream: "Scientist",
    story:
      "The sea taught me patience. Research will teach me discipline. All I need is a level tide to swim in.",
    sharedAt: "5 days ago",
  },
  {
    id: "s12",
    name: "Ravi Patel",
    city: "Ahmedabad",
    state: "Gujarat",
    dream: "Entrepreneur",
    story:
      "I want to build a company that hires from small towns. It starts with a fair education that recognises them.",
    sharedAt: "5 days ago",
  },
  {
    id: "s13",
    name: "Isha Rao",
    city: "Bengaluru",
    state: "Karnataka",
    dream: "Engineer",
    story:
      "I'm the first in my family to touch a keyboard. Fair exams are what turned a curious kid into a candidate.",
    sharedAt: "6 days ago",
  },
  {
    id: "s14",
    name: "Manish Yadav",
    city: "Bhopal",
    state: "Madhya Pradesh",
    dream: "Teacher",
    story:
      "I want to run a small school with big windows. My students will grow up knowing that merit is respected here.",
    sharedAt: "6 days ago",
  },
  {
    id: "s15",
    name: "Simran Kaur",
    city: "Amritsar",
    state: "Punjab",
    dream: "Doctor",
    story:
      "Langar taught me service. Medicine will teach me science. Both need honesty at the door.",
    sharedAt: "1 week ago",
  },
  {
    id: "s16",
    name: "Debashish Das",
    city: "Guwahati",
    state: "Assam",
    dream: "Civil Servant",
    story:
      "Floods take our homes every year. I want to be the officer who prepares the district before the water arrives.",
    sharedAt: "1 week ago",
  },
  {
    id: "s17",
    name: "Aarushi Mehta",
    city: "Surat",
    state: "Gujarat",
    dream: "Artist",
    story:
      "I stitch my mother's designs into modern silhouettes. A fair chance is all a craftsman's daughter really asks for.",
    sharedAt: "1 week ago",
  },
  {
    id: "s18",
    name: "Naveen Kumar",
    city: "Ranchi",
    state: "Jharkhand",
    dream: "Engineer",
    story:
      "My colony has one street lamp. Under it, three of us prepare together. We just want the exam to be as steady as that light.",
    sharedAt: "1 week ago",
  },
  {
    id: "s19",
    name: "Sonal Chauhan",
    city: "Dehradun",
    state: "Uttarakhand",
    dream: "Scientist",
    story:
      "The mountains taught me to climb slowly. Research is the same. Please let the ropes be strong for everyone.",
    sharedAt: "1 week ago",
  },
  {
    id: "s20",
    name: "Harpreet Gill",
    city: "Shimla",
    state: "Himachal Pradesh",
    dream: "Teacher",
    story:
      "In a village school I want to be the teacher I never had - patient, fair, and full of stories.",
    sharedAt: "1 week ago",
  },
  {
    id: "s21",
    name: "Rashid Bhat",
    city: "Srinagar",
    state: "Jammu & Kashmir",
    dream: "Doctor",
    story:
      "Winter here is long. Books are longer. I dream of a fair chance to serve my valley in a white coat.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s22",
    name: "Kavya Reddy",
    city: "Vijayawada",
    state: "Andhra Pradesh",
    dream: "Entrepreneur",
    story:
      "I want to build simple apps for farmers like my grandfather. A fair education gave me the tools; a fair exam gives me the wings.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s23",
    name: "Nikhil Joshi",
    city: "Nagpur",
    state: "Maharashtra",
    dream: "Civil Servant",
    story:
      "I lost my father last year. His last words were, 'Study, but stay honest.' The system owes him honesty too.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s24",
    name: "Divya Menon",
    city: "Thiruvananthapuram",
    state: "Kerala",
    dream: "Scientist",
    story:
      "Libraries raised me. I want to grow up and give one back to a small town that has none.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s25",
    name: "Sameer Khan",
    city: "New Delhi",
    state: "Delhi",
    dream: "Engineer",
    story:
      "The metro is my study room. The city is loud but my goal is clear. A clean paper is the least the city owes us.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s26",
    name: "Ritika Sen",
    city: "Siliguri",
    state: "West Bengal",
    dream: "Doctor",
    story:
      "My mother is a nurse. She has seen how much a fair opportunity can heal. I want to carry that stethoscope forward.",
    sharedAt: "2 weeks ago",
  },
  {
    id: "s27",
    name: "Anonymous",
    city: "Panaji",
    state: "Goa",
    dream: "Artist",
    story:
      "I paint the sea because it is the one thing that never asks for a caste, a class, or a connection.",
    sharedAt: "3 weeks ago",
    anonymous: true,
  },
  {
    id: "s28",
    name: "Tenzing Bhutia",
    city: "Gangtok",
    state: "Sikkim",
    dream: "Civil Servant",
    story:
      "From the highest state, a very small dream - to be trusted with a district that raised me.",
    sharedAt: "3 weeks ago",
  },
  {
    id: "s29",
    name: "Bishal Debbarma",
    city: "Agartala",
    state: "Tripura",
    dream: "Teacher",
    story:
      "The forests taught me to listen. Children will teach me to explain. All I ask is a fair path between the two.",
    sharedAt: "3 weeks ago",
  },
  {
    id: "s30",
    name: "Lalthanmawii",
    city: "Aizawl",
    state: "Mizoram",
    dream: "Scientist",
    story:
      "The clouds sit low on our hills. My ambitions sit high above them. Please let the ladder be fair for all who climb.",
    sharedAt: "3 weeks ago",
  },
];
