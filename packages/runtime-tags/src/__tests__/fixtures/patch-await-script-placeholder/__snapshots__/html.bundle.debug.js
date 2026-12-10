// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<span id=v> </span>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.promise, (value) => {
			const $scope3_id = _scope_id(), $fg__input_promise = _filled_guard($scope0_reason, 0);
			$fg__input_promise && _patch_write($scope3_id, "PatchMarkedWrite:value", value, !_server_guard($scope0_reason, 0));
			_html(`<span id=v>${_text_mark($scope3_id, "#text/0", value, $wg__input_promise, $scope0_reason, 0)}</span>`);
			_script($scope3_id, "__tests__/template.marko_3_value#2", $wg__input_promise, $fg__input_promise);
			_scope($scope3_id, { value }, "__tests__/template.marko", "4:6", { value: "4:12" });
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_promise#0:3/subscribe", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), _client_guard($scope0_reason, 0) && "__tests__/template.marko_1_input_promise#0:3/subscribe", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko_2*content");
	_html("</main>");
	_scope($scope0_id, { "ClosureScopes:input_promise/4": $wi__input_promise && $input_promise__closures }, "__tests__/template.marko", 0);
}, 1);
