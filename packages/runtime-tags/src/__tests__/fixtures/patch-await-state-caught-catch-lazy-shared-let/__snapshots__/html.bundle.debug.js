// child.marko
const $template$2 = "<b><!>:<!></b>";
const $walks$2 = " D%c%l";
const $setup$2 = [[], ["__tests__/child.marko_0"]];
_shells({ "__tests__/child.marko": "__tests__/child.marko !__tests__/child.marko_0; D%c%;<b><!>:<!></b>" });
var child_default = _template("__tests__/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let draft = input.label;
	_html(`<b>${_text_mark($scope0_id, "#text/1", draft)}:${_text_mark($scope0_id, "#text/2", input.x, _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</b>${_el_mark($scope0_id, "#b/0")}`);
	_script($scope0_id, "__tests__/child.marko_0_draft#7");
	_script($scope0_id, "__tests__/child.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/child.marko_0_draft#7/fill", draft);
	_scope($scope0_id, { draft }, "__tests__/child.marko", 0, { draft: "1:6" });
});

// outer.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/outer.marko_4*content",
	"__tests__/outer.marko_1*content"
]]];
_shells({
	"__tests__/outer.marko_4*content": "__tests__/outer.marko_4*content;D ;<p> </p>",
	"__tests__/outer.marko_2*content": "__tests__/outer.marko_2*content;b%;<!><!><!>",
	"__tests__/outer.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/outer.marko_2*content"]]]],
	"__tests__/outer.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/outer.marko_3*shell": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2)};${$template$2}`]
});
var outer_default = _template("__tests__/outer.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $cg__input_p = _client_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $sg__input_p = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_fail__closures = new Set();
	const $input_p__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "#text/0", input.fail ? boom("x") : input.label, $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_fail && _patch_subscribe($scope4_id, "__tests__/outer.marko_4_input_fail#0:4/subscribe");
		_unfilled_if($scope0_reason, 3) && $cg__input_label && _patch_subscribe($scope4_id, "__tests__/outer.marko_4_input_label#0:5/subscribe");
		_patch_render($scope4_id, "__tests__/outer.marko_4_input_fail#0:4_input_label#0:5/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_label" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/7": $wi__input_fail && 1,
			"ClosureSignalIndex:input_label/8": $wi__input_label && 1
		}, "__tests__/outer.marko", "5:2"), $cg__input_fail && "__tests__/outer.marko_4_input_fail#0:4/subscribe", $wg__input_fail__OR__input_label), $cg__input_label && "__tests__/outer.marko_4_input_label#0:5/subscribe", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.p, (x) => {
			const $scope2_id = _scope_id(), $ui__input_fail = _unfilled_if($scope0_reason, 2), $fg__input_p = _filled_guard($scope0_reason, 1);
			$fg__input_p && $ui__input_fail && _patch_write($scope2_id, "PatchMarkedWrite:x", x, !$sg__input_p);
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id();
					_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 1) << 3);
					const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
					child_default({
						label: input.label,
						x
					});
					_patch_child_end();
					_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope3_id, "__tests__/outer.marko_3_input_label#0:5/subscribe", $cg__input_label);
					$cg__input_p && _patch_render($scope3_id, "__tests__/outer.marko_3_x#2:2/setup");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						"#childScope/0": _existing_scope($childScope)
					}, "__tests__/outer.marko", "9:8"), $cg__input_label && "__tests__/outer.marko_3_input_label#0:5/subscribe", 0);
					_resume_branch($scope3_id);
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/outer.marko_3*shell"], $scope0_reason, 2);
			$fg__input_p && $cg__input_fail && _patch_render($scope2_id, "__tests__/outer.marko_3_x#2:2/setup", "x");
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/outer.marko_2_input_fail#0:4/subscribe", $cg__input_fail);
			_subscribe($ui__input_fail && $input_fail__closures, _scope($scope2_id, { x: $wi__input_fail && ($ui__input_fail || _unfilled_if($scope0_reason, 1)) && x }, "__tests__/outer.marko", "8:6", { x: "8:12" }), $cg__input_fail && "__tests__/outer.marko_2_input_fail#0:4/subscribe", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/outer.marko_1_input_p#0:3/subscribe", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/outer.marko", "7:4"), $cg__input_p && "__tests__/outer.marko_1_input_p#0:3/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/outer.marko_1*content");
	_scope($scope0_id, {
		input_p: input.p,
		input_fail: input.fail,
		input_label: input.label,
		"ClosureScopes:input_label/8": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_fail/7": $wi__input_fail && $input_fail__closures,
		"ClosureScopes:input_p/6": _write_if($scope0_reason, 1) && $input_p__closures
	}, "__tests__/outer.marko", 0, {
		input_p: ["input.p"],
		input_fail: ["input.fail"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !$sg__input_p) && _patch_subscribers($scope0_id, "__tests__/outer.marko_0_input_p#3/subscribers", "input_p"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/outer.marko_0_input_fail#4/subscribers", "input_fail"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/outer.marko_0_input_label#5/subscribers", "input_label"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>${_w1}<!>`)($template$2, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => ` b b/${_w0}&%b/${_w1}&b`)($walks$2, "b%c");
const $Outer_withLoadAssets = withLoadAssets(() => outer_default, "__tests__/outer.marko", flush, "ready:__tests__/outer.marko");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/2>", $setup$2],
	["#childScope/4>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => ` b b/${_w0}&%b/${_w1}&b`)($walks$2, "b%c")};${((_w0, _w1) => `<button class=open>pend</button><button class=settle>settle</button>${_w0}<!>${_w1}<!>`)($template$2, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	child_default({
		x: "first",
		label: "first"
	});
	_patch_child_end();
	_set_scope_reason(8 | (_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7));
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/4", 1);
	$Outer_withLoadAssets({
		p,
		fail: input.fail,
		label: input.label
	});
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#10/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_scope($scope0_id, {
		resolve,
		"#childScope/2": _existing_scope($childScope),
		"#childScope/4": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { resolve: "4:6" });
}, 1);
