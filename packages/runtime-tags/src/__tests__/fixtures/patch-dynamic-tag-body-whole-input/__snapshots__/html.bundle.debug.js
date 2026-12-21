// tags/show-header.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = [[]];
_shells({ "__tests__/tags/show-header.marko": "__tests__/tags/show-header.marko;b%;<!><!><!>" });
var show_header_default = _template("__tests__/tags/show-header.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.header, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/show-header.marko", 0);
});

// tags/card.marko
const $template$2 = "<button class=toggle>toggle</button><!><!>";
const $walks$2 = " b%c";
const $setup$2 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button class=toggle>toggle</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_header = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			show_header_default(input);
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_header#2");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_header && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_header#2", "input_header");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		open,
		input_header: input.header
	}, "__tests__/tags/card.marko", 0, {
		open: "1:6",
		input_header: ["input.header"]
	}) || $fg__input_header && _patch_write($scope0_id, "PatchMarkedWrite:input_header", input.header, !_server_guard($scope0_reason, 0));
});

// tags/plain.marko
const $template$1 = "<span><!></span>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko;D%;<span><!></span>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>");
	_dynamic_tag($scope0_id, "#text/0", input.header, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</span>");
	_scope($scope0_id, {}, "__tests__/tags/plain.marko", 0);
});

// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": "__tests__/template.marko;D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const H = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#3", "input_note"), { input_note: input.note })]) };
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.on ? card_default : plain_default, { header: H }, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_html("</main>");
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:H", H, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+H#2");
	_scope($scope0_id, {
		input_note: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		H: $ui__input_on && H,
		"ClosureScopes:input_note/7": _write_if($scope0_reason, 1) && $input_note__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		H: "3:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#3", "input_note");
}, 1);
