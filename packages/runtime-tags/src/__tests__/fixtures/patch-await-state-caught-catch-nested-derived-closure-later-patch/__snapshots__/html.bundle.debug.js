// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>";
const $walks = " b b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<u> </u>",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": [[[
		[
			"PatchTryBody:#text/2",
			"__tests__/template.marko_4*content",
			"__tests__/template.marko_6*content"
		],
		["PatchAwaitBody:#text/3", "__tests__/template.marko_5*content"],
		"__tests__/template.marko_2_p2#0:10/subscribe"
	]], ";D%c%l%b%;<i><!>:<!></i><!><!><!>"],
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:9/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b b%;<button class=open>pend</button><button class=settle>settle</button><button class=settle2>settle inner</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $sg__input_label = _server_guard($scope0_reason, 1), $fg__input_promise = _filled_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $p2__closures = new Set();
	const $input_fail__closures = new Set();
	let p = input.promise;
	let p2 = input.promise;
	let resolve = void 0;
	let resolve2 = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}<button${_attr("disabled", !resolve2)} class=settle2>settle inner</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_fail#0:8/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope3_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "14:2"), $cg__input_fail && "__tests__/template.marko_3_input_fail#0:8/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			const $await_content__v__closures = new Set();
			const v = input.label + "?";
			_filled_guard($scope0_reason, 1) && _patch_write($scope2_id, "PatchMarkedWrite:v", v, !$sg__input_label);
			_html(`<i>${_text_mark($scope2_id, "#text/0", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope2_id, "#text/1", x, 2)}</i>`);
			_try($scope2_id, "#text/2", () => {
				const $scope4_reason = _scope_reason();
				const $scope4_id = _scope_id();
				_html(`<u>${_text_mark($scope4_id, "#text/0", v, $wg__input_label, $scope0_reason, 1)}</u>`);
				_script($scope4_id, "__tests__/template.marko_4_v#2:6", $wg__input_label, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_v#2:6/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _scope($scope4_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "20:8"), $cg__input_label && "__tests__/template.marko_4_v#2:6/subscribe", $wg__input_label);
				$wg__input_label || _resume_branch($scope4_id);
			}, void 0, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("caught");
			}, 0, "__tests__/template.marko_6*content");
			_await($scope2_id, "#text/3", p2, (y) => {
				const $scope5_id = _scope_id();
				_html(`<b>${_text_mark($scope5_id, "#text/0", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope5_id, "#text/1", y, 2)}</b>`);
				_script($scope5_id, "__tests__/template.marko_5_v#2:6", 1, _filled_guard($scope0_reason, 1));
				_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_v#2:6/subscribe", $cg__input_label);
				_subscribe(_unfilled_if($scope0_reason, 1) && $await_content__v__closures, _scope($scope5_id, { "ClosureSignalIndex:v/17": $wi__input_label && 1 }, "__tests__/template.marko", "28:8"), $cg__input_label && "__tests__/template.marko_5_v#2:6/subscribe");
			}, 1, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:7/subscribe", $cg__input_label);
			_subscribe($p__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
				v,
				"ClosureScopes:v/17": $wi__input_label && $await_content__v__closures
			}, "__tests__/template.marko", "17:6", { v: "18:14" }), $cg__input_label && "__tests__/template.marko_2_input_label#0:7/subscribe"), "__tests__/template.marko_2_p2#0:10/subscribe");
		}, 1, 1);
		_subscribe($p2__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "16:4"), "__tests__/template.marko_1_p#0:9/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_promise && _patch_let($scope0_id, "__tests__/template.marko_0_p#9/fill", p);
	$fg__input_promise && _patch_let($scope0_id, "__tests__/template.marko_0_p2#10/fill", p2);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve2#12/fill", resolve2);
	_scope($scope0_id, {
		input_label: input.label,
		p,
		p2,
		resolve,
		resolve2,
		"ClosureScopes:input_label/13": $wi__input_label && $input_label__closures,
		"ClosureScopes:p2/16": $p__closures,
		"ClosureScopes:p/15": $p2__closures,
		"ClosureScopes:input_fail/14": $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "4:6",
		p2: "5:6",
		resolve: "6:6",
		resolve2: "7:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#7/subscribers", "input_label");
}, 1);
