// template.marko
const $template = "<button>fail</button><!><b> </b><!><!>";
const $walks = " b%bD l%c";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_4*content"
], [
	"PatchTryBody:#text/3",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_5*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_6*content": "__tests__/template.marko_6*content;D ;<s> </s>",
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_6*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;D%c%;<p><!>:<!></p>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"], "__tests__/template.marko_1_p#0:8/subscribe"]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; b%bD l%;<button>fail</button><!><b> </b><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	const $p__closures = new Set();
	const $input_promise__closures = new Set();
	let p = input.promise;
	_html(`<button>fail</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", p, (x) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", x)}:${_text_mark($scope2_id, "#text/1", input.label, $wg__input_label * 2, $scope0_reason, 1)}</p>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_label#0:7/subscribe", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {}, "__tests__/template.marko", "9:4"), $cg__input_label && "__tests__/template.marko_2_input_label#0:7/subscribe");
		}, 1, 1, 1);
		_subscribe($p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), "__tests__/template.marko_1_p#0:8/subscribe", 0);
		_resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>caught</em>");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_1*content");
	_html(`<b>${_text_mark($scope0_id, "#text/2", input.label, $wg__input_label, $scope0_reason, 1)}</b>`);
	_try($scope0_id, "#text/3", () => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_await($scope3_id, "#text/0", input.promise, (x) => {
			const $scope6_id = _scope_id();
			_html(`<s>${_text_mark($scope6_id, "#text/0", x, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</s>`);
			_scope($scope6_id, {}, "__tests__/template.marko", "18:4");
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_promise#0:6/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "14:2"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_3_input_promise#0:6/subscribe", 0);
		$wi__input_promise && _resume_branch($scope3_id);
	}, void 0, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<i>server caught</i>");
	}, 0, "__tests__/template.marko_5*content", "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_scope($scope0_id, {
		"ClosureScopes:input_label/10": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		"ClosureScopes:p/11": $p__closures,
		"ClosureScopes:input_promise/9": $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures
	}, "__tests__/template.marko", 0);
}, 1);
