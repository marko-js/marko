// tags/text-area.marko
const $template$2 = "<div></div>";
const $walks$2 = " b";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/text-area.marko": "__tests__/tags/text-area.marko; ;<div></div>",
	"__tests__/tags/text-area.marko/shell#0": "__tests__/tags/text-area.marko/shell#0;D l%;<span> </span><!><!>"
});
var text_area_default = _template("__tests__/tags/text-area.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 1), $fg__input_actions = _filled_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "#text/0", input.error, $wg__input_error, $scope0_reason, 1)}</span>`);
			_dynamic_tag($scope1_id, "#text/1", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			$cg__input_error && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_error#1");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/tags/text-area.marko/setup/input_actions#2");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/text-area.marko", "2:4");
			return 0;
		}
	}, $scope0_id, "#div/0", 1, $wg__input_error, 1, 0, 0, ["__tests__/tags/text-area.marko/shell#0"], $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "#div/0", $wg__input_error)}`);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "__tests__/tags/text-area.marko/setup/input_actions#2", "input_actions");
	_scope($scope0_id, { input_actions: _write_if($scope0_reason, 1) && ($ui__input_error || _unfilled_if($scope0_reason, 2)) && input.actions }, "__tests__/tags/text-area.marko", 0, { input_actions: ["input.actions"] }) || $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "PatchMarkedWrite:input_actions", input.actions, !_server_guard($scope0_reason, 2));
});

// tags/field.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<button class=mark>mark</button>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $setup$1 = [
	[],
	["__tests__/tags/field.marko/effect#0"],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/field.marko/content#1": "__tests__/tags/field.marko/content#1",
	"__tests__/tags/field.marko": [$setup$1, `;${((_w0) => `/${_w0}& b`)(" b")};${((_w0) => `${_w0}<button class=mark>mark</button>`)($template$2)}`]
});
var field_default = _template("__tests__/tags/field.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $actions_content__subscribers = new Set();
	_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	text_area_default({
		error: input.error,
		actions: attrTag({ content: _content_resume("__tests__/tags/field.marko/content#1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send</button>${_el_mark($scope1_id, "#button/0")}`);
			_subscribe($actions_content__subscribers, _scope($scope1_id, {}, "__tests__/tags/field.marko", "2:4"));
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=mark>mark</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/field.marko/effect#0");
	_scope($scope0_id, {
		"ClosureScopes:1": $actions_content__subscribers,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/field.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button class=toggle>toggle</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks$1, $walks$1)};${((_w0, _w1) => `${_w0}${_w1}<button class=toggle>toggle</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = undefined;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	field_default({ error });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	field_default({ error: input.error });
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/error#1", error);
	_scope($scope0_id, {
		error,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { error: "1:6" });
}, 1);
