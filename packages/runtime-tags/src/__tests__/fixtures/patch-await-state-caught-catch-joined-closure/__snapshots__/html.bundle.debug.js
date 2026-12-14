// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_4*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%;<!><!><!>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:9/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_x#2:2/setup!__tests__/template.marko_3; D%c%;<i><!>:<!></i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 4), $cg__input_same = _client_guard($scope0_reason, 5), $cg__input_fail = _client_guard($scope0_reason, 3), $wg__input_fail = _write_guard($scope0_reason, 3), $wi__input_fail = _write_if($scope0_reason, 3), $wg__input_fail__OR__input_label = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_same__closures = new Set();
	const $input_fail__closures = new Set();
	const $p__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	let n = 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "#text/0", input.fail ? boom("x") : input.label, $wg__input_fail__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_fail#0:6/subscribe");
		_unfilled_if($scope0_reason, 4) && $cg__input_label && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:7/subscribe");
		_patch_render($scope4_id, "__tests__/template.marko_4_input_fail#0:6_input_label#0:7/setup", ((_filled_guard($scope0_reason, 3) ? " ^input_fail" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_label" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_fail/12": $wi__input_fail && 1,
			"ClosureSignalIndex:input_label/13": $wi__input_label && 1
		}, "__tests__/template.marko", "9:2"), $cg__input_fail && "__tests__/template.marko_4_input_fail#0:6/subscribe", $wg__input_fail__OR__input_label), $cg__input_label && "__tests__/template.marko_4_input_label#0:7/subscribe", $wg__input_fail__OR__input_label);
		$wg__input_fail__OR__input_label || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 4), $fg__input_same = _filled_guard($scope0_reason, 5);
					_html(`<i>${_text_mark($scope3_id, "#text/1", input.label + input.same, _write_guard($scope0_reason, 1), $scope0_reason, 1)}:${_text_mark($scope3_id, "#text/2", x, 2)}</i>${_el_mark($scope3_id, "#i/0")}`);
					_script($scope3_id, "__tests__/template.marko_3");
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_label#0:7/subscribe");
					_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_same#0:8/subscribe");
					_script($scope3_id, "__tests__/template.marko_3_input_label#0:7_input_same#0:8", 1, ($fg__input_label || $fg__input_same) && ($cg__input_label || $cg__input_same ? 2 : 1), (($fg__input_label ? " ^^^input_label" : "") + ($fg__input_same ? " ^^^input_same" : "")).slice(1), "__tests__/template.marko_3_input_label#0:7_input_same#0:8/setup", $scope0_reason, 1);
					_subscribe(_unfilled_if($scope0_reason, 5) && $input_same__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "13:8"), $cg__input_label && "__tests__/template.marko_3_input_label#0:7/subscribe"), $cg__input_same && "__tests__/template.marko_3_input_same#0:8/subscribe");
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 3);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:6/subscribe", $cg__input_fail);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _scope($scope2_id, { x: $wi__input_fail && x }, "__tests__/template.marko", "12:6", { x: "12:12" }), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:6/subscribe", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:4"), "__tests__/template.marko_1_p#0:9/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 2) && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#10/fill", resolve);
	_patch_let($scope0_id, "__tests__/template.marko_0_n#11/fill", n);
	_scope($scope0_id, {
		input_fail: input.fail,
		input_label: input.label,
		input_same: input.same,
		p,
		resolve,
		n,
		"ClosureScopes:input_label/13": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_same/14": _write_if($scope0_reason, 5) && $input_same__closures,
		"ClosureScopes:input_fail/12": $wi__input_fail && $input_fail__closures,
		"ClosureScopes:p/15": $p__closures
	}, "__tests__/template.marko", 0, {
		input_fail: ["input.fail"],
		input_label: ["input.label"],
		input_same: ["input.same"],
		p: "4:6",
		resolve: "5:6",
		n: "6:6"
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_fail#6/subscribers", "input_fail"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#7/subscribers", "input_label"), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_same", input.same, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_same#8/subscribers", "input_same"));
}, 1);
