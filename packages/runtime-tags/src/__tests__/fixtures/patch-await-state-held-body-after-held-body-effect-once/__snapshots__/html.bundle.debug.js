// template.marko
const $template = "<button class=open>pend</button><button class=settle-a>settle a</button><button class=settle-b>settle b</button><!><!><!>";
const $walks = " b b b%b%c";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_1*content"
], [
	"PatchTryBody:#text/4",
	"__tests__/template.marko_6*content",
	"__tests__/template.marko_4*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D ;<p> </p>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D%c%;<b><!>:<!></b>",
	"__tests__/template.marko_4*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"], "__tests__/template.marko_4_pb#0:12/subscribe"]]],
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<p> </p>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<i><!>:<!></i>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_pa#0:11/subscribe"]]],
	"__tests__/template.marko": [$setup, "; b b b%b%;<button class=open>pend</button><button class=settle-a>settle a</button><button class=settle-b>settle b</button><!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_failA = _client_guard($scope0_reason, 2), $wg__input_failA = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 1), $cg__input_failB = _client_guard($scope0_reason, 3), $wg__input_failB = _write_guard($scope0_reason, 3), $fg__input_promise = _filled_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1), $wi__input_failA = _write_if($scope0_reason, 2), $wi__input_failB = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $pa__closures = new Set();
	const $input_failA__closures = new Set();
	const $pb__closures = new Set();
	const $input_failB__closures = new Set();
	let pa = input.promise;
	let pb = input.promise;
	let resolveA = void 0;
	let resolveB = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolveA)} class=settle-a>settle a</button>${_el_mark($scope0_id, "#button/1")}<button${_attr("disabled", !resolveB)} class=settle-b>settle b</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "#text/0", input.failA ? boom("a") : "ok", $wg__input_failA, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_failA#0:9/subscribe", $cg__input_failA);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_failA__closures, _scope($scope3_id, { _: $wi__input_failA && _scope_with_id($scope0_id) }, "__tests__/template.marko", "14:2"), $cg__input_failA && "__tests__/template.marko_3_input_failA#0:9/subscribe", $wg__input_failA);
		$wg__input_failA || _resume_branch($scope3_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", pa, (x) => {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope2_id, "#text/1", x, 2)}</i>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:8/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "17:6"), $cg__input_label && "__tests__/template.marko_2_input_label#0:8/subscribe");
		}, 1, 1);
		_subscribe($pa__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "16:4"), "__tests__/template.marko_1_pa#0:11/subscribe", 0);
		_resume_branch($scope1_id);
	}, 0, "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/4", () => {
		const $scope6_reason = _scope_reason();
		const $scope6_id = _scope_id();
		_html(`<p>${_text_mark($scope6_id, "#text/0", input.failB ? boom("b") : "ok", $wg__input_failB, $scope0_reason, 3)}</p>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope6_id, "__tests__/template.marko_6_input_failB#0:10/subscribe", $cg__input_failB);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_failB__closures, _scope($scope6_id, { _: $wi__input_failB && _scope_with_id($scope0_id) }, "__tests__/template.marko", "22:2"), $cg__input_failB && "__tests__/template.marko_6_input_failB#0:10/subscribe", $wg__input_failB);
		$wg__input_failB || _resume_branch($scope6_id);
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_await($scope4_id, "#text/0", pb, (y) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 1)}:${_text_mark($scope5_id, "#text/1", y, 2)}</b>`);
			_script($scope5_id, "__tests__/template.marko_5_input_label#0:8", 1, _filled_guard($scope0_reason, 1));
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "__tests__/template.marko_5_input_label#0:8/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope5_id, { "ClosureSignalIndex:input_label/15": $wi__input_label && 1 }, "__tests__/template.marko", "25:6"), $cg__input_label && "__tests__/template.marko_5_input_label#0:8/subscribe");
		}, 1, 1);
		_subscribe($pb__closures, _scope($scope4_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "24:4"), "__tests__/template.marko_4_pb#0:12/subscribe", 0);
		_resume_branch($scope4_id);
	}, 0, "__tests__/template.marko_4*content");
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_promise && _patch_let($scope0_id, "__tests__/template.marko_0_pa#11/fill", pa);
	$fg__input_promise && _patch_let($scope0_id, "__tests__/template.marko_0_pb#12/fill", pb);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolveA#13/fill", resolveA);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolveB#14/fill", resolveB);
	_scope($scope0_id, {
		input_label: input.label,
		pa,
		pb,
		resolveA,
		resolveB,
		"ClosureScopes:input_label/15": $wi__input_label && $input_label__closures,
		"ClosureScopes:pa/18": $pa__closures,
		"ClosureScopes:input_failA/16": $wi__input_failA && _unfilled_if($scope0_reason, 2) && $input_failA__closures,
		"ClosureScopes:pb/19": $pb__closures,
		"ClosureScopes:input_failB/17": $wi__input_failB && _unfilled_if($scope0_reason, 3) && $input_failB__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		pa: "4:6",
		pb: "5:6",
		resolveA: "6:6",
		resolveB: "7:6"
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#8/subscribers", "input_label");
}, 1);
