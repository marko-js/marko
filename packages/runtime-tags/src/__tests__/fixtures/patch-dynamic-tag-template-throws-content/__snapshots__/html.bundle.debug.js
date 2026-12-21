// tags/frame.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
function fail(piece) {
	throw { piece };
}
const $setup$3 = [[]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko;b%;<!><!><!>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : fail(input.content), {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/frame.marko", 0);
});

// tags/plain.marko
const $template$2 = "<p>none</p>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/plain.marko": "__tests__/tags/plain.marko,<p>none</p>" });
var plain_default = _template("__tests__/tags/plain.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<p>none</p>");
});

// tags/card.marko
const $template$1 = "<button>open</button><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[], ["__tests__/tags/card.marko/effect#0"]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko !__tests__/tags/card.marko/effect#0; b%;<button>open</button><!><!>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	_html(`<button>open</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/card.marko/setup/input_content#2");
			_scope($scope1_id, {}, "__tests__/tags/card.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/tags/card.marko/effect#0");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/card.marko/setup/input_content#2", "input_content");
	_patch_let($scope0_id, "__tests__/tags/card.marko/fill/open#1", open);
	_scope($scope0_id, {
		input_content: input.content,
		open
	}, "__tests__/tags/card.marko", 0, {
		input_content: ["input.content"],
		open: "1:6"
	}) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#5",
	"__tests__/template.marko/content#3"
]]];
_shells({
	"__tests__/template.marko/content#3": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5;b%;<!><!><!>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $cg__input_on = _client_guard($scope0_reason, 2), $wg__input_on = _write_guard($scope0_reason, 2), $ui__input_on = _unfilled_if($scope0_reason, 2), $wi__input_on = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_note__closures = new Set();
	const $input_on__closures = new Set();
	const Label = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.note, $wg__input_note, $scope0_reason, 1)}</b>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_note#1", $cg__input_note);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_note && "__tests__/template.marko/subscribe/input_note#1", $wg__input_note);
		$wg__input_note || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note"), { input_note: input.note })]) };
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.on ? frame_default : plain_default, { content: Label }, 9, 0, 0, $wg__input_on, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && $cg__input_on && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_on#2");
		$cg__input_on && _patch_render($scope2_id, "__tests__/template.marko/setup/input_on+Label#6");
		$wi__input_on && _subscribe(_unfilled_if($scope0_reason, 2) && $input_on__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), $cg__input_on && "__tests__/template.marko/subscribe/input_on#2", $wg__input_on);
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
		card_default({ content: err.piece });
		_patch_child_end();
		_scope($scope3_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
	}, 0, "__tests__/template.marko/content#3", "__tests__/template.marko/shell#5");
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Label", Label, 1);
	_scope($scope0_id, {
		input_note: $wi__input_on && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.note,
		Label: $ui__input_on && Label,
		"ClosureScopes:input_note/6": _write_if($scope0_reason, 1) && $input_note__closures,
		"ClosureScopes:input_on/7": $wi__input_on && $ui__input_on && $input_on__closures
	}, "__tests__/template.marko", 0, {
		input_note: ["input.note"],
		Label: "3:9"
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_note#4", "input_note");
}, 1);
