// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_3*content"
]]];
_shells({
	"__tests__/template.marko_5*content": "__tests__/template.marko_5*content;D ;<strong> </strong>",
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_5*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_1*content": [[[[
		"PatchTryBody:#text/1",
		"__tests__/template.marko_2*content",
		"__tests__/template.marko_4*content"
	]]], ";D l%;<em> </em><!><!>"],
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 1), $ui__input_promise = _unfilled_if($scope0_reason, 1), $cg__input = _client_guard($scope0_reason, 0), $wg__input = _write_guard($scope0_reason, 0), $wi__input = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	const $input__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		const checked = input.check();
		_html(`<em>${_text_mark($scope1_id, "#text/0", checked, $wg__input, $scope0_reason, 0)}</em>`);
		_try($scope1_id, "#text/1", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", input.promise, (value) => {
				const $scope5_id = _scope_id();
				_html(`<strong>${_text_mark($scope5_id, "#text/0", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</strong>`);
				_scope($scope5_id, {}, "__tests__/template.marko", "6:8");
			}, 1, 0, 1, 0, $scope0_reason, 1);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_promise#0:3/subscribe", 1);
			$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:6"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_2_input_promise#0:3/subscribe", 0);
			$wi__input_promise && _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("<span>inner</span>");
		}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_2*content");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input#0:2/subscribe", $cg__input);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input__closures, _scope($scope1_id, { _: $wi__input && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input && "__tests__/template.marko_1_input#0:2/subscribe", $wg__input);
		$wg__input || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<span>${_text_mark($scope3_id, "#text/0", err.message, 1, 4, 0)}</span>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "11:6");
	}, 0, "__tests__/template.marko_3*content", "__tests__/template.marko_1*content");
	_html("</main>");
	_scope($scope0_id, {
		"ClosureScopes:input_promise/5": $wi__input_promise && $ui__input_promise && $input_promise__closures,
		"ClosureScopes:input/4": $wi__input && (_unfilled_if($scope0_reason, 0) || $ui__input_promise) && $input__closures
	}, "__tests__/template.marko", 0);
}, 1);
