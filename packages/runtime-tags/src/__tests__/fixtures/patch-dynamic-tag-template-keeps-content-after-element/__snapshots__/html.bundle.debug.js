// tags/frame.marko
const $template$2 = "<section></section><button>open</button><!><!>";
const $walks$2 = " b b%c";
const $setup$2 = [[], ["__tests__/tags/frame.marko/effect#0"]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko !__tests__/tags/frame.marko/effect#0; b b%;<section></section><button>open</button><!><!>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_footer = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.content, 0, 1, $scope0_reason, 0);
	let open = false;
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 0))}<button>open</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.footer, {}, 8, 0, 0, _write_guard($scope0_reason, 1));
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/frame.marko/setup/input_footer#2");
			_scope($scope1_id, {}, "__tests__/tags/frame.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/tags/frame.marko/effect#0");
	$fg__input_footer && _patch_render($scope0_id, "__tests__/tags/frame.marko/setup/input_footer#2", "input_footer");
	_patch_let($scope0_id, "__tests__/tags/frame.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_footer: input.footer,
		open
	}, "__tests__/tags/frame.marko", 0, {
		input_footer: ["input.footer"],
		open: "2:6"
	}) || $fg__input_footer && _patch_write($scope0_id, "PatchMarkedWrite:input_footer", input.footer, !_server_guard($scope0_reason, 1));
});

// tags/plain.marko
const $template$1 = "<p>none</p>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>none</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>none</p>");
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2;D ;<i> </i>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $cg__input_title = _client_guard($scope0_reason, 5), $wg__input_title = _write_guard($scope0_reason, 5), $ui__input_on = _unfilled_if($scope0_reason, 4), $wi__input_on = _write_if($scope0_reason, 4), $cg__input_on = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_title__closures = new Set();
	const Footer = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), { input_note: input.note })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : input.on ? frame_default : plain_default, { footer: Footer }, 1, _content("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<i>${_text_mark($scope2_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 5)}</i>`);
		$cg__input_title && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_title#3");
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_title__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#3", $wg__input_title);
		$wg__input_title || _resume_branch($scope2_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Footer", Footer, 1);
	$cg__input_on && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Footer#4");
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 3)) && input.note,
		input_title: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 5)) && input.title,
		Footer: $ui__input_on && Footer,
		"ClosureScopes:input_note/8": _write_if($scope0_reason, 3) && $input_note__closures,
		"ClosureScopes:input_title/9": _write_if($scope0_reason, 5) && $input_title__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		input_title: ["input.title"],
		Footer: "3:9"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#5", "input_note"), _filled_guard($scope0_reason, 5) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 5)) && $cg__input_on && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#6", "input_title"));
}, 1);
