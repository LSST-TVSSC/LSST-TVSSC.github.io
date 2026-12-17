/*
	Shared site menus: edit them here once and every page picks up the change.

	- topbar: the links across the top of every page
	- side:   the slide-out menu behind the ☰ button

	assets/js/main.js loads this file and puts the menus into each page's
	<div id="nav"> and <div id="sidemenu">. They are kept in a .js file (not .html)
	so they also work when a page is opened straight from disk (file:///...),
	where browsers refuse to fetch .html files.

	Write links relative to the site root (e.g. "members.html"). Pages in a
	sub-folder set data-base="../" on <body>, and their links are adjusted automatically.

	Caching: browsers re-check this file at least once an hour, so menu edits need
	nothing else. If you change assets/js/main.js itself, bump the ?v= number on its
	<script src="assets/js/main.js?v=..."> tag in every page so visitors get the new copy.
*/
window.TVS_MENUS = {

	topbar: `
<ul>
	<li><a href="index.html#top"><i class="fas fa-home"></i> Intro</a></li>
	<li><a href="members.html"><i class="fas fa-user"></i> Members and Roles</a></li>
	<li><a href="subgroups.html"><i class="fas fa-th"></i> Subgroups</a></li>
	<li><a href="taskForces.html"><i class="fas fa-th"></i> Task Forces</a></li>
	<li><a href="documents.html"><i class="fas fa-folder-open"></i> Documents</a></li>
	<li><a href="https://docs.google.com/forms/d/e/1FAIpQLSdvgh1kTW7poThS7XLTdLBGG0IcePruN82gLc0usuKoNNw8Aw/viewform" target="_blank"><i class="fas fa-edit"></i> Become a Member</a></li>
	<li><a href="index.html#contact"><i class="fas fa-envelope"></i> Contact Us</a></li>
	<li><a href="events.html"><i class="fas fa-calendar-alt"></i> Events</a></li>
	<li><a href="meeting_notes.html"><i class="fas fa-sticky-note"></i> Meeting Notes</a></li>
</ul>`,

	side: `
<ul>
	<li><a href="index.html#top"><i class="fas fa-home" aria-hidden="true"></i> Intro</a></li>
	<li><a href="members.html"><i class="fas fa-user" aria-hidden="true"></i> Members and roles</a></li>
	<li><a href="subgroups.html"><i class="fas fa-th" aria-hidden="true"></i> Subgroups</a></li>
	<li><a href="taskForces.html"><i class="fas fa-th" aria-hidden="true"></i> Task Forces</a></li>
	<li><a href="lsst_sci_prep.html"><i class="fas fa-th" aria-hidden="true"></i> Preparatory Science Program</a></li>
	<li><a href="RubinRhapsodies/index.html"><i class="fas fa-music" aria-hidden="true"></i> Rubin Rhapsodies</a></li>
	<li><a href="mentor-training-website/index.html"><i class="fas fa-hands-helping" aria-hidden="true"></i> Mentor Training</a></li>
	<li><a href="https://docs.google.com/forms/d/e/1FAIpQLSdvgh1kTW7poThS7XLTdLBGG0IcePruN82gLc0usuKoNNw8Aw/viewform" target="_blank" rel="noopener noreferrer"><i class="fas fa-edit" aria-hidden="true"></i> Become a member</a></li>
	<li><a href="index.html#contact"><i class="fas fa-envelope" aria-hidden="true"></i> Contact us</a></li>
	<li><a href="documents.html" target="_blank" rel="noopener noreferrer"><i class="fas fa-file" aria-hidden="true"></i> Documents</a></li>
	<li><a href="events.html"><i class="fas fa-calendar" aria-hidden="true"></i> Events</a></li>
	<li><a href="meeting_notes.html"><i class="fas fa-calendar" aria-hidden="true"></i> Meeting Notes</a></li>
</ul>`

};
