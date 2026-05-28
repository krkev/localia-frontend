# Bugfix Requirements Document

## Introduction

A failed refactoring attempt left chatbot-related files and logic in the codebase that need to be removed. The navigation flow needs to be corrected to follow the intended pattern: Landing page → Dashboard page. Additionally, the dashboard UI needs to be updated to match the specified requirements with proper sidebar, stats, search functionality, and navbar elements.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN the codebase is examined THEN chatbot-related files (FloatingChatBar.vue, geminiService.ts, useGemini.ts, useChat.ts) are present

1.2 WHEN DashboardPage.vue is rendered THEN the FloatingChatBar component is displayed and integrated with Gemini AI service

1.3 WHEN the navbar is examined THEN the navigation links do not match the specified requirements (missing '/discover' for Explore, missing '/contact' for Contact, missing Sites dropdown with filter options)

1.4 WHEN the dashboard is rendered THEN the search functionality uses the chatbot-style FloatingChatBar instead of a dropdown-type search bar

1.5 WHEN the Navbar component is examined THEN it contains login/register buttons and incorrect route structure

1.6 WHEN the dashboard sidebar is examined THEN it lacks proper integration with the main dashboard layout and filter functionality

### Expected Behavior (Correct)

2.1 WHEN the codebase is examined THEN chatbot-related files (FloatingChatBar.vue, geminiService.ts, useGemini.ts, useChat.ts) SHALL be removed

2.2 WHEN DashboardPage.vue is rendered THEN the FloatingChatBar component SHALL NOT be present or imported

2.3 WHEN the navbar is rendered THEN it SHALL display Explore (route: '/discover'), Contact (route: '/contact'), and Sites dropdown with options ('Hotels', 'Beach', 'Restaurant') that apply filters to the dashboard

2.4 WHEN the dashboard is rendered THEN it SHALL display a dropdown-type search bar that shows suggestions as the user types

2.5 WHEN a user selects a site type from the navbar dropdown THEN the dashboard SHALL display filtered results based on the selected category (e.g., if selectedOption === 'hotel', display only hotels)

2.6 WHEN the dashboard is rendered THEN it SHALL include a sidebar with a toggler, stat indicator blocks formed by card blocks, and a grid of sites with mock data

### Unchanged Behavior (Regression Prevention)

3.1 WHEN the landing page is accessed THEN the system SHALL CONTINUE TO display all existing sections (Hero, Benefits, Features, Services, HowItWorks, Testimonials, Team, Community, Pricing, Contact, FAQ, Footer)

3.2 WHEN navigation occurs between pages THEN the system SHALL CONTINUE TO use Vue Router for client-side routing

3.3 WHEN the theme toggle is used THEN the system SHALL CONTINUE TO switch between light and dark modes

3.4 WHEN the dashboard displays guide cards THEN the system SHALL CONTINUE TO use the existing GuideCard component with mock data

3.5 WHEN the sidebar is toggled THEN the system SHALL CONTINUE TO expand and collapse smoothly with transition animations

3.6 WHEN responsive breakpoints are triggered THEN the system SHALL CONTINUE TO adapt the layout for mobile, tablet, and desktop views
