// tags/text-area.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko; ;<div></div>",
	"__tests__/tags/text-area.marko/shell#0": "__tests__/tags/text-area.marko/shell#0;D l%;<span> </span><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 1), $fg__input_note = _filled_guard($scope0_reason, 2), $fg__input_actions = _filled_guard($scope0_reason, 3), $cg__input_error = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.note, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_note#1");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#0"], $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_error)}`);
	$fg__input_note && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_note#1", "input_note");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#2", "input_actions");
	_scope($scope0_id, {
		input_note: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 2)) && input.note,
		input_actions: $wi__input_error && ($ui__input_error || _unfilled_if($scope0_reason, 3)) && input.actions
	}, "__tests__/tags/text-area.marko", 0, {
		input_note: ["input.note"],
		input_actions: ["input.actions"]
	}) || ($fg__input_note && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_note", input.note, !_server_guard($scope0_reason, 2)), $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 3)));
});

// tags/outer.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/outer.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)(" b")};${$template$2}`] });
var outer_default = _template("__tests__/tags/outer.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 3 | _updates_from($scope0_reason, 1) << 5 | _updates_from($scope0_reason, 3) << 7);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		note: input.error,
		error: input.open,
		actions: input.actions
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/outer.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& b`)($walks$1)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 2), $wg__input_title = _write_guard($scope0_reason, 2), $ui__input_open = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let error = undefined;
	_set_scope_reason(10 | _updates_from($scope0_reason, 1) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	outer_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("__tests__/template.marko/content#1", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send ${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2, $scope0_reason, 2)}</button>`);
			$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_title#2");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_title__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#2", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/error#3", error);
	_scope($scope0_id, {
		input_title: _write_if($scope0_reason, 1) && ($ui__input_open || _unfilled_if($scope0_reason, 2)) && input.title,
		error,
		"ClosureScopes:input_title/7": _write_if($scope0_reason, 2) && $input_title__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		error: "1:6"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#4", "input_title");
}, 1);
