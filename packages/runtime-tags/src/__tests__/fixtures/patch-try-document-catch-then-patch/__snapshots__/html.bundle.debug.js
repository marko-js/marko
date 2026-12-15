// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%b%l";
function boom() {
	throw new Error("boom");
}
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"__tests__/template.marko_2*content"
], [
	"PatchTryBody:#text/1",
	"__tests__/template.marko_3*content",
	"__tests__/template.marko_4*content"
]]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content,<aside>unchanged</aside>",
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D%b%;<em><!><!></em>",
	"__tests__/template.marko": [$setup, ";D%b%;<main><!><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_message = _client_guard($scope0_reason, 1), $wg__input_message = _write_guard($scope0_reason, 1), $wg__input_boom = _write_guard($scope0_reason, 2), $cg__input_boom = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_message__closures = new Set();
	const $input_boom__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.message, $wg__input_message, $scope0_reason, 1)}${_text_mark($scope1_id, "#text/1", input.boom ? boom() : "", $wg__input_boom * 2, $scope0_reason, 2)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_message#0:4/subscribe", $cg__input_message);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_boom#0:5/subscribe", $cg__input_boom);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_boom__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_message__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), $cg__input_message && "__tests__/template.marko_1_input_message#0:4/subscribe", $wg__input_message || $wg__input_boom), $cg__input_boom && "__tests__/template.marko_1_input_boom#0:5/subscribe", $wg__input_message || $wg__input_boom);
		$wg__input_message || $wg__input_boom || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<b>${_text_mark($scope2_id, "#text/0", err.message, 1, 4, 0)}</b>`);
		_scope($scope2_id, {}, "__tests__/template.marko", "7:6");
	}, 0, "__tests__/template.marko_2*content", "__tests__/template.marko_1*content");
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<aside>unchanged</aside>");
	}, void 0, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("unavailable");
	}, 0, "__tests__/template.marko_4*content", "__tests__/template.marko_3*content");
	_html("</main>");
	_scope($scope0_id, {
		"ClosureScopes:input_message/6": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_message__closures,
		"ClosureScopes:input_boom/7": _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 2) && $input_boom__closures
	}, "__tests__/template.marko", 0);
}, 1);
