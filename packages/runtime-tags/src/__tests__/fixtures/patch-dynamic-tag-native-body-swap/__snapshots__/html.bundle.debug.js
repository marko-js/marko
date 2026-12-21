// outer.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/outer.marko": "__tests__/outer.marko;D%;<section><!></section>" });
var outer_default = _template("__tests__/outer.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/outer.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;body <!>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_x = _client_guard($scope0_reason, 2), $wg__input_x = _write_guard($scope0_reason, 2), $ui__input_wrap = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_x__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.wrap ? outer_default : "div", {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`body ${_text_mark($scope1_id, "#text/0", input.x, $wg__input_x * 2, $scope0_reason, 2)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_x#1", $cg__input_x);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_x__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_x && "__tests__/template.marko/subscribe/input_x#1", $wg__input_x);
		$wg__input_x || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_x#2", "input_x"), { input_x: input.x })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_x: _write_if($scope0_reason, 1) && ($ui__input_wrap || _unfilled_if($scope0_reason, 2)) && input.x,
		"ClosureScopes:input_x/5": _write_if($scope0_reason, 2) && $input_x__closures
	}, "__tests__/template.marko", 0, { input_x: ["input.x"] }) || _filled_guard($scope0_reason, 2) && $ui__input_wrap && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_x#2", "input_x");
}, 1);
