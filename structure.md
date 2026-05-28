the project had a refactoring that failed! 
remove the chatbot related file and it's logic!

the intend flow is: 

landing page -> dashboard page 

# the dashboard UI constraint: 

- a sidebar component with a toggler for the sidebar it'self
- a stat indicator bloc formed by card bloc 
- a search bar of dropdown type when the user is taping his text
- a grid of sites with mock data (the api is not connected right now, it's for later)

# the navlinks / elements in the navbar: 
- Explore (route: '/discover')
- Contact (route: '/contact')
- sites dropdown ('Hotels', 'beach', 'restaurant'), both point to the dashboard with the filter applied 
if(selectedOption === 'hotel') display the hotels right on the dashboard 

