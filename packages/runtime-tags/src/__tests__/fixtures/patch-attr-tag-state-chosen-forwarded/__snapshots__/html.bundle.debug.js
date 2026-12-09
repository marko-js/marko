// tags/inner.marko
const $template$2 = "<span><!></span>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/inner.marko": "__tests__/tags/inner.marko;D%;<span><!></span>" });
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>");
	_dynamic_tag($scope0_id, "#text/0", input.thing, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</span>");
	_scope($scope0_id, {}, "__tests__/tags/inner.marko", 0);
});

// tags/custom-tag.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<div>${_w0}</div>`)($template$2);
const $walks$1 = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D%l");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({ "__tests__/tags/custom-tag.marko": [$setup$1, `;${((_w0) => `D/${_w0}&l`)("D%l")};${((_w0) => `<div>${_w0}</div>`)($template$2)}`] });
var custom_tag_default = _template("__tests__/tags/custom-tag.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	inner_default({ thing: input.thing });
	_patch_child_end();
	_html("</div>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/custom-tag.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,Goodbye",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;b%;Hello <!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&`)($walks$1)};${((_w0) => `<button>toggle</button>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 0), $wg__input_name = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_name__closures = new Set();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	let $thing;
	if (on) {
		$thing = attrTag({ content: _content("__tests__/template.marko_1*content", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_html(`Hello ${_text_mark($scope1_id, "#text/0", input.name, $wg__input_name * 2, $scope0_reason, 0)}`);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_name#0:4/subscribe", $cg__input_name);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_name__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:11"), $cg__input_name && "__tests__/template.marko_1_input_name#0:4/subscribe", $wg__input_name);
			$wg__input_name || _resume_branch($scope1_id);
		}, $scope0_id, 0) });
	} else {
		$thing = attrTag({ content: _content("__tests__/template.marko_2*content", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html("Goodbye");
		}, $scope0_id, 0) });
	}
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_on#5/fill", on);
	_scope($scope0_id, {
		input_name: input.name,
		on,
		"ClosureScopes:input_name/6": _write_if($scope0_reason, 0) && $input_name__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_name: ["input.name"],
		on: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_name#4/subscribers", "input_name");
}, 1);
