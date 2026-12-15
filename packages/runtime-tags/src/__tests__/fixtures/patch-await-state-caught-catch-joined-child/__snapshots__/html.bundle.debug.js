// tags/joined.marko
const $template$1 = "<i><!>:<!></i>";
const $walks$1 = "D%c%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/joined.marko": "__tests__/tags/joined.marko;D%c%;<i><!>:<!></i>" });
var joined_default = _template("__tests__/tags/joined.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a__OR__input_b = _write_guard($scope0_reason, 0), $wg__input_x = _write_guard($scope0_reason, 3), $fg__input_a = _filled_guard($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_b = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.a + input.b, $wg__input_a__OR__input_b, $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/1", input.x, $wg__input_x * 2, $scope0_reason, 3)}</i>`);
	_script($scope0_id, "__tests__/tags/joined.marko_0_input_a#4_input_b#5", $wg__input_a__OR__input_b || $wg__input_x, ($fg__input_a || $fg__input_b) && ($cg__input_a || $cg__input_b ? 2 : 1), (($fg__input_a ? " input_a" : "") + ($fg__input_b ? " input_b" : "")).slice(1), (!$cg__input_a || !$cg__input_b) && "__tests__/tags/joined.marko_0_input_a#4_input_b#5/setup", $scope0_reason, 0);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: input.b
	}, "__tests__/tags/joined.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`],
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:9/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_same = _client_guard($scope0_reason, 4), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 5), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_same__closures = new Set();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_label#0:6/subscribe");
		_unfilled_if($scope0_reason, 5) && $cg__input_fail && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_fail#0:8/subscribe");
		_patch_render($scope3_id, "__tests__/template.marko_3_input_label#0:6_input_fail#0:8/setup", ((_filled_guard($scope0_reason, 3) ? " ^input_label" : "") + (_filled_guard($scope0_reason, 5) ? " ^input_fail" : "")).slice(1), $scope0_reason, 1);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/11": $wi__input_label && 1
		}, "__tests__/template.marko", "8:2"), $cg__input_label && "__tests__/template.marko_3_input_label#0:6/subscribe", $wg__input_label__OR__input_fail), $cg__input_fail && "__tests__/template.marko_3_input_fail#0:8/subscribe", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_set_scope_reason(128 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 3) << 3 | _updates_from($scope0_reason, 4) << 5));
			const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
			joined_default({
				a: input.label,
				b: input.same,
				x
			});
			_patch_child_end();
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:6/subscribe", $cg__input_label);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_same#0:7/subscribe", $cg__input_same);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_same__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope2_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "11:6"), $cg__input_label && "__tests__/template.marko_2_input_label#0:6/subscribe", 0), $cg__input_same && "__tests__/template.marko_2_input_same#0:7/subscribe", 0);
			_resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:4"), "__tests__/template.marko_1_p#0:9/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		input_same: input.same,
		input_fail: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		p,
		resolve,
		"ClosureScopes:input_label/11": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_same/12": _write_if($scope0_reason, 4) && $input_same__closures,
		"ClosureScopes:p/14": $p__closures,
		"ClosureScopes:input_fail/13": _write_if($scope0_reason, 5) && $ui__input_label__OR__input_fail && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_same: ["input.same"],
		input_fail: ["input.fail"],
		p: "4:6",
		resolve: "5:6"
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_same", input.same, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_same#7/subscribers", "input_same"), _filled_guard($scope0_reason, 5) && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 5)));
}, 1);
