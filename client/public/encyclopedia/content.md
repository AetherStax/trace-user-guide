# Trace Restoration BDM CRM Encyclopedia
## Comprehensive Guide to Zoho CRM for Business Development Managers

---

## Table of Contents

1. [Introduction & CRM Fundamentals](#-introduction-crm-fundamentals)
2. [Home Dashboard](#-home-dashboard)
3. [Sales Modules](#-sales-modules)
   - [Leads](#-leads)
   - [RFPs](#-rfps)
   - [Accounts](#-accounts)
   - [Account Contacts](#-account-contacts)
   - [Opportunities](#-opportunities)
   - [Properties](#-properties)
   - [Forecasts](#-forecasts)
   - [Campaigns](#-campaigns)
4. [Activities](#-activities)
   - [Tasks](#-tasks)
   - [Meetings](#-meetings)
   - [Calls](#-calls)
5. [Google Integration](#-google-integration)
   - [Google Contacts Sync](#-google-contacts-sync)
   - [Google Calendar Sync](#-google-calendar-sync)
  26. [Gmail Chrome Extension](#-gmail-chrome-extension)
27. [Zoho RouteIQ](#-zoho-routeiq)
    - [Map Visualization](#-map-visualization)
    - [Route Planning](#-route-planning)
    - [Mobile App](#-mobile-app)
28. [Inventory](#-inventory)  - [Service Products](#-service-products)
   - [Vendors/Subs](#-vendorssubs)31. [Common Tasks & Workflows](#-common-tasks-workflows)
32. [Tips & Best Practices](#-tips-best-practices)
---

## Introduction & CRM Fundamentals

### What is Zoho CRM?

Zoho CRM is a cloud-based customer relationship management system that helps Trace Restoration's Business Development Managers track, manage, and nurture relationships throughout the entire sales cycle. From the moment a lead enters our system to closing a deal and maintaining ongoing customer relationships, Zoho CRM serves as your central hub for all sales activities.

### Navigation Overview

The CRM interface consists of several key areas:

**Left Navigation Panel**: Contains all modules organized into folders:
- **Sales**: Core sales modules (Leads, Accounts, Opportunities, etc.)
- **Activities**: Task management (Tasks, Meetings, Calls)
- **Inventory**: Products and vendors

**Top Bar**: Quick access to:
- Search functionality
- Add New records
- Calendar
- Notifications (Signals)
- Settings
- Profile menu

**Main Content Area**: Displays module data, dashboards, and record details

### Key CRM Concepts

**Records**: Individual entries in the CRM (e.g., a lead, an account, an opportunity). Each record contains fields with specific information.

**Modules**: Categories of records (Leads, Accounts, Contacts, etc.). Think of modules as different filing cabinets for different types of information.

**Fields**: Individual pieces of information within a record (Name, Email, Phone, etc.). Fields can be required or optional.

**Related Lists**: Connections between records (e.g., Contacts related to an Account, Opportunities related to a Property).

**Activities**: Actions you take (Calls, Meetings, Tasks) that get logged and tracked in the CRM.

---

## Home Dashboard

### Overview

The Home dashboard is your command center when you log into Zoho CRM. It provides a quick snapshot of your activity metrics and upcoming tasks.

### Dashboard Components

**Manager's Home Dashboard** (Current View):

1. **Activity Metrics Cards**:
   - **Meetings Yesterday**: Count of meetings you conducted yesterday
   - **Meetings WTD** (Week to Date): Total meetings this week
   - **Meetings MTD** (Month to Date): Total meetings this month
   - **Calls Yesterday**: Count of calls you made yesterday
   - **Calls WTD**: Total calls this week
   - **Calls MTD**: Total calls this month

2. **All Meetings Table**:
   - Shows upcoming and recent meetings
   - Displays: Title, From (start time), To (end time), Related To (linked record), Contact Name, Host
   - Click any meeting to view full details

### Using the Home Dashboard

**Refreshing Data**: Click the refresh icon (circular arrow) in the top right to update all dashboard components with the latest data.

**Switching Dashboards**: Use the dropdown menu next to "Manager's Home" to switch between different dashboard views if multiple are configured.

**Quick Actions**: The "+" icon in the left panel allows you to quickly create new records without navigating to specific modules.

---

## Sales Modules

---

## Leads

### What is a Lead?

A lead represents a potential customer who has expressed interest in Trace Restoration's services but hasn't yet been qualified as a viable opportunity. Leads are the starting point of your sales pipeline.

### When to Create a Lead

- Someone fills out a contact form on the website
- You meet a potential client at a networking event
- You receive a referral from an existing customer
- A property manager reaches out for information
- You identify a potential client through research

### Lead Fields & Information

**Basic Information**:
- **Lead Name**: First and Last Name of the contact person
- **Company**: Organization they represent
- **Email**: Primary email address
- **Phone**: Primary phone number
- **Mobile**: Mobile/cell phone number

**Lead Source**: Where the lead came from
- Website
- Referral
- Trade Show
- Cold Call
- Partner
- Other

**Lead Status**: Current stage of the lead
- New
- Contacted
- Qualified
- Unqualified
- Lost

**Opportunity Potential**: Types of services the lead might need (Custom Fields)
- Remediation
- Mitigation
- Reconstruction
- Emergency
- Environmental

**Address Information**:
- Street
- City
- State
- Zip Code
- Country

**Additional Details**:
- Industry
- Number of Employees
- Annual Revenue
- Description/Notes

### Working with Leads

**Creating a New Lead**:

1. Click the "+" icon in the left navigation or click "Leads" module
2. Click "Create Lead" button
3. Fill in required fields (marked with red asterisk *)
4. Complete Opportunity Potential checkboxes based on conversation
5. Add any notes in the Description field
6. Click "Save"

**Viewing Leads**:

Navigate to the Leads module to see your lead list. The default view shows:
- Lead Name
- Company
- Email
- Phone Number
- Lead Source
- Lead Status

**Filtering Leads**:

Use the left sidebar filters to narrow your lead list:
- **System Defined Filters**: Pre-built filters like "Touched Records", "Untouched Records"
- **Custom Filters**: Create your own filters based on specific criteria

**Sorting Leads**:

Click any column header to sort leads by that field (ascending or descending).

**Editing a Lead**:

1. Click on the lead name to open the detail page
2. Click the "Edit" button
3. Update fields as needed
4. Click "Save"

**Converting a Lead**:

When a lead is qualified and ready to become a customer:

1. Open the lead record
2. Click "Convert" button
3. The system will create:
   - An Account (the company)
   - A Contact (the person)
   - Optionally, an Opportunity (if there's a potential deal)
4. Review the pre-filled information
5. Click "Convert"

**Note**: Once converted, the lead record is no longer accessible as a lead—it becomes an Account and Contact.

### Lead Best Practices

- **Log all interactions**: Use the "Log Activity" button to record every call, email, or meeting
- **Update Opportunity Potential**: Check all applicable service types to help with reporting
- **Keep status current**: Update Lead Status as you progress through qualification
- **Add detailed notes**: Use the Description field to capture important details about the lead's needs
- **Set follow-up tasks**: Create tasks to remind yourself to follow up

---

## RFPs

### What is an RFP?

RFP (Request for Proposal) is a custom module in Trace Restoration's CRM for tracking formal requests for proposals from potential clients. This module helps you manage the RFP process from receipt to submission.

### When to Create an RFP

- You receive a formal RFP document from a potential client
- A property manager requests a detailed proposal
- An insurance company asks for a bid on a restoration project
- Any formal request that requires a structured response

### RFP Fields & Information

**Basic Information**:
- **RFP Name/Title**: Descriptive name of the RFP
- **Related Account**: Link to the company requesting the RFP
- **Related Contact**: Link to the person who sent the RFP
- **Related Property**: Link to the property (if applicable)

**RFP Details**:
- **RFP Number**: Reference number (if provided by client)
- **Received Date**: When you received the RFP
- **Due Date**: Submission deadline
- **Status**: Current stage (Draft, In Progress, Submitted, Won, Lost)
- **Priority**: Urgency level (High, Medium, Low)

**Scope Information**:
- **Service Type**: Remediation, Mitigation, Reconstruction, etc.
- **Project Description**: Details about the work requested
- **Estimated Value**: Potential contract value

**Attachments**:
- Upload the RFP document
- Add supporting files
- Attach your proposal draft

### Working with RFPs

**Creating a New RFP**:

1. Navigate to RFPs module
2. Click "Create RFP"
3. Fill in RFP details
4. Link to related Account, Contact, and Property
5. Upload the RFP document
6. Set due date and priority
7. Click "Save"

**Tracking RFP Progress**:

1. Update Status field as you work through the RFP
2. Add notes about requirements and questions
3. Set tasks for team members who need to contribute
4. Upload draft proposals for review

**Submitting an RFP**:

1. Upload final proposal document
2. Update Status to "Submitted"
3. Log the submission activity (email or meeting)
4. Set follow-up task for checking in

**RFP Outcomes**:

- **Won**: Update Status to "Won" and create an Opportunity
- **Lost**: Update Status to "Lost" and note the reason
- **No Decision**: Follow up periodically

### RFP Best Practices

- **Set reminders**: Create tasks for key milestones (draft due, review meeting, submission)
- **Link all related records**: Connect RFP to Account, Contact, Property, and eventual Opportunity
- **Document everything**: Add notes about client requirements, questions asked, and decisions made
- **Track competitors**: Note other companies bidding if known
- **Follow up**: Set a task to check in 1-2 weeks after submission

---

## Accounts

### What is an Account?

An Account represents a company or organization that you do business with or are pursuing as a customer. Accounts are the central hub for all business relationships in the CRM.

### When to Create an Account

- When converting a qualified lead
- When you start working with a new property management company
- When an insurance company becomes a regular client
- When you establish a relationship with a commercial property owner

### Account Fields & Information

**Basic Information**:
- **Account Name**: Company or organization name
- **Account Number**: Internal reference number (auto-generated)
- **Phone**: Main company phone number
- **Website**: Company website URL
- **Fax**: Fax number (if applicable)

**Account Details**:
- **Account Type**: 
  - Property Management Company
  - Insurance Company
  - Commercial Property Owner
  - HOA (Homeowners Association)
  - Government Entity
  - Other

- **Industry**: Business sector
- **Annual Revenue**: Company size indicator
- **Number of Employees**: Company size indicator

**Address Information**:
- **Billing Address**: Where invoices are sent
- **Shipping Address**: Where services are delivered (if different)

**Relationship Information**:
- **Account Owner**: The BDM responsible for this account
- **Client Status**: Current relationship stage (Custom Field)
  - Prospect
  - Active Client
  - Inactive
  - Former Client

**Parent Account**: If this account is a subsidiary or branch of a larger organization

### Working with Accounts

**Creating a New Account**:

1. Navigate to Accounts module
2. Click "Create Account"
3. Enter Account Name (required)
4. Select Account Type
5. Fill in contact information
6. Add address details
7. Set Client Status
8. Click "Save"

**Viewing Account Details**:

The Account detail page shows:
- **Overview**: Key account information
- **Related Lists**: 
  - Contacts (people at this company)
  - Opportunities (deals in progress)
  - Properties (locations managed or owned)
  - Meetings (scheduled and past)
  - Calls (logged phone conversations)
  - Tasks (action items)
  - Notes (important information)
  - Attachments (contracts, documents)

**Adding Contacts to an Account**:

1. Open the Account record
2. Scroll to "Contacts" related list
3. Click "+" or "Add Contact"
4. Fill in contact information
5. Click "Save"

**Note**: Contacts are automatically linked to the Account

**Logging Activities**:

Use the "Log Activity" button to record:
- Phone calls made
- Emails sent
- In-person meetings
- Site visits

**Creating Opportunities**:

1. Open the Account record
2. Scroll to "Opportunities" related list
3. Click "+" or "Create Opportunity"
4. Fill in opportunity details
5. Opportunity is automatically linked to the Account

### Account Best Practices

- **Keep contact information current**: Update phone numbers, addresses, and websites regularly
- **Link all related records**: Ensure Contacts, Properties, and Opportunities are properly connected
- **Update Client Status**: Change status as relationships evolve (Prospect → Active Client)
- **Document key information**: Use Notes to record important details about the account's needs, preferences, and history
- **Set up regular touchpoints**: Create recurring tasks to check in with key accounts

---

## Account Contacts

### What is a Contact?

A Contact represents an individual person at an Account (company). Contacts are the people you communicate with day-to-day—property managers, insurance adjusters, facility managers, etc.

### When to Create a Contact

- When converting a lead
- When you meet a new person at an existing account
- When someone new joins a client company
- When you get a referral to a specific person

### Contact Fields & Information

**Basic Information**:
- **First Name**: Contact's first name (required)
- **Last Name**: Contact's last name (required)
- **Account Name**: Company they work for (required)
- **Title**: Job title (e.g., Property Manager, Facilities Director)
- **Department**: Which department they work in

**Contact Details**:
- **Email**: Primary email address
- **Phone**: Office phone number
- **Mobile**: Cell phone number
- **Assistant**: Name of their assistant (if applicable)
- **Assistant Phone**: Assistant's phone number

**Address Information**:
- **Mailing Street**
- **Mailing City**
- **Mailing State**
- **Mailing Zip**
- **Mailing Country**

**Other Information**:
- **Lead Source**: How you originally connected with this person
- **Contact Owner**: The BDM responsible for this relationship
- **Reports To**: Their manager (link to another Contact)
- **Description**: Notes about the contact

### Working with Contacts

**Creating a New Contact**:

1. Navigate to Account Contacts module
2. Click "Create Contact"
3. Enter First Name and Last Name (required)
4. Select or create the Account (required)
5. Add Title and Department
6. Fill in email and phone numbers
7. Click "Save"

**Viewing Contact Details**:

The Contact detail page shows:
- **Overview**: Key contact information
- **Related Lists**:
  - Opportunities (deals this person is involved in)
  - Meetings (scheduled and past meetings)
  - Calls (logged phone conversations)
  - Tasks (action items related to this person)
  - Notes
  - Attachments

**Linking Contacts to Opportunities**:

1. Open an Opportunity record
2. In the "Contact Name" field, select the primary contact
3. In the "Contact Roles" related list, add additional contacts involved in the deal

**Logging Communication**:

Use the "Log Activity" button to record:
- Phone calls
- Emails
- Text messages
- In-person conversations

**Scheduling Meetings**:

1. Open the Contact record
2. Click "Create Meeting"
3. The Contact is automatically added as a participant
4. Set date, time, and agenda
5. Click "Save"

### Contact Best Practices

- **Always link to an Account**: Every contact should be associated with a company
- **Keep multiple contact methods**: Add both office and mobile numbers when possible
- **Note preferences**: Use the Description field to record communication preferences (prefers email, best time to call, etc.)
- **Track relationships**: Use "Reports To" to map organizational structure
- **Log every interaction**: Record all calls, emails, and meetings for complete history
- **Update when people change roles**: If a contact moves to a new company, update their Account association

---

## Opportunities

### What is an Opportunity?

An Opportunity represents a specific sales deal or project that has a defined scope, timeline, and potential value. Opportunities track deals from initial proposal through closing.

### When to Create an Opportunity

- When converting a qualified lead with a specific project
- When an existing client requests a new project
- When an RFP is submitted and has a good chance of winning
- When a property needs restoration services

### Opportunity Fields & Information

**Basic Information**:
- **Opportunity Name**: Descriptive name (e.g., "Oceanview HOA - Water Damage Restoration")
- **Account Name**: Company the opportunity is with (required)
- **Amount**: Estimated or quoted project value
- **Closing Date**: Expected date to close the deal
- **Stage**: Current position in the sales pipeline

**Opportunity Details**:
- **Type**: 
  - New Business
  - Existing Business
  - Add-on Service

- **Lead Source**: How this opportunity originated
- **Probability**: Likelihood of closing (auto-calculated based on Stage)
- **Next Step**: What needs to happen next to move the deal forward

**Service Information** (Custom Fields):
- **Service Type**: Remediation, Mitigation, Reconstruction, Emergency, Environmental
- **Project Description**: Detailed scope of work
- **Property**: Link to the property where services will be performed

**Related Information**:
- **Contact Name**: Primary contact for this opportunity
- **Opportunity Owner**: BDM responsible for closing the deal
- **Campaign Source**: If the opportunity came from a marketing campaign

### Opportunity Stages

Opportunities move through these stages:

1. **Qualification** (10% probability)
   - Initial assessment
   - Determining if it's a good fit
   - Understanding client needs

2. **Needs Analysis** (20% probability)
   - Site visit completed
   - Scope defined
   - Requirements documented

3. **Proposal/Quote** (50% probability)
   - Proposal submitted
   - Pricing provided
   - Awaiting client decision

4. **Negotiation/Review** (75% probability)
   - Client reviewing proposal
   - Discussing terms
   - Addressing questions

5. **Closed Won** (100% probability)
   - Deal is closed
   - Contract signed
   - Project scheduled

6. **Closed Lost** (0% probability)
   - Did not win the business
   - Client chose competitor
   - Project cancelled

### Working with Opportunities

**Creating a New Opportunity**:

1. Navigate to Opportunities module
2. Click "Create Opportunity"
3. Enter Opportunity Name (required)
4. Select Account (required)
5. Enter Amount and Closing Date
6. Select Stage
7. Choose Service Type
8. Link to Property (if applicable)
9. Add Project Description
10. Click "Save"

**Moving Through Stages**:

1. Open the Opportunity record
2. Click "Edit"
3. Update Stage field to reflect current status
4. Update Next Step with what needs to happen
5. Adjust Closing Date if timeline changes
6. Click "Save"

**Adding Products/Services**:

1. Open the Opportunity record
2. Scroll to "Products" related list
3. Click "Add Product"
4. Select Service Products from inventory
5. Enter quantity and pricing
6. Click "Save"

**Tracking Activities**:

Log all activities related to the opportunity:
- Site visits
- Proposal presentations
- Follow-up calls
- Client meetings

**Closing an Opportunity**:

**If Won**:
1. Update Stage to "Closed Won"
2. Confirm final Amount
3. Set actual Closing Date
4. Add notes about the win
5. Create Tasks for project kickoff

**If Lost**:
1. Update Stage to "Closed Lost"
2. Add notes explaining why (price, timing, competitor, etc.)
3. Consider setting a follow-up task for future opportunities

### Opportunity Best Practices

- **Keep Amount updated**: Revise as scope changes
- **Update Closing Date realistically**: Don't let dates slip without updating
- **Move through stages promptly**: Update Stage as soon as status changes
- **Document Next Steps**: Always note what needs to happen to advance the deal
- **Link all related records**: Connect to Account, Contact, Property, and RFP
- **Log all activities**: Record every interaction related to the opportunity
- **Set reminders**: Create tasks for follow-ups and key milestones

---

## Properties

### What is a Property?

Properties is a custom module in Trace Restoration's CRM for tracking physical locations where services are provided. This could be apartment complexes, commercial buildings, HOA communities, or individual facilities.

### When to Create a Property

- When you start working with a new location
- When a property management company adds a new building to their portfolio
- When an account has multiple locations that need separate tracking
- When you need to track service history at a specific address

### Property Fields & Information

**Basic Information**:
- **Property Name**: Name of the property or building
- **Property Type**: 
  - Apartment Complex
  - Commercial Building
  - HOA Community
  - Industrial Facility
  - Government Building
  - Other

**Location Details**:
- **Street Address**
- **City**
- **State**
- **Zip Code**
- **Country**

**Property Details**:
- **Square Footage**: Size of the property
- **Number of Units**: For multi-unit properties
- **Year Built**: Construction year
- **Property Manager**: Link to Contact who manages the property

**Relationship Information**:
- **Account**: Company that owns or manages the property
- **Primary Contact**: Main point of contact for this location
- **Property Owner**: BDM responsible for this property

**Service Information**:
- **Service History**: Notes about past services provided
- **Recurring Services**: Any ongoing maintenance or monitoring
- **Special Requirements**: Access codes, special procedures, etc.

### Working with Properties

**Creating a New Property**:

1. Navigate to Properties module
2. Click "Create Property"
3. Enter Property Name (required)
4. Select Property Type
5. Fill in complete address
6. Link to Account (required)
7. Add Property Manager contact
8. Enter property details (square footage, units, etc.)
9. Click "Save"

**Linking Properties to Opportunities**:

1. When creating an Opportunity, use the Property field to link to the location
2. This allows you to track all opportunities and services at each property

**Viewing Property History**:

The Property detail page shows:
- **Related Opportunities**: All deals associated with this location
- **Related Meetings**: Site visits and meetings at this property
- **Related Calls**: Phone calls about this location
- **Notes**: Important information about the property
- **Attachments**: Photos, floor plans, access instructions

**Managing Multiple Properties**:

For accounts with many properties:
1. Create a Property record for each location
2. Link all to the same Account
3. Assign different contacts as Property Managers if applicable
4. Track opportunities separately for each property

### Property Best Practices

- **Complete address information**: Always fill in full address for accurate tracking
- **Link to Account**: Every property should be associated with an account
- **Add Property Manager**: Link to the contact who manages day-to-day operations
- **Document access information**: Use Notes to record gate codes, key locations, parking instructions
- **Upload photos**: Attach photos of the property for reference
- **Track service history**: Use Notes or Attachments to maintain a record of all services provided
- **Update contact information**: Keep Property Manager current when people change roles

---

## Forecasts

### What are Forecasts?

Forecasts help you predict future revenue based on your pipeline of opportunities. This module allows you to project sales and track progress toward goals.

### How Forecasts Work

Forecasts are automatically calculated based on:
- Open Opportunities in your pipeline
- Opportunity Amount × Probability (based on Stage)
- Closing Date of each opportunity

**Example**:
- Opportunity: $50,000
- Stage: Proposal/Quote (50% probability)
- Forecast Contribution: $25,000

### Forecast Categories

**Best Case**: Sum of all opportunities you're confident about (high probability stages)

**Committed**: Opportunities you're very confident will close (Negotiation/Review and beyond)

**Pipeline**: All open opportunities regardless of stage

**Closed**: Opportunities that have already closed (won or lost)

### Using Forecasts

**Viewing Your Forecast**:

1. Navigate to Forecasts module
2. Select time period (Month, Quarter, Year)
3. View forecast breakdown by category
4. See individual opportunities contributing to forecast

**Updating Forecasts**:

Forecasts update automatically when you:
- Create new opportunities
- Update opportunity amounts
- Move opportunities through stages
- Change closing dates
- Close opportunities (won or lost)

**Forecast Reports**:

Run reports to analyze:
- Forecast vs. Actual performance
- Trends over time
- Individual BDM performance
- Service type breakdown

### Forecast Best Practices

- **Keep opportunities updated**: Accurate forecasts depend on current opportunity data
- **Be realistic with amounts**: Don't inflate opportunity values
- **Update stages promptly**: Move opportunities through stages as they progress
- **Adjust closing dates**: Update dates when timelines change
- **Review regularly**: Check your forecast weekly to stay on track with goals
- **Focus on committed**: Prioritize opportunities in high-probability stages

---

## Campaigns

### What is a Campaign?

A Campaign represents a marketing initiative designed to generate leads and opportunities. Campaigns help you track which marketing efforts are producing results.

### Types of Campaigns

- **Email Campaigns**: Newsletter, promotional emails
- **Trade Shows**: Industry events and conferences
- **Webinars**: Online presentations and training
- **Direct Mail**: Physical mailings to prospects
- **Advertising**: Online ads, print ads, radio/TV
- **Referral Programs**: Partner and customer referrals
- **Networking Events**: Local business events

### Campaign Fields & Information

**Basic Information**:
- **Campaign Name**: Descriptive name of the campaign
- **Campaign Type**: Category (see types above)
- **Status**: 
  - Planning
  - Active
  - Inactive
  - Completed

**Campaign Details**:
- **Start Date**: When campaign begins
- **End Date**: When campaign ends
- **Expected Revenue**: Projected revenue from campaign
- **Budgeted Cost**: Amount allocated for campaign
- **Actual Cost**: Real cost incurred
- **Expected Response**: Anticipated number of responses
- **Num Sent**: Number of people reached

**Campaign Owner**: Person responsible for the campaign

### Working with Campaigns

**Viewing Campaigns**:

1. Navigate to Campaigns module
2. View list of all campaigns
3. Filter by Status or Type
4. Click campaign name to see details

**Linking Leads to Campaigns**:

When a lead comes from a campaign:
1. Open the Lead record
2. In the "Campaign Source" field, select the campaign
3. This tracks campaign effectiveness

**Tracking Campaign Performance**:

The Campaign detail page shows:
- **Related Leads**: All leads generated by this campaign
- **Related Opportunities**: Opportunities that originated from campaign leads
- **ROI Calculation**: Revenue generated vs. cost

**Campaign Reports**:

Run reports to analyze:
- Leads generated per campaign
- Conversion rate (leads to opportunities)
- Revenue per campaign
- Cost per lead
- ROI by campaign type

### Campaign Best Practices

- **Track lead source**: Always link leads to their originating campaign
- **Monitor costs**: Update Actual Cost as expenses occur
- **Measure results**: Review campaign performance regularly
- **Learn from data**: Identify which campaign types produce best results
- **Adjust strategy**: Invest more in high-performing campaign types

---

## Activities

Activities are actions you take to move deals forward and maintain relationships. The three main activity types are Tasks, Meetings, and Calls.

---

## Tasks

### What is a Task?

A Task is a to-do item or action that needs to be completed. Tasks help you stay organized and ensure nothing falls through the cracks.

### When to Create a Task

- Follow-up reminder after a meeting
- Action item from a call
- Deadline for submitting a proposal
- Reminder to check in with a client
- Any action that needs to be completed by a specific date

### Task Fields & Information

**Basic Information**:
- **Subject**: Brief description of the task (required)
- **Due Date**: When the task needs to be completed (required)
- **Status**: 
  - Not Started
  - In Progress
  - Completed
  - Waiting for Input
  - Deferred

**Task Details**:
- **Priority**: 
  - High
  - Normal
  - Low

- **Related To**: Link to Account, Opportunity, Property, etc.
- **Contact Name**: Person the task involves
- **Task Owner**: Person responsible for completing the task

**Additional Information**:
- **Description**: Detailed notes about what needs to be done
- **Reminder**: Set an alert before the due date
- **Repeat**: For recurring tasks

### Working with Tasks

**Creating a New Task**:

1. Click "+" icon in left navigation
2. Select "Task"
3. Enter Subject (required)
4. Set Due Date (required)
5. Select Priority
6. Link to related record (Account, Opportunity, etc.)
7. Add Description with details
8. Set Reminder if needed
9. Click "Save"

**Viewing Your Tasks**:

1. Navigate to Tasks module
2. Default view shows all open tasks
3. Sort by Due Date to see what's coming up
4. Filter by Priority to focus on urgent items

**Completing a Task**:

1. Open the Task record
2. Click "Edit"
3. Change Status to "Completed"
4. Add notes about outcome in Description
5. Click "Save"

**Setting Task Reminders**:

1. When creating or editing a task
2. Check "Set Reminder"
3. Choose how far in advance to be reminded
4. Select notification method (popup, email)

### Task Best Practices

- **Be specific in Subject**: "Follow up with John about proposal" is better than "Follow up"
- **Set realistic due dates**: Don't overload yourself
- **Use Priority wisely**: Not everything can be High priority
- **Link to related records**: Always connect tasks to relevant Accounts, Opportunities, etc.
- **Add detailed descriptions**: Include context so you remember why the task was created
- **Set reminders**: Use reminders for time-sensitive tasks
- **Complete promptly**: Mark tasks complete as soon as they're done
- **Review daily**: Check your task list every morning

---

## Meetings

### What is a Meeting?

A Meeting is a scheduled appointment with one or more people. Meetings can be in-person, virtual, or phone calls that are scheduled in advance.

### When to Create a Meeting

- Scheduling a site visit with a property manager
- Setting up a proposal presentation
- Planning a project kickoff meeting
- Arranging a follow-up discussion
- Any scheduled appointment with a specific time

### Meeting Fields & Information

**Basic Information**:
- **Title**: Meeting subject (required)
- **From**: Start date and time (required)
- **To**: End date and time (required)
- **Location**: Where the meeting will take place
- **Host**: Person hosting the meeting (usually you)

**Meeting Details**:
- **Related To**: Link to Account, Opportunity, Property, etc.
- **Contact Name**: Primary contact attending
- **Participants**: Other attendees (internal and external)

**Additional Information**:
- **Description**: Meeting agenda or notes
- **Reminder**: Alert before meeting starts

### Working with Meetings

**Creating a New Meeting**:

1. Click "+" icon in left navigation
2. Select "Meeting"
3. Enter Title (required)
4. Set From date/time (required)
5. Set To date/time (required)
6. Add Location (physical address or "Virtual")
7. Link to Related To (Account, Opportunity, etc.)
8. Add Contact Name
9. Add other Participants
10. Enter agenda in Description
11. Set Reminder
12. Click "Save"

**Viewing Your Meetings**:

1. Navigate to Meetings module
2. View list of upcoming and past meetings
3. Use Calendar view to see meetings on a calendar
4. Filter by date range

**Rescheduling a Meeting**:

1. Open the Meeting record
2. Click "Edit"
3. Update From and To times
4. Add note in Description about reschedule
5. Click "Save"

**After a Meeting**:

1. Open the Meeting record
2. Click "Edit"
3. Add meeting notes in Description
4. Update any related Opportunity stages if applicable
5. Create follow-up Tasks for action items
6. Click "Save"

### Meeting Best Practices

- **Set reminders**: Always set a reminder 15-30 minutes before
- **Add location details**: Include full address or video conference link
- **Link to related records**: Connect to Account, Opportunity, and Contact
- **Prepare agenda**: Use Description field to outline topics to discuss
- **Add all participants**: Include internal team members and external attendees
- **Take notes**: Update Description after meeting with key points and decisions
- **Create follow-up tasks**: Turn action items into Tasks immediately after meeting
- **Update opportunities**: If meeting advances a deal, update the Opportunity stage

---

## Calls

### What is a Call?

A Call is a logged phone conversation with a contact. Calls can be logged after they happen (most common) or scheduled in advance.

### When to Log a Call

- After every phone conversation with a lead, contact, or customer
- When you leave a voicemail
- When you receive an inbound call
- To maintain a complete communication history

### Call Fields & Information

**Basic Information**:
- **Subject**: Brief description of the call (required)
- **Call Type**: 
  - Outbound (you called them)
  - Inbound (they called you)
  - Missed (missed call)

- **Call Start Time**: When the call began (required)
- **Call Duration**: Length of call (minutes)

**Call Details**:
- **Related To**: Link to Account, Opportunity, Property, etc.
- **Contact Name**: Person you spoke with
- **Call Owner**: Person who made/received the call (usually you)

**Call Outcome**:
- **Call Purpose**: 
  - Prospecting
  - Follow-up
  - Proposal Discussion
  - Support
  - Other

- **Call Result**: 
  - Interested
  - Not Interested
  - No Answer
  - Left Voicemail
  - Busy
  - Wrong Number

**Additional Information**:
- **Description**: Notes about what was discussed
- **Voice Recording**: Upload call recording if available

### Working with Calls

**Logging a Call (After It Happens)**:

1. Click "Log Activity" button on any record OR
2. Click "+" icon and select "Call"
3. Enter Subject (required)
4. Select Call Type (Outbound/Inbound)
5. Set Call Start Time (required)
6. Enter Call Duration
7. Link to Related To (Account, Opportunity, etc.)
8. Select Contact Name
9. Choose Call Purpose and Call Result
10. Add detailed notes in Description
11. Click "Save"

**Quick Log from Record**:

1. Open an Account, Contact, or Opportunity record
2. Click "Log Activity" button
3. Select "Call"
4. Related To and Contact Name are pre-filled
5. Complete call details
6. Click "Save"

**Viewing Call History**:

1. Navigate to Calls module to see all calls
2. OR open any Account/Contact record and scroll to "Calls" related list
3. Filter by date range or Call Result

**Scheduling a Call**:

1. Create a Call record with future Call Start Time
2. Set a reminder
3. After the call happens, edit the record to add notes and outcome

### Call Best Practices

- **Log every call**: Even brief calls should be logged for complete history
- **Be detailed in Description**: Capture key points, questions asked, next steps
- **Link to related records**: Always connect calls to Account, Contact, and Opportunity
- **Note call result**: Select appropriate Call Result to track effectiveness
- **Create follow-up tasks**: If a follow-up is needed, create a Task immediately
- **Update opportunities**: If a call advances a deal, update the Opportunity
- **Track voicemails**: Log voicemails with Call Result "Left Voicemail" and create follow-up task
- **Review call history**: Before calling a contact, review past call notes

---


---

## Google Integration

## Overview

Zoho CRM seamlessly integrates with Google services to help you stay connected and productive. By syncing your Google Contacts, Calendar, and Gmail with Zoho CRM, you can maintain consistent information across platforms, reduce manual data entry, and ensure your team always has access to the most up-to-date customer information.

This guide walks you through setting up three essential Google integrations for your Trace Restoration CRM system. Each integration is designed to work independently, so you can choose which services to connect based on your workflow needs.

**What You Can Sync:**
- **Google Contacts** - Keep your CRM contacts in sync with Google Contacts for seamless access across devices
- **Google Calendar** - Sync meetings and events between Zoho CRM and Google Calendar
- **Gmail** - Add leads and contacts directly from Gmail using the Chrome Extension

**Benefits:**
- Eliminate duplicate data entry across platforms
- Access CRM information directly from your Gmail inbox
- Automatically sync meetings and appointments
- Work from your preferred Google tools while keeping CRM updated
- Maintain consistent contact information across your organization

---

## Google Contacts Sync


The Google Contacts synchronization feature allows you to keep contact information consistent between Zoho CRM and Google Contacts. You can configure automatic daily syncs with flexible options for one-way or two-way synchronization.

![Google Contacts Sync Interface](/encyclopedia/google_integration_screenshots/contacts_sync.webp)

### Getting Started

Before setting up contact sync, you should understand the three synchronization options available:

**Two-Way Sync** - Changes made in either Zoho CRM or Google Contacts are synchronized in both directions. This is ideal when your team uses both platforms regularly.

**One-Way: Zoho CRM to Google Contacts** - Updates flow only from CRM to Google. Use this when CRM is your primary source of truth and you want Google Contacts to mirror your CRM data.

**One-Way: Google Contacts to Zoho CRM** - Updates flow only from Google to CRM. Use this when you're primarily adding contacts through Google and want them automatically imported to CRM.

### Step-by-Step Setup Instructions

**Step 1: Navigate to Google Integration Settings**

1. Log in to your Zoho CRM account
2. Click the **Setup** icon (gear icon) in the top-right corner
3. In the left sidebar, go to **Marketplace** > **Google** > **Contacts**
4. You'll see the Contacts Synchronization page

![Zoho CRM Contacts Help Page](/encyclopedia/google_integration_screenshots/contacts_help.webp)

**Step 2: Authenticate Your Google Account**

1. If this is your first time setting up Google integration, click **Authenticate** or **Connect Google Account**
2. A new window will open asking you to sign in to your Google account
3. Select the Google account you want to sync with Zoho CRM
4. Review the permissions requested and click **Allow** to grant Zoho CRM access to your Google Contacts
5. You'll be redirected back to Zoho CRM

**Step 3: Configure Sync Settings**

1. **Choose Google Contact List** - Select which Google contact group you want to sync from the dropdown menu (typically "My Contacts" or "All Contacts")

2. **Choose Zoho CRM Contacts View** - Select which CRM contact view to sync. You can choose "All Contacts" or a specific filtered view

3. **Select Sync Option** - Choose one of the three sync options:
   - Two-Way Sync
   - One-Way: Zoho CRM Contacts to Google Contacts
   - One-Way: Google Contacts to Zoho CRM Contacts

![Contacts Sync Options](/encyclopedia/google_integration_screenshots/contacts_sync_options.png)

4. **Set Conflict Resolution** (for Two-Way Sync only) - If the same contact is modified in both systems, choose which one takes priority:
   - Zoho CRM contact will overwrite the Google contact
   - Google contact will overwrite the Zoho CRM contact

![Conflict Resolution Settings](/encyclopedia/google_integration_screenshots/contacts_conflict_resolution.png)

5. **Choose Synchronization Frequency** - Select how often the sync should run:
   - Daily (recommended for most users)
   - Weekly
   - Manual only

**Step 4: Map Fields**

Field mapping determines how information transfers between systems. Zoho CRM provides default field mappings, but you can customize them:

1. Review the default field mappings displayed on the screen
2. Common mappings include:
   - First Name ↔ First Name
   - Last Name ↔ Last Name
   - Email ↔ Email
   - Phone ↔ Phone
   - Company ↔ Company

3. Click **Map More Fields** to add additional custom field mappings if needed
4. Select the Zoho CRM field on the left and the corresponding Google Contact field on the right

**Step 5: Save and Activate**

1. Review all your settings carefully
2. Click **Save** to activate the synchronization
3. The first sync will begin automatically based on your frequency settings
4. You'll see a confirmation message with the sync status

### Understanding Sync Status

Once configured, the Contacts Synchronization page displays important information:

- **Sync Account** - The Google account currently connected
- **Module Name** - The CRM module being synced (Account Contacts)
- **Sync Options** - Your selected sync direction
- **Frequency** - How often syncs occur
- **Sync Status** - Active or Inactive
- **Last Sync** - Date and time of the most recent sync
- **Next Sync** - When the next automatic sync is scheduled

### Important Notes and Limitations

**Synchronization Limits:**
- **First Sync:** Maximum 25,000 contacts can be synchronized
- **Subsequent Syncs (Google to CRM):** Maximum 5,000 contacts per sync
- **Subsequent Syncs (CRM to Google):** Maximum 1,000 contacts per sync

**Duplicate Detection:**
- The system uses the **Email** field to identify duplicate contacts
- In Zoho CRM, the primary email field is checked
- In Google Contacts, the "Email (Work)" field is checked
- If the email field is empty, duplicate contacts may be created with each sync

**Best Practices:**
- Always ensure contacts have email addresses to prevent duplicates
- Start with a smaller contact list to test your sync settings
- Use filtered views in CRM to sync only specific contact groups
- Monitor the first few syncs to ensure field mappings are correct
- If you disable and re-enable sync, duplicate records may be created

**Sync Timing:**
- The synchronization process may take several minutes depending on the number of contacts
- Check the "Last Sync Time" on the Contacts Synchronization page to confirm completion
- Based on your role and access privileges, only contacts you have permission to view will be synchronized

### Managing Your Sync

**To Sync Another Module:**
If you want to sync additional contact modules or lists, click the **Sync Another Module** button and repeat the setup process.

**To Modify Sync Settings:**
1. Return to **Setup** > **Marketplace** > **Google** > **Contacts**
2. Update your settings as needed
3. Click **Save** to apply changes

**To Disable Sync:**
1. Go to **Setup** > **Marketplace** > **Google** > **Contacts**
2. Click the **Disable** button
3. Confirm that you want to stop synchronization
4. Note: Existing synced contacts will remain in both systems; only future syncs will stop

**To Revoke Google Authentication:**
If you need to disconnect your Google account entirely, visit [https://accounts.google.com/](https://accounts.google.com/) and remove Zoho CRM from your connected apps.

---

## Google Calendar Sync


Google Calendar synchronization keeps your CRM meetings and events in sync with your Google Calendar. You can view and manage all your appointments from either platform, and changes are automatically reflected in both locations.

![Google Calendar Sync Interface](/encyclopedia/google_integration_screenshots/calendar_sync.webp)

### Understanding Calendar Sync Options

**Two-Way Sync** - Events created or modified in either Zoho CRM Calendar or Google Calendar are synchronized bidirectionally. This is the most popular option for teams that use both calendars actively.

**One-Way: Zoho CRM Calendar to Google Calendar** - Events flow only from CRM to Google. Use this when CRM is where you schedule all business meetings and you want them to appear in Google Calendar for easy mobile access.

**One-Way: Google Calendar to Zoho CRM Calendar** - Events flow only from Google to CRM. Use this when you schedule meetings in Google Calendar and want them automatically logged in CRM.

**Unavailability Sync** - This optional feature blocks time in your Zoho CRM calendar based on meetings scheduled in selected Google calendars. This prevents scheduling conflicts by marking you as unavailable in CRM when you have personal or other commitments in Google Calendar.

### Step-by-Step Setup Instructions

**Step 1: Access Calendar Integration**

1. Log in to your Zoho CRM account
2. Click the **Setup** icon (gear icon) in the top-right corner
3. Navigate to **Marketplace** > **Google**
4. Click on the **Calendar** tab

![Zoho CRM Calendar Help Page](/encyclopedia/google_integration_screenshots/calendar_help.webp)

**Step 2: Authenticate Google Calendar**

1. Click **Authenticate Google Calendar** button

![Authenticate Google Calendar Button](/encyclopedia/google_integration_screenshots/calendar_auth_button.png)

2. A new browser tab will open with Google's sign-in page
3. Log into the Google account you want to sync
4. Review the permissions requested by Zoho CRM
5. Click **Allow** to grant necessary permissions
6. The tab will close and you'll return to Zoho CRM

**Step 3: Configure Calendar Sync**

A Calendar Sync Configuration popup will appear with the following options:

![Calendar Sync Configuration](/encyclopedia/google_integration_screenshots/calendar_sync_config.png)

1. **Select Sync Calendar** - Choose which Google calendar to sync from the dropdown list
   - Only calendars where you have Read and Write permissions will be listed
   - Typically you'll select your primary calendar

2. **Choose Sync Option** - Select your preferred sync direction:
   - Two-Way Sync (recommended for most users)
   - One-Way: Zoho CRM Calendar to Google Calendar
   - One-Way: Google Calendar to Zoho CRM Calendar

3. **Automatically Block Time (Optional)** - Toggle this option ON if you want to prevent scheduling conflicts
   - When enabled, you can select up to 5 Google calendars
   - Meetings in these selected calendars will mark you as unavailable in Zoho CRM
   - This is useful for blocking out personal appointments, vacation time, or meetings from other work calendars

4. **Select Calendars for Unavailability Sync** (if enabled above):
   - Use the multi-select dropdown to choose up to 5 calendars
   - Common choices include: Personal calendar, Family calendar, Other work calendars

**Step 4: Save Configuration**

1. Review all your settings
2. Click **Save** to activate calendar synchronization
3. The initial sync will begin immediately

### How Calendar Sync Works

**Field Mapping:**

When events sync between systems, the following fields are transferred:

| Zoho CRM Field | Google Calendar Field |
|----------------|----------------------|
| Subject | Title |
| Start date time / End date time | Start / End |
| Venue | Where |
| Description | Description |
| Add Invitees | Add guests |

**Sync Behavior:**

- **Events added in Zoho CRM** are synchronized to Google Calendar instantly
- **Events added in Google Calendar** are synchronized to Zoho CRM every few minutes
- Events from Google Calendar appear in the **All Events** list view in Zoho CRM
- Events with no title in Google Calendar will be added to CRM with the subject "**Not Provided**"

**Important Sync Limitations:**

⚠️ **Reminders Do NOT Sync** - You must set reminders separately in each platform. If you set a reminder in CRM, it will not appear in Google Calendar and vice versa.

⚠️ **Recurring Events NOT Supported** - Recurring or repeating events are not synchronized between systems. Each occurrence must be created as a separate event.

⚠️ **"Free" Events Not Synced** - Events marked as "Free" in Google Calendar are not synchronized to Zoho CRM. Only events marked as "Busy" or with other availability statuses are included.

### Understanding Sync Limits

**First Sync:**
- Maximum 5,000 calendar events are synchronized
- Only events from the past 3 months are included in the initial sync

**Subsequent Syncs:**
- Maximum 500 events are synchronized per sync
- Syncs occur automatically every few minutes for Google Calendar changes
- CRM changes sync instantly to Google Calendar

### Managing Calendar Sync

**Viewing Sync Status:**

On the Calendar Synchronization page, you'll see:
- **Google Account** - The connected Google account email
- **Calendar** - Which Google calendar is synced
- **Sync Options** - Your selected sync direction
- **Sync Status** - Active or Disabled

**Managing Unavailability Sync:**

The unavailability sync section shows:
- **Google Account** - The account being monitored
- **Sync Status** - Disabled or Active
- **Selected Calendars** - Which calendars are blocking time in CRM

**To Modify Settings:**
1. Go to **Setup** > **Marketplace** > **Google** > **Calendar**
2. Click the **Manage** button
3. Update your sync options or calendar selections
4. Click **Save**

**To Disable Calendar Sync:**
1. Navigate to **Setup** > **Marketplace** > **Google** > **Calendar**
2. Click the **Disable** button
3. Confirm you want to stop synchronization
4. Note: If you re-enable sync later, duplicate events may be created

**Important Note About Duplicates:**
If you delete the sync configuration and later re-enable it, duplicate events will be created in both systems. For two-way sync, duplicates appear in both Zoho CRM and Google Calendar.

**Unavailability Sync Behavior:**
- When unavailability sync is deactivated, all unavailable time slots previously synced to CRM are automatically deleted
- No duplicate records are created when you re-enable unavailability sync
- Deleting an unavailable slot in CRM does not affect the original event in Google Calendar

### Best Practices

- **Set reminders in your preferred platform** - Since reminders don't sync, choose where you want to receive notifications and set them there
- **Avoid recurring events** - Create individual events instead of recurring series for better sync reliability
- **Use unavailability sync wisely** - Select only the most important calendars to avoid over-blocking your CRM availability
- **Monitor the first few syncs** - Check that events are appearing correctly in both systems after initial setup
- **Mark events appropriately** - Remember that "Free" events won't sync, so mark business events as "Busy"

---

## Gmail Chrome Extension


The Zoho CRM for Gmail Chrome Extension brings CRM functionality directly into your Gmail inbox. You can add leads and contacts, view CRM records, log activities, and associate emails with CRM records—all without leaving Gmail.

![Chrome Extension Store Page](/encyclopedia/google_integration_screenshots/chrome_extension.webp)

### Extension Features

**Create Leads and Contacts**
- Add new leads or contacts directly from emails you receive
- Email information is automatically populated into CRM fields
- Save time by eliminating manual data entry

**View CRM Records**
- See complete CRM information for email senders
- Access contact details, account information, and interaction history
- View related opportunities and deals

**Associate Emails**
- Link emails to existing leads or contacts in CRM
- Build a complete communication history
- Multiple emails can be associated with a single record

**Update Information**
- Modify contact details directly from Gmail
- Update phone numbers, addresses, and other fields
- Changes sync immediately to CRM

**Log Activities**
- Add tasks, calls, and notes from Gmail
- Schedule follow-up activities
- Keep your CRM activity timeline current

### Installation Instructions

The extension can be installed individually by any user, or domain-wide by a Google Workspace administrator.

![Gmail Add-on Configuration Help](/encyclopedia/google_integration_screenshots/gmail_addon_help.webp)

**Individual Installation (Recommended for Most Users):**

**Step 1: Access Gmail Add-ons**
1. Open Gmail in your Chrome browser
2. Log in to your Gmail account
3. Look at the right sidebar of your Gmail interface
4. Click the **+ (plus icon)** or **Get Add-ons** button at the bottom of the right panel

**Step 2: Find Zoho CRM Extension**
1. The Google Workspace Marketplace will open
2. In the search box, type: **Zoho CRM for Gmail**
3. Press Enter to search

**Step 3: Install the Extension**
1. Click on **Zoho CRM for Gmail** from the search results
2. Click the **Install** button (or **Individual Install** if both options are shown)
3. Click **Continue** when prompted

**Step 4: Grant Permissions**
1. A consent screen will appear showing the permissions needed
2. Scroll down and review the terms and conditions
3. Check the box to accept the terms
4. Click **Allow** to grant permissions

**Step 5: Complete Installation**
1. You'll see an "Installation Success" message
2. Click **Done**
3. The Zoho CRM icon will now appear in your Gmail right sidebar
4. You may need to refresh your Gmail page to see the icon

**Domain Installation (For Google Workspace Administrators Only):**

If you're a Google Workspace administrator and want to install the extension for your entire organization:

1. Follow Steps 1-2 above
2. In Step 3, select **Domain Install** instead of Individual
3. Complete the permission and installation steps
4. The extension will be automatically available to all users in your domain

### Using the Extension

**First-Time Setup:**

1. Click the Zoho CRM icon in your Gmail right sidebar
2. If you're not logged into Zoho CRM, you'll be prompted to sign in
3. Enter your Zoho CRM credentials
4. Grant the necessary permissions
5. The extension is now ready to use

**Adding a Lead or Contact from an Email:**

1. Open an email in Gmail
2. Click the **Comments** icon at the top right corner of the email thread
3. Select the **Extensions** tab
4. Select the **Zoho CRM** app from the eWidgets list
5. Select the email address you want to add from the dropdown
6. Choose whether to add as a **Lead** or **Contact**:
   - **Lead** - For new prospects who haven't been qualified yet
   - **Contact** - For established customers or qualified contacts

7. The extension will auto-populate fields from the email:
   - Name (from email sender)
   - Email address
   - Company (if available in email signature)

8. Fill in the basic details and any additional required fields
9. Click **Save** to create the record in CRM
10. This email address will now be added as a lead or contact in Zoho CRM

![Add Contact or Lead from Email](/encyclopedia/google_integration_screenshots/chrome_ext_add_contact.jpg)

**Adding an Activity for a Contact or Lead:**

You can add tasks, or schedule meetings and calls from the Activities section.

1. Click the **Comments** icon at the top right corner of the email thread
2. Select the **Extensions** tab
3. Select the **Zoho CRM** app from the eWidgets list
4. Select the email address you want to add the activity for from the dropdown
5. Click on the **Activities** tab
6. Choose if you want to create a task or schedule a meeting or call
7. Fill in the details (title, description, due date, priority, etc.)
8. Click **Save**
9. Activity will now be added for this contact or lead in Zoho CRM

![Add Activity for Contact or Lead](/encyclopedia/google_integration_screenshots/chrome_ext_add_activity.jpg)

**Viewing Existing CRM Records:**

1. Open an email from someone already in your CRM
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app
4. The extension will automatically detect if the sender exists in CRM
5. You'll see their CRM record information displayed:
   - Contact/Lead details
   - Account information
   - Recent activities
   - Related opportunities

6. Click **View in CRM** to open the full record in a new tab

**Sending Email to a Contact or Lead:**

You can send your email templates saved in Zoho CRM to a contact or lead directly from Gmail.

1. Click the **Comments** icon at the top right corner of the email thread
2. Select the **Extensions** tab
3. Select the **Zoho CRM** app from the eWidgets list
4. Select the email address you want to send email to from the dropdown
5. Click **Send Email** and click **Select Template**
6. Choose from the templates listed in your Zoho CRM
7. Fill in the basic details (subject, additional content, attachments)
8. Click **Send**

![Send Email to Contact or Lead](/encyclopedia/google_integration_screenshots/chrome_ext_send_email.jpg)

**Associating Emails with CRM Records:**

1. Open the email you want to associate
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app
4. If the sender is in CRM, their record will be displayed
5. Click **Associate Email** or similar option
6. The email is now linked to that CRM record
7. View associated emails in the CRM record's Related List

**Important Notes:**
- An email can be associated with multiple leads or contacts
- Once associated, an email cannot be re-associated with a different contact
- Associated emails appear in the "Emails" related list in CRM

**Updating Contact Information:**

1. Open an email from a CRM contact
2. Click the **Comments** icon and select the **Extensions** tab
3. Select the **Zoho CRM** app to view their record
4. Click the **Edit** icon or button
5. Update any fields that need changes:
   - Phone numbers
   - Email addresses
   - Job titles
   - Addresses
   - Custom fields

6. Click **Save**
7. Changes are immediately reflected in Zoho CRM

**Extension Settings:**

Find the **settings** icon at the top right corner of the Zoho CRM eWidget. Here you can choose the organization for which you want to view Zoho CRM information. This is useful if you have access to multiple Zoho CRM organizations.

### Extension Compatibility

**Browser Support:**
- Google Chrome (recommended)
- Mozilla Firefox
- Safari
- Microsoft Edge (Chromium-based)

**Mobile Support:**
- The extension is compatible with the Gmail mobile app
- Features work on both iOS and Android devices
- Mobile interface is optimized for smaller screens

**Requirements:**
- Active Zoho CRM account
- Gmail or Google Workspace email account
- Chrome browser (for desktop installation)

### Managing the Extension

**To Access Extension Settings:**
1. Click the Zoho CRM icon in Gmail
2. Click the three-dot menu (More options)
3. Select **Settings** or **Preferences**
4. Adjust your preferences as needed

**To Uninstall (Individual):**
1. Click the Zoho CRM icon in Gmail
2. Click the three-dot menu icon
3. Select **Manage add-on**
4. In the Google Workspace Marketplace page, click **Uninstall**
5. Confirm the uninstallation

**To Uninstall (Domain):**
Only Google Workspace administrators can uninstall domain-wide installations:
1. Go to Google Workspace Admin Console
2. Navigate to Apps > Google Workspace Marketplace apps
3. Find Zoho CRM for Gmail
4. Click Uninstall

### Troubleshooting

**Extension Icon Not Appearing:**
- Refresh your Gmail page
- Clear browser cache and cookies
- Disable other extensions that might conflict
- Reinstall the extension

**Can't Log In to CRM:**
- Verify your Zoho CRM credentials
- Check if your organization uses single sign-on (SSO)
- Ensure you're logging into the correct CRM data center (US, EU, IN, AU, etc.)
- Contact your CRM administrator if you don't have login credentials

**Records Not Appearing:**
- Ensure you have permission to view the module in CRM
- Check your CRM role and profile permissions
- Verify the email address matches a record in CRM
- Try refreshing the extension

**Can't Create Leads/Contacts:**
- Verify you have Create permission for Leads/Contacts module
- Check that all required fields are filled
- Ensure the email address isn't already associated with another record
- Contact your CRM administrator about permissions

---

## Troubleshooting & Best Practices

### Common Issues and Solutions

**Sync Not Working:**
- **Check Authentication** - Ensure your Google account is still connected in Setup > Marketplace > Google
- **Verify Permissions** - Confirm you have the necessary CRM profile permissions for syncing
- **Review Sync Status** - Check if sync is Active or if there are error messages
- **Check Sync Limits** - Ensure you haven't exceeded the maximum number of records per sync
- **Re-authenticate** - Try disconnecting and reconnecting your Google account

**Duplicate Records:**
- **Use Email Addresses** - Always include email addresses in contacts to enable duplicate detection
- **Avoid Re-enabling Sync** - Don't disable and re-enable sync unless necessary, as this creates duplicates
- **Use Filtered Views** - Sync specific contact views rather than all contacts to maintain control
- **Clean Up First** - Remove duplicates from both systems before enabling sync

**Missing Events or Contacts:**
- **Check Sync Direction** - Verify you're using the correct one-way or two-way sync option
- **Review Field Mappings** - Ensure required fields are properly mapped
- **Verify Permissions** - Confirm you have access to view the records in both systems
- **Check Filters** - Make sure your CRM views and Google contact groups include the records
- **Wait for Sync** - Allow time for the sync to complete (check Last Sync Time)

**Calendar Conflicts:**
- **Enable Unavailability Sync** - Use this feature to prevent double-booking
- **Mark Events Correctly** - Remember "Free" events don't sync to CRM
- **Set Reminders Separately** - Reminders don't sync, so set them in your preferred platform
- **Avoid Recurring Events** - Create individual events instead of recurring series

### Best Practices for Google Integration

**Contact Sync Best Practices:**

1. **Start Small** - Begin by syncing a filtered view with a smaller number of contacts to test your setup
2. **Clean Your Data First** - Remove duplicate contacts from both systems before enabling sync
3. **Use Email Addresses** - Ensure all contacts have email addresses for proper duplicate detection
4. **Choose the Right Sync Direction** - Consider your workflow:
   - Two-way if both teams use both platforms equally
   - One-way from CRM if CRM is your source of truth
   - One-way to CRM if you're consolidating Google contacts into CRM
5. **Monitor Initial Syncs** - Check the first few syncs carefully to ensure field mappings are correct
6. **Document Your Setup** - Keep notes on which views are synced and which conflict resolution you chose

**Calendar Sync Best Practices:**

1. **Use Two-Way Sync** - This is most flexible for teams that work across platforms
2. **Enable Unavailability Sync** - Prevent scheduling conflicts by syncing your personal calendar
3. **Set Reminders in One Place** - Choose either CRM or Google Calendar for all reminders
4. **Avoid Recurring Events** - Create individual events for better sync reliability
5. **Mark Business Events as Busy** - Don't use "Free" status for events you want to sync
6. **Include Event Details** - Add venue, description, and invitees for complete information transfer
7. **Sync Your Primary Calendar** - Choose the calendar you use most frequently

**Gmail Extension Best Practices:**

1. **Add Contacts Immediately** - When you receive an email from a new prospect, add them to CRM right away
2. **Associate Important Emails** - Link key emails to CRM records to build complete communication history
3. **Update Information as You Go** - When you notice outdated contact info, update it directly from Gmail
4. **Log Follow-up Activities** - Create tasks and schedule calls while the email is fresh
5. **Use Consistent Data** - Follow your team's conventions for lead sources, contact types, etc.
6. **Check Before Creating** - Verify the contact doesn't already exist before adding a new record

**Security Best Practices:**

1. **Review Permissions Regularly** - Periodically check which Google accounts are connected to CRM
2. **Use Strong Passwords** - Ensure both your Google and Zoho CRM accounts have strong, unique passwords
3. **Enable Two-Factor Authentication** - Add an extra layer of security to both accounts
4. **Limit Domain Installs** - Only administrators should install extensions domain-wide
5. **Revoke Unused Connections** - If you stop using an integration, revoke the authentication
6. **Monitor Sync Activity** - Regularly check sync logs for any unusual activity

**Team Coordination:**

1. **Establish Sync Policies** - Decide as a team which sync options to use and document them
2. **Train All Users** - Ensure everyone understands how syncing works and what to expect
3. **Designate an Administrator** - Have one person responsible for managing Google integrations
4. **Communicate Changes** - Notify the team before changing sync settings
5. **Create Guidelines** - Document when to use leads vs. contacts, how to handle duplicates, etc.

### When to Use Each Sync Option

**Use Two-Way Sync When:**
- Your team actively uses both platforms
- You want maximum flexibility
- Different team members prefer different tools
- You need changes to flow in both directions

**Use One-Way Sync (CRM to Google) When:**
- CRM is your primary database
- You want Google Contacts to mirror CRM
- You're concerned about data quality and want CRM as the source of truth
- You have users with View-only permissions who should see but not modify contacts

**Use One-Way Sync (Google to CRM) When:**
- You're migrating from Google Contacts to CRM
- Your team primarily adds contacts through Google
- You want to consolidate multiple Google contact lists into CRM
- You're using Google as a collection point for new leads

**Use Manual Sync Only When:**
- You want complete control over when syncs occur
- You're testing sync settings
- You have a small number of contacts and prefer to sync on-demand
- You're concerned about sync limits and want to manage timing carefully

### Getting Help

If you encounter issues that you can't resolve:

1. **Check Zoho CRM Help Documentation** - Visit [https://help.zoho.com/portal/en/kb/crm](https://help.zoho.com/portal/en/kb/crm)
2. **Contact Your CRM Administrator** - They may need to adjust permissions or settings
3. **Use the 24/7 CRM Support** - Click the "Get Support" link in the navigation menu
4. **Review Sync Logs** - Check for error messages in the sync status pages
5. **Test with a Small Dataset** - Try syncing a single contact or event to isolate the issue

---

## Quick Reference

### Google Contacts Sync
- **Setup Path:** Setup > Marketplace > Google > Contacts
- **Direct Link:** [https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-contacts-crm-integration](https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-contacts-crm-integration)
- **Sync Frequency:** Daily, Weekly, or Manual
- **First Sync Limit:** 25,000 contacts
- **Ongoing Sync Limit:** 5,000 (Google to CRM) or 1,000 (CRM to Google)
- **Duplicate Detection:** Based on Email field
- **Key Feature:** Field mapping customization

### Google Calendar Sync
- **Setup Path:** Setup > Marketplace > Google > Calendar
- **Direct Link:** [https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-calendar-crm-integration](https://help.zoho.com/portal/en/kb/crm/integrations/google/google-account/articles/google-calendar-crm-integration)
- **Sync Frequency:** Automatic (every few minutes from Google, instant from CRM)
- **First Sync Limit:** 5,000 events (past 3 months)
- **Ongoing Sync Limit:** 500 events
- **Important:** Reminders don't sync, recurring events not supported
- **Key Feature:** Unavailability sync (up to 5 calendars)

### Gmail Chrome Extension
- **Installation:** Gmail > Get Add-ons > Search "Zoho CRM for Gmail"
- **Direct Link:** [https://chromewebstore.google.com/detail/zoho-crm-for-gmail/ojhlgnehlajjgpneocngnphjellkjgch?hl=en](https://chromewebstore.google.com/detail/zoho-crm-for-gmail/ojhlgnehlajjgpneocngnphjellkjgch?hl=en)
- **Compatibility:** Chrome, Firefox, Safari, Edge, Gmail mobile app
- **Key Features:** Add leads/contacts, view records, associate emails, update info
- **Uninstall:** Click extension icon > More > Manage add-on > Uninstall

### Support Resources
- **Zoho CRM Help:** [https://help.zoho.com/portal/en/kb/crm](https://help.zoho.com/portal/en/kb/crm)
- **24/7 CRM Support:** Click "Get Support" in navigation menu
- **Google Workspace Marketplace:** [https://workspace.google.com/marketplace](https://workspace.google.com/marketplace)
- **Chrome Web Store:** [https://chromewebstore.google.com](https://chromewebstore.google.com)

### Zoho RouteIQ

### Map Visualization

RouteIQ allows you to see your CRM data on a map, making it easier to plan your territory and identify opportunities.

**Key Capabilities**:
- **Filter by Criteria**: Show only leads with high deal value or specific status.
- **Color Coding**: Differentiate prospects based on lead source or priority.
- **Heat Maps**: Identify areas with high concentrations of potential clients.

![Map Visualization](/routeiq/images/routeiq/web/map-reports_0.png)

### Route Planning

The Route Planning feature helps you organize customer visits efficiently. You can plan routes in advance or modify them on the go.

**Creating a New Route**:
1. Go to the **RouteIQ** tab in Zoho CRM.
2. Select the **Routes** module from the dropdown.
3. Click the **Create New Route** icon.
4. Set **Route Name** and **Start Time**.
5. Choose **Route Type**:
   - **Scheduled Timing**: For fixed meeting times.
   - **Flexible Timing**: For general visits (optimized for distance).

![Create New Route](/routeiq/images/routeiq/web/creating-routes_1.png)

**Adding Stops**:
1. Click **Add Stops** in the route wizard.
2. Select the module (Leads, Contacts, Accounts).
3. Search for and select records.
4. Click **Add** and then **Create**.

### Mobile App

The RouteIQ mobile app is essential for field work. It syncs with your CRM and provides turn-by-turn navigation.

**Key Mobile Features**:
- **Navigation**: One-click integration with Google Maps or Waze.
- **Check-in/Check-out**: Log your arrival and departure times automatically.
- **Near Me**: Find other prospects nearby if a meeting ends early.
- **Meeting Notes**: Add notes immediately after a visit.

---

## Inventory

### Service Products

### What are Service Products?

Service Products represent the restoration services that Trace Restoration offers. This module contains a catalog of your service offerings with descriptions.

### Available Service Products

The Service Products module contains Trace Restoration's complete service catalog, including:

**Remediation Services**:
- Mold Remediation
- Asbestos Abatement
- Lead Paint Removal
- Biohazard Cleanup
- Other environmental remediation services

**Mitigation Services**:
- Water Extraction
- Structural Drying
- Dehumidification
- Emergency Board-Up
- Temporary Repairs

**Reconstruction Services**:
- Full Restoration
- Structural Repairs
- Finish Work
- Remodeling
- Build-Back Services

**Emergency Services**:
- 24/7 Emergency Response
- Rapid Deployment
- Disaster Response
- Emergency Stabilization

**Environmental Services**:
- Air Quality Testing
- Environmental Assessments
- Clearance Testing
- Indoor Air Quality Services

### Using Service Products

**Viewing Service Products**:

1. Navigate to Service Products module
2. Browse the complete catalog
3. Click on any product to see full description

**Adding Products to Opportunities**:

1. Open an Opportunity record
2. Scroll to "Products" related list
3. Click "Add Product"
4. Search for and select Service Products
5. Enter quantity (if applicable)
6. Pricing is typically custom-quoted
7. Click "Save"

**Note for BDMs**: You will primarily **view and select** Service Products when creating opportunities. You will not typically create or edit Service Products—that is handled by management.

### Service Products Best Practices

- **Select accurate services**: Choose Service Products that match the project scope
- **Add multiple products**: Include all applicable services for comprehensive proposals
- **Reference in proposals**: Use Service Product descriptions when writing proposals
- **Update opportunities**: Ensure Opportunity Service Type matches selected products

---

## Vendors/Subs

### What are Vendors/Subs?

Vendors/Subs (Vendors and Subcontractors) represents companies that Trace Restoration works with to deliver services. This includes subcontractors, suppliers, and service providers.

### Types of Vendors

- **Subcontractors**: Companies that perform work on projects
- **Suppliers**: Companies that provide materials and equipment
- **Service Providers**: Companies that provide specialized services (testing, inspections, etc.)

### Vendor Fields & Information

**Basic Information**:
- **Vendor Name**: Company name
- **Vendor Type**: Subcontractor, Supplier, Service Provider
- **Phone**: Main contact number
- **Email**: Primary email address
- **Website**: Company website

**Vendor Details**:
- **Services Provided**: What they specialize in
- **Certifications**: Relevant licenses and certifications
- **Insurance Information**: Coverage details
- **Payment Terms**: Standard payment arrangements

**Contact Information**:
- **Primary Contact**: Main person at vendor company
- **Billing Contact**: Person who handles invoices
- **Address**: Physical location

### Using Vendors/Subs

**Viewing Vendors**:

1. Navigate to Vendors/Subs module
2. Browse list of approved vendors
3. Click vendor name to see full details

**Finding a Vendor**:

1. Use search box to find vendors by name
2. Filter by Vendor Type
3. Filter by Services Provided

**Note for BDMs**: You will primarily **view and reference** Vendors/Subs when planning projects. You will not typically create or edit Vendor records—that is handled by operations and management.

### Vendors/Subs Best Practices

- **Know your vendors**: Familiarize yourself with approved subcontractors and their specialties
- **Reference in proposals**: Mention vendor certifications and qualifications when relevant
- **Verify availability**: Check with operations before committing vendor resources in proposals

---

## Common Tasks & Workflows

### Complete Sales Cycle Workflow

**Step 1: Lead Generation**
1. Receive inquiry (website, referral, networking)
2. Create Lead record
3. Log initial contact (Call or Meeting)
4. Qualify the lead

**Step 2: Lead Qualification**
1. Assess Opportunity Potential (service types needed)
2. Determine decision-making authority
3. Understand timeline and budget
4. Update Lead Status to "Qualified" or "Unqualified"

**Step 3: Lead Conversion**
1. Click "Convert" on Lead record
2. System creates Account and Contact
3. Create Opportunity if project is identified
4. Link Property if applicable

**Step 4: Opportunity Management**
1. Schedule site visit (create Meeting)
2. Conduct needs analysis
3. Update Opportunity Stage to "Needs Analysis"
4. Create RFP record if formal proposal requested

**Step 5: Proposal Development**
1. Add Service Products to Opportunity
2. Develop pricing and scope
3. Submit proposal
4. Update Opportunity Stage to "Proposal/Quote"
5. Log submission (Call or Meeting)

**Step 6: Follow-Up**
1. Create follow-up Task
2. Check in with client (log Call)
3. Address questions and concerns
4. Update Opportunity Stage to "Negotiation/Review"

**Step 7: Closing**
1. Receive decision
2. Update Opportunity Stage to "Closed Won" or "Closed Lost"
3. If Won: Create project kickoff tasks
4. If Lost: Document reason and set future follow-up

**Step 8: Ongoing Relationship**
1. Log all project-related activities
2. Schedule regular check-ins (recurring Tasks)
3. Identify additional opportunities
4. Request referrals

### Daily BDM Workflow

**Morning Routine**:
1. Review Today's Tasks
2. Check Today's Meetings and Calls
3. Review Opportunities closing this week
4. Check for new Leads

**Throughout the Day**:
1. Log all Calls immediately after they happen
2. Update Meeting records with notes after appointments
3. Create follow-up Tasks as needed
4. Update Opportunity Stages as deals progress

**End of Day**:
1. Complete any remaining Tasks
2. Plan tomorrow's activities
3. Update any Opportunity amounts or closing dates
4. Review weekly forecast

### Weekly BDM Workflow

**Monday**:
1. Review week's Meetings and Calls
2. Check Opportunities closing this week
3. Set weekly goals
4. Plan prospecting activities

**Mid-Week**:
1. Follow up on outstanding proposals
2. Update Opportunity Stages
3. Log all activities
4. Create next week's appointments

**Friday**:
1. Review week's accomplishments
2. Update Forecast
3. Complete weekly activity report
4. Plan next week's priorities

---

## Tips & Best Practices

### Data Entry Best Practices

**Be Consistent**:
- Use standard formats for phone numbers: (555) 555-5555
- Use standard state abbreviations: CA, TX, NY
- Use title case for names: John Smith, not JOHN SMITH

**Be Complete**:
- Fill in all available fields
- Don't leave required fields blank
- Add notes and descriptions for context

**Be Accurate**:
- Double-check email addresses
- Verify phone numbers
- Confirm addresses

**Be Timely**:
- Log activities immediately after they happen
- Update records as soon as information changes
- Don't wait until end of day to enter data

### Activity Logging Best Practices

**Log Everything**:
- Every phone call
- Every email
- Every meeting
- Every site visit

**Be Detailed**:
- Capture key points discussed
- Note client concerns and questions
- Record next steps and commitments

**Link Activities**:
- Always link to Account, Contact, and Opportunity
- This creates complete history

**Create Follow-Ups**:
- Turn action items into Tasks immediately
- Set realistic due dates
- Add reminders

### Opportunity Management Best Practices

**Keep Current**:
- Update stages as soon as they change
- Adjust amounts when scope changes
- Revise closing dates when timelines shift

**Be Realistic**:
- Don't inflate opportunity values
- Set achievable closing dates
- Move to "Closed Lost" when appropriate

**Document Everything**:
- Add notes about client requirements
- Record competitor information
- Note reasons for wins and losses

**Stay Organized**:
- Use consistent naming conventions
- Link all related records
- Keep Next Steps updated

### Relationship Management Best Practices

**Regular Touchpoints**:
- Set recurring tasks to check in with key accounts
- Don't only contact clients when you need something
- Share relevant industry information

**Personalize Interactions**:
- Reference past conversations
- Remember personal details
- Acknowledge milestones (anniversaries, promotions)

**Be Responsive**:
- Return calls within 24 hours
- Respond to emails promptly
- Follow through on commitments

**Add Value**:
- Share industry insights
- Provide helpful resources
- Make introductions to beneficial contacts

### CRM Hygiene Best Practices

**Regular Cleanup**:
- Review and update old records
- Merge duplicate records
- Archive inactive accounts

**Data Quality**:
- Verify contact information periodically
- Update job titles when people change roles
- Remove bounced email addresses

**Organization**:
- Use consistent naming conventions
- Maintain proper record relationships
- Keep notes organized and current

### Mobile CRM Usage

**Zoho CRM Mobile App**:
- Download the Zoho CRM app for iOS or Android
- Log activities on the go
- Check upcoming meetings and tasks
- Update opportunity stages from the field
- Access account and contact information anywhere

**Mobile Best Practices**:
- Log calls immediately after they happen
- Add meeting notes right after appointments
- Create follow-up tasks while details are fresh
- Check your task list throughout the day

---

## Keyboard Shortcuts

**Navigation**:
- `Ctrl + Space`: Open Smart Chat
- `G` then `H`: Go to Home
- `G` then `L`: Go to Leads
- `G` then `A`: Go to Accounts
- `G` then `C`: Go to Contacts
- `G` then `O`: Go to Opportunities

**Actions**:
- `N`: Create new record in current module
- `E`: Edit current record
- `S`: Save current record
- `/`: Focus search box

---

## Getting Help

**In-App Help**:
- Click the "?" icon in the bottom right corner
- Access help articles and videos
- Submit support requests

**Smart Chat**:
- Press `Ctrl + Space` to open Smart Chat
- Ask questions about how to do something
- Get quick answers without leaving the CRM

**Training Resources**:
- Refer to this encyclopedia
- Review the BDM User Guide website
- Ask your manager or CRM administrator

**Support Contacts**:
- CRM Administrator: [Contact Info]
- Sales Manager: [Contact Info]
- IT Support: [Contact Info]

---

## Glossary

**Account**: A company or organization you do business with

**Activities**: Actions taken (Calls, Meetings, Tasks)

**Campaign**: A marketing initiative to generate leads

**Contact**: An individual person at an account

**Conversion**: Process of turning a Lead into an Account, Contact, and Opportunity

**CRM**: Customer Relationship Management system

**Field**: Individual piece of information in a record (Name, Email, Phone, etc.)

**Forecast**: Predicted future revenue based on pipeline

**Lead**: A potential customer who hasn't been qualified yet

**Module**: Category of records (Leads, Accounts, Opportunities, etc.)

**Opportunity**: A specific sales deal or project with defined value

**Pipeline**: Collection of open opportunities in various stages

**Property**: A physical location where services are provided

**Record**: Individual entry in the CRM (a lead, an account, an opportunity, etc.)

**Related List**: Section showing connected records (Contacts related to an Account)

**RFP**: Request for Proposal

**Stage**: Current position of an opportunity in the sales process

**Task**: A to-do item or action that needs to be completed

---

## Conclusion

This encyclopedia serves as your comprehensive reference for using Zoho CRM as a Business Development Manager at Trace Restoration. Bookmark this resource and refer to it whenever you have questions about CRM functionality, workflows, or best practices.

Remember: The CRM is only as valuable as the data you put into it. Consistent, accurate, and timely data entry ensures that you have the information you need to close deals, maintain relationships, and achieve your sales goals.

**Key Takeaways**:
1. Log every interaction (calls, meetings, emails)
2. Keep records current and accurate
3. Link all related records together
4. Update opportunity stages promptly
5. Create follow-up tasks for everything
6. Review your pipeline weekly
7. Use the CRM every day

For questions, suggestions, or additional training needs, contact your CRM Administrator or Sales Manager.

---

*Last Updated: December 2025*
*Version: 1.0*
