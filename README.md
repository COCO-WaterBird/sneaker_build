# Sneaker Builder

Submitted by: Zhang Ke

About this web app: A React + Express + PostgreSQL app that lets users customize a sneaker by choosing colors, materials, sole type, and add-ons, then saves the custom item to the database.

Time spent: 8 hours

## Required Features

- [x] The web app uses React to display data from the API.
- [x] The web app is connected to a PostgreSQL database, with an appropriately structured `custom_items` table.
  - Render dashboard screenshot and psql table view are included in the assets below.
- [x] Users can view multiple features of the `CustomItem` they can customize (shoe type, upper color, material, sole type, add-on).
- [x] Each customizable feature has multiple options to choose from.
- [x] On selecting each option, the displayed visual icon for the `CustomItem` updates to match the option the user chose.
- [x] The price of the `CustomItem` changes dynamically as different options are selected.
- [x] The visual interface changes in response to at least one customizable feature.
- [x] The user can submit their choices to save the item to the list of created `CustomItem`s.
- [x] If a user submits a feature combo that is impossible, they receive an appropriate error message and the item is not saved.
- [x] Users can view a list of all submitted `CustomItem`s.
- [x] Users can edit a submitted `CustomItem` from the list view of submitted `CustomItem`s.
- [x] Users can delete a submitted `CustomItem` from the list view of submitted `CustomItem`s.
- [x] Users can update or delete `CustomItem`s from the detail page.

## Optional Features

- [x] Selecting particular options prevents incompatible options from being selected even before form submission.

## Assets

<table>
  <tr>
    <td>
      <img src="assets/render-dashboard.png" alt="Render dashboard" />
      <br />
      Render dashboard showing the Postgres database is available.
    </td>
    <td>
      <img src="assets/psql-table.png" alt="psql custom_items table" />
      <br />
      psql output: SELECT * FROM custom_items;
    </td>
  </tr>
</table>

## Notes

- No authentication is implemented; this is a classroom project focused on React state, API integration, and PostgreSQL.
- Incompatible combos such as Slip-On + Custom Laces are blocked both in the UI and on the backend.

## License

Copyright 2026 Zhang Ke

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
