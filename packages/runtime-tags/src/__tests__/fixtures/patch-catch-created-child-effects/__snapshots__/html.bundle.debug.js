// tags/child.marko
const $template$1 = "<span> </span>";
const $walks$1 = "D l";
const $setup$1 = [[], ["__tests__/tags/child.marko_0"]];
_shells({ "__tests__/tags/child.marko": "__tests__/tags/child.marko !__tests__/tags/child.marko_0;D ;<span> </span>" });
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_message = _write_guard($scope0_reason, 0), $fg__input_message = _filled_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_count = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.message, $wg__input_message, $scope0_reason, 0)}</span>`);
	_script($scope0_id, "__tests__/tags/child.marko_0_input_count#5", $wg__input_message, $fg__input_count);
	_script($scope0_id, "__tests__/tags/child.marko_0_input_label#4", $wg__input_message, $fg__input_label);
	_script($scope0_id, "__tests__/tags/child.marko_0_input_message#3", $wg__input_message, $fg__input_message);
	_script($scope0_id, "__tests__/tags/child.marko_0", $wg__input_message);
	_scope($scope0_id, {
		input_message: input.message,
		input_label: input.label,
		input_count: input.count
	}, "__tests__/tags/child.marko", 0, {
		input_message: ["input.message"],
		input_label: ["input.label"],
		input_count: ["input.count"]
	}) || ($fg__input_message && _patch_write($scope0_id, "PatchMarkedWrite:input_message", input.message, !_server_guard($scope0_reason, 0)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)), $fg__input_count && _patch_write($scope0_id, "PatchMarkedWrite:input_count", input.count, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<button> </button><!><!>";
const $walks = " D l%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": [[
		["__tests__/template.marko_1_count#0:7/subscribe"],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko": [$setup, "; D l%;<button> </button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_msg = _client_guard($scope0_reason, 1), $wg__input_msg__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 2), $ui__input_msg__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_msg = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_msg__closures = new Set();
	const $count__closures = new Set();
	const $input_fail__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom(input.msg) : input.msg, $wg__input_msg__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_msg && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_msg#0:5/subscribe");
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:6/subscribe");
		_patch_render($scope2_id, "__tests__/template.marko_2_input_msg#0:5_input_fail#0:6/setup", ((_filled_guard($scope0_reason, 1) ? " ^input_msg" : "") + (_filled_guard($scope0_reason, 2) ? " ^input_fail" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_msg__closures, _scope($scope2_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_msg/8": $wi__input_msg && 1
		}, "__tests__/template.marko", "6:2"), $cg__input_msg && "__tests__/template.marko_2_input_msg#0:5/subscribe", $wg__input_msg__OR__input_fail), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:6/subscribe", $wg__input_msg__OR__input_fail);
		$wg__input_msg__OR__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_set_scope_reason(36 | _updates_from($scope0_reason, 1) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		child_default({
			message: err.message,
			label: input.msg,
			count
		});
		_patch_child_end();
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_msg#0:5/subscribe", $cg__input_msg);
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_msg__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "8:4"), $cg__input_msg && "__tests__/template.marko_1_input_msg#0:5/subscribe", 0), "__tests__/template.marko_1_count#0:7/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content", "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_msg: input.msg,
		input_fail: $wi__input_msg && $ui__input_msg__OR__input_fail && input.fail,
		count,
		"ClosureScopes:input_msg/8": $wi__input_msg && $input_msg__closures,
		"ClosureScopes:count/10": $count__closures,
		"ClosureScopes:input_fail/9": _write_if($scope0_reason, 2) && $ui__input_msg__OR__input_fail && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_msg: ["input.msg"],
		input_fail: ["input.fail"],
		count: "4:6"
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_msg", input.msg, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_msg#5/subscribers", "input_msg"), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)));
}, 1);
