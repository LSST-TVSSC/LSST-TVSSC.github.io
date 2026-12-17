/*
	Future Imperfect by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/
$(function() {

    // Shared menus (top bar + side ☰ menu) are defined once in assets/js/menus.js.
    // Pages in a sub-folder set <body data-base="../"> so the file and its relative links still resolve.
    var base = $("body").attr("data-base") || "";

    function fixLinks($el) {
        if (!base) return;
        $el.find("a[href]").each(function() {
            var href = $(this).attr("href");
            if (!/^([a-z]+:|#|\/)/i.test(href)) $(this).attr("href", base + href);
        });
    }

    // Loaded with a <script> tag (not $.load) so it also works from file:///.
    var menusScript = document.createElement("script");
    // The ?v= value changes every hour, so edits to menus.js reach visitors within an hour
    // without anyone having to bump a version number.
    menusScript.src = base + "assets/js/menus.js?v=" + Math.floor(Date.now() / 3600000);
    menusScript.onload = function() {
        var menus = window.TVS_MENUS || {};
        $("#nav").html(menus.topbar || "");
        $("#sidemenu").html(menus.side || "");
        fixLinks($("#nav"));
        fixLinks($("#sidemenu"));
        activeNav();
    };
    document.head.appendChild(menusScript);

    function activeNav() {
        var pgurl = window.location.href.substr(window.location.href.lastIndexOf("/")+1);
         $("#nav ul li a").each(function(){
              if($(this).attr("href") == pgurl || $(this).attr("href") == '' )
              $(this).addClass("active");
         });
    }

    setTimeout(function() {
        activeNav();
    }, 100);

});

(function($) {

	var	$window = $(window),
		$body = $('body'),
		$menu = $('#menu'),
		$sidebar = $('#sidebar'),
		$main = $('#main');

	// Breakpoints.
		breakpoints({
			xlarge:   [ '1281px',  '1680px' ],
			large:    [ '981px',   '1280px' ],
			medium:   [ '737px',   '980px'  ],
			small:    [ '481px',   '736px'  ],
			xsmall:   [ null,      '480px'  ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Menu.
		$menu
			.appendTo($body)
			.panel({
				delay: 500,
				hideOnClick: true,
				hideOnSwipe: true,
				resetScroll: true,
				resetForms: true,
				side: 'right',
				target: $body,
				visibleClass: 'is-menu-visible'
			});

	// Search (header).
		var $search = $('#search'),
			$search_input = $search.find('input');

		$body
			.on('click', '[href="#search"]', function(event) {

				event.preventDefault();

				// Not visible?
					if (!$search.hasClass('visible')) {

						// Reset form.
							$search[0].reset();

						// Show.
							$search.addClass('visible');

						// Focus input.
							$search_input.focus();

					}

			});

		$search_input
			.on('keydown', function(event) {

				if (event.keyCode == 27)
					$search_input.blur();

			})
			.on('blur', function() {
				window.setTimeout(function() {
					$search.removeClass('visible');
				}, 100);
			});

	// Intro.
		var $intro = $('#intro');

		// Move to main on <=large, back to sidebar on >large.
			breakpoints.on('<=large', function() {
				$intro.prependTo($main);
			});

			breakpoints.on('>large', function() {
				$intro.prependTo($sidebar);
			});

})(jQuery);