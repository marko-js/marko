// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!><!>";
const $walks = " b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
], [
	"PatchTryBody:#text/3",
	"__tests__/template.marko_5*content",
	"__tests__/template.marko_4*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<p> </p>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<i><!>:<!></i>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:10/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b%b%;<button class=open>pend</button><button class=settle>settle</button><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_failA = _write_guard($scope0_reason, 0), $cg__input_failA = _client_guard($scope0_reason, 3), $wg__input_label = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 2), $cg__input_failB = _client_guard($scope0_reason, 4), $wg__input_failB = _write_guard($scope0_reason, 4), $ui__input_label__OR__input_failA = _unfilled_if($scope0_reason, 0), $wi__input_failB = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $input_failA__closures = new Set();
	const $input_failB__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.failA ? boom("a") : input.label, $wg__input_label__OR__input_failA, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_label#0:7/subscribe");
		_unfilled_if($scope0_reason, 3) && $cg__input_failA && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_failA#0:8/subscribe");
		_patch_render($scope3_id, "__tests__/template.marko_3_input_label#0:7_input_failA#0:8/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_label" : "") + (_filled_guard($scope0_reason, 3) ? " ^input_failA" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_failA__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/12": $wi__input_label && 1
		}, "__tests__/template.marko", "8:2"), $cg__input_label && "__tests__/template.marko_3_input_label#0:7/subscribe", $wg__input_label__OR__input_failA), $cg__input_failA && "__tests__/template.marko_3_input_failA#0:8/subscribe", $wg__input_label__OR__input_failA);
		$wg__input_label__OR__input_failA || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}:${_text_mark($scope2_id, "#text/1", x, 2)}</i>`);
			_script($scope2_id, "__tests__/template.marko_2_input_label#0:7", 1, _filled_guard($scope0_reason, 2));
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:7/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "11:6"), $cg__input_label && "__tests__/template.marko_2_input_label#0:7/subscribe");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "10:4"), "__tests__/template.marko_1_p#0:10/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/3", () => {
		const $scope5_reason = _scope_reason();
		const $scope5_id = _scope_id();
		_html(`<p>${_text_mark($scope5_id, "#text/0", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 4)}</p>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_failB#0:9/subscribe", $cg__input_failB);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_failB__closures, _scope($scope5_id, { _: $wi__input_failB && _scope_with_id($scope0_id) }, "__tests__/template.marko", "19:2"), $cg__input_failB && "__tests__/template.marko_5_input_failB#0:9/subscribe", $wg__input_failB);
		$wg__input_failB || _resume_branch($scope5_id);
	}, void 0, (err) => {
		const $scope4_reason = _scope_reason();
		const $scope4_id = _scope_id();
		_html(`<b>${_text_mark($scope4_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 2)}</b>`);
		_script($scope4_id, "__tests__/template.marko_4_input_label#0:7", $wg__input_label, _filled_guard($scope0_reason, 2));
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope4_id, "__tests__/template.marko_4_input_label#0:7/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope4_id, {
			_: _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_label/12": $wi__input_label && 2
		}, "__tests__/template.marko", "21:4"), $cg__input_label && "__tests__/template.marko_4_input_label#0:7/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope4_id);
	}, 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#10/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#11/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		input_failA: $wi__input_label && $ui__input_label__OR__input_failA && input.failA,
		p,
		resolve,
		"ClosureScopes:input_label/12": $wi__input_label && $input_label__closures,
		"ClosureScopes:p/15": $p__closures,
		"ClosureScopes:input_failA/13": _write_if($scope0_reason, 3) && $ui__input_label__OR__input_failA && $input_failA__closures,
		"ClosureScopes:input_failB/14": $wi__input_failB && _unfilled_if($scope0_reason, 4) && $input_failB__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_failA: ["input.failA"],
		p: "4:6",
		resolve: "5:6"
	}) || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#7/subscribers", "input_label"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_failA", input.failA, !_server_guard($scope0_reason, 3)));
}, 1);
