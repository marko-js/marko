// template.marko
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D ;<p> </p>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/1", "__tests__/template.marko_3*content"], "__tests__/template.marko_1_p#0:8/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $input_fail__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.fail ? boom("x") : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_fail#0:7/subscribe", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2"), $cg__input_fail && "__tests__/template.marko_2_input_fail#0:7/subscribe", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $ui__input_label = _unfilled_if($scope0_reason, 1);
		const $catch_content__v__closures = new Set();
		const v = input.label + "?";
		_html(`<i>${_text_mark($scope1_id, "#text/0", v, $wg__input_label, $scope0_reason, 1)}</i>`);
		_await($scope1_id, "#text/1", p, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", v, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope3_id, "#text/1", x, 2)}</b>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_v#1:2/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $catch_content__v__closures, _scope($scope3_id, {}, "__tests__/template.marko", "13:6"), $cg__input_label && "__tests__/template.marko_3_v#1:2/subscribe");
		}, 1, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:6/subscribe", $cg__input_label);
		_subscribe($p__closures, _subscribe($ui__input_label && $input_label__closures, _scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:v/13": $wi__input_label && $ui__input_label && $catch_content__v__closures
		}, "__tests__/template.marko", "10:4"), $cg__input_label && "__tests__/template.marko_1_input_label#0:6/subscribe", $wg__input_label), "__tests__/template.marko_1_p#0:8/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_label: input.label,
		p,
		resolve,
		"ClosureScopes:input_label/10": $wi__input_label && $input_label__closures,
		"ClosureScopes:p/12": $p__closures,
		"ClosureScopes:input_fail/11": $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "4:6",
		resolve: "5:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#6/subscribers", "input_label");
}, 1);
