// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0; ;<input name=plain>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_plain = _client_guard($scope0_reason, 2), $wg__input_plain = _write_guard($scope0_reason, 2), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_plain__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.as || "form", {
		method: "POST",
		action: "/save"
	}, 1, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<input${_attr_input_value($scope1_id, "#input/0", input.plain, 0, 1, $scope0_reason, 2)} name=plain>${_el_mark($scope1_id, "#input/0", $wg__input_plain)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_plain#1", $cg__input_plain);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_plain__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:4"), $cg__input_plain && "__tests__/template.marko/subscribe/input_plain#1", $wg__input_plain);
		$wg__input_plain || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_plain", input.plain) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_plain#2", "input_plain"), { input_plain: input.plain })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_plain: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.plain,
		"ClosureScopes:input_plain/5": _write_if($scope0_reason, 2) && $input_plain__closures
	}, "__tests__/template.marko", 0, { input_plain: ["input.plain"] }) || _filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_plain", input.plain, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_plain#2", "input_plain");
}, 1);
