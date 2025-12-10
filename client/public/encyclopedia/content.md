# Trace Restoration BDM CRM Encyclopedia
## Comprehensive Guide to Zoho CRM for Business Development Managers

---

## Table of Contents

1. [Introduction & CRM Fundamentals](#introduction)
2. [Home Dashboard](#home)
3. [Sales Modules](#sales)
   - [Leads](#leads)
   - [RFPs](#rfps)
   - [Accounts](#accounts)
   - [Account Contacts](#contacts)
   - [Opportunities](#opportunities)
   - [Properties](#properties)
   - [Forecasts](#forecasts)
   - [Campaigns](#campaigns)
4. [Activities](#activities)
   - [Tasks](#tasks)
   - [Meetings](#meetings)
   - [Calls](#calls)
5. [Inventory](#inventory)
   - [Service Products](#service-products)
   - [Vendors/Subs](#vendors)
6. [Common Tasks & Workflows](#workflows)
7. [Tips & Best Practices](#tips)

---

## Introduction & CRM Fundamentals {#introduction}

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

## Home Dashboard {#home}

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

## Sales Modules {#sales}

---

## Leads {#leads}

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

## RFPs {#rfps}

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

## Accounts {#accounts}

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

## Account Contacts {#contacts}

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

## Opportunities {#opportunities}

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

## Properties {#properties}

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

## Forecasts {#forecasts}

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

## Campaigns {#campaigns}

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

## Activities {#activities}

Activities are actions you take to move deals forward and maintain relationships. The three main activity types are Tasks, Meetings, and Calls.

---

## Tasks {#tasks}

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

## Meetings {#meetings}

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

## Calls {#calls}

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

## Inventory {#inventory}

---

## Service Products {#service-products}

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

## Vendors/Subs {#vendors}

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

## Common Tasks & Workflows {#workflows}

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

## Tips & Best Practices {#tips}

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
