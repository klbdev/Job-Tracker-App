# Epics
| ID | Epic Name | Goal |
| ---- | ------- | ---- |
| **E1** | Enhanced Job Card | Include location, include date applied, Include a way to add multiple URLs. |

# Product Backlog Items
| ID | User Story | Acceptance Criteria | Priority | Points | Status |
| -- | ---------- | ------------------- | -------- | ------ | ------ |
| **US-1.1** | As a User, I want to add the location of a job posting in the Job Card so that I can factor commute when making a decision. | - Optional field for adding location. <br> - Successful view of specified location in Dashboard. | High | 2 | Completed |
| **US-1.2** | As a User, I want to add the date in which I applied for the job posting in the Job Card so I know how many days have passed since I applied. | - Mandatory field for adding date applied. <br> - Successful view of date applied in Dashboard. | High | 2 | Completed |
| **US-1.3** | As a User, I want to add zero or more links (URLs) and name them respectively in the Job Card so that I can reference important links conveniently. | - Optional field for adding links. <br> - Successful view of link(s) in Dashboard. | High | 3 | Completed |
| **US-1.4** | As a User, I want to sort my applications by date applied so I can view the most recent or oldest applications first. | - Job Cards sorted in chronological order when oldest to newest is selected. <br> - Job Cards sorted in reverse chronological order when newest to oldest is selected. | High | 3 | Completed |
| **US-1.5** | As a user, I want to filter my date of application by timeframes so that I can track weekly / monthly momentum and follow up on stale applications. | - 4 working, mutually exclusive radio buttons for **All Time**, **Last 7 Days**, **Last 30 Days**, and **Follow Up (14+ days)**, defaulting to **All Time**. <br> - For **Follow Up (14+ days)**, all Job Cards needs to have current status of `Applied`. | High | 3 | Completed |