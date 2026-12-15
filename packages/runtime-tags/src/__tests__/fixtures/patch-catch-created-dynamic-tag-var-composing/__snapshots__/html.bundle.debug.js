// tags/label-suffix.marko
const $template$3 = "<u> </u>";
const $walks$3 = "D l";
const $setup$3 = [[]];
_shells({ "__tests__/tags/label-suffix.marko": "__tests__/tags/label-suffix.marko;D ;<u> </u>" });
var label_suffix_default = _template("__tests__/tags/label-suffix.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<u>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</u>`);
	_scope($scope0_id, {}, "__tests__/tags/label-suffix.marko", 0);
});

// tags/huge-label.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<em> </em>${_w0}`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $setup$2 = [
	[],
	[],
	["#childScope/1>", $setup$3]
];
_shells({ "__tests__/tags/huge-label.marko": [
	$setup$2,
	`;${((_w0) => `D l/${_w0}&`)("D l")};${((_w0) => `<em> </em>${_w0}`)($template$3)}`,
	"^"
] });
var huge_label_default = _template("__tests__/tags/huge-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	label_suffix_default({ label: input.label });
	_patch_child_end();
	const $return = input.label + "!";
	_scope($scope0_id, { "#childScope/1": _existing_scope($childScope) }, "__tests__/tags/huge-label.marko", 0);
	return $return;
});

// tags/tiny-label.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/tiny-label.marko": "^__tests__/tags/tiny-label.marko;D ;<b> </b>" });
var tiny_label_default = _template("__tests__/tags/tiny-label.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	const $return = input.label + "?";
	_scope($scope0_id, {}, "__tests__/tags/tiny-label.marko", 0);
	return $return;
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("SHOWN_message");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_big = _client_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 2), $cg__input_fail = _client_guard($scope0_reason, 3), $wg__input_fail = _write_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_big__closures = new Set();
	const $input_label__closures = new Set();
	const $input_fail__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:5/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:5/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		const $inputbigBigSmall_scope = _peek_scope_id();
		let v = _dynamic_tag($scope1_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : input.big ? huge_label_default : tiny_label_default, { label: input.label }, 5, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, "__tests__/template.marko_1_v#8/var");
		_var($scope1_id, "#scopeOffset/2", $inputbigBigSmall_scope, "__tests__/template.marko_1_v#8/var");
		_html(`<i>${_text_mark($scope1_id, "#text/3", v)}</i>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_big#0:3/subscribe");
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_big#0:3_input_label#0:4/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_big" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_label" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_big__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:4"), $cg__input_big && "__tests__/template.marko_1_input_big#0:3/subscribe"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe");
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_scope($scope0_id, {
		input_big: input.big,
		input_label: input.label,
		"ClosureScopes:input_big/6": _write_if($scope0_reason, 1) && $input_big__closures,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 2) && $input_label__closures,
		"ClosureScopes:input_fail/8": $wi__input_fail && _unfilled_if($scope0_reason, 3) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_big: ["input.big"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_big", input.big, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_big#3/subscribers", "input_big"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label"));
}, 1);
