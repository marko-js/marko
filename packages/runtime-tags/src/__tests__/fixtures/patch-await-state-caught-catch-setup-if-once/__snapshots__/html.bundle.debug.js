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
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !;b%;<!><!><!>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:8/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_x#2:2/setup __tests__/template.marko_3_draft#2:3/setup!__tests__/template.marko_3; D%c%;<i><!>:<!></i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 3), $cg__input_fail = _client_guard($scope0_reason, 3), $wi__input_label = _write_if($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 3), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $input_fail__closures = new Set();
	const $p__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "#text/0", input.fail ? boom("x") : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:6/subscribe");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_fail#0:7/subscribe");
		_patch_render($scope4_id, "__tests__/template.marko_4_input_label#0:6_input_fail#0:7/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_label" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_fail" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/10": $wi__input_label && 2,
			"ClosureSignalIndex:input_fail/11": $wi__input_fail && 1
		}, "__tests__/template.marko", "8:2"), $cg__input_label && "__tests__/template.marko_4_input_label#0:6/subscribe", $wg__input_label__OR__input_fail), $cg__input_fail && "__tests__/template.marko_4_input_fail#0:7/subscribe", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope4_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			let draft = input.label;
			_if(() => {
				if (input.fail) {
					const $scope3_id = _scope_id();
					_html(`<i${_attr("title", input.label, $scope3_id, "#i/0", $scope0_reason, 2)}>${_text_mark($scope3_id, "#text/1", draft)}:${_text_mark($scope3_id, "#text/2", x, 2)}</i>${_el_mark($scope3_id, "#i/0")}`);
					_script($scope3_id, "__tests__/template.marko_3_draft#2:3");
					_script($scope3_id, "__tests__/template.marko_3");
					_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_label#0:6/subscribe", $cg__input_label);
					_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
						_: _scope_with_id($scope2_id),
						"ClosureSignalIndex:input_label/10": $wi__input_label && 1
					}, "__tests__/template.marko", "13:8"), $cg__input_label && "__tests__/template.marko_3_input_label#0:6/subscribe");
					return 0;
				}
			}, $scope2_id, "#text/0", 1, $wg__input_fail, 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 3);
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:6/subscribe", $cg__input_label);
			_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:7/subscribe", $cg__input_fail);
			_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "__tests__/template.marko_2_draft#3/fill", draft);
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {
				x: $wi__input_fail && x,
				draft
			}, "__tests__/template.marko", "11:6", {
				x: "11:12",
				draft: "12:12"
			}), $cg__input_label && "__tests__/template.marko_2_input_label#0:6/subscribe", $wg__input_fail), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:7/subscribe", $wg__input_fail);
			$wg__input_fail || _resume_branch($scope2_id);
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:4"), "__tests__/template.marko_1_p#0:8/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		input_fail: input.fail,
		p,
		resolve,
		"ClosureScopes:input_label/10": $wi__input_label && $input_label__closures,
		"ClosureScopes:input_fail/11": $wi__input_fail && $input_fail__closures,
		"ClosureScopes:p/12": $p__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_fail: ["input.fail"],
		p: "4:6",
		resolve: "5:6"
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_fail", input.fail, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_fail#7/subscribers", "input_fail"));
}, 1);
