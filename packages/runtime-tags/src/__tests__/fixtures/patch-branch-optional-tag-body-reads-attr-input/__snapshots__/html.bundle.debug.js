// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;D ;<span> </span>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 8), $wg__input_a = _write_guard($scope0_reason, 8), $wi__input_show__OR__input_wrap__OR__input_a__OR__input_b = _write_if($scope0_reason, 5), $ui__input_wrap__OR__input_a__OR__input_b = _unfilled_if($scope0_reason, 4), $ui__input_show__OR__input_a__OR__input_b = _unfilled_if($scope0_reason, 3), $ui__input_show__OR__input_wrap__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_wrap__OR__input_a = _unfilled_if($scope0_reason, 1), $fg__input_wrap = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 6), $fg__input_a = _filled_guard($scope0_reason, 8), $fg__input_b = _filled_guard($scope0_reason, 9);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= new Set();
			_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 4) ? 0 : input.wrap ? "aside" : null, { title: input.a + input.b }, 1, _content("__tests__/template.marko/content#0", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<span>${_text_mark($scope2_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 8)}</span>`);
				$cg__input_a && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_a#1");
				_subscribe(_unfilled_if($scope0_reason, 8) && $input_a__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_wrap__OR__input_a__OR__input_b && _scope_with_id($scope1_id) }, "__tests__/template.marko", "2:6"), $cg__input_a && "__tests__/template.marko/subscribe/input_a#1", $wg__input_a);
				$wg__input_a || _resume_branch($scope2_id);
			}, $scope1_id, 0), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
			_patch_render($scope1_id, "__tests__/template.marko/setup/input_wrap+input_a+input_b#6", ((_filled_guard($scope0_reason, 7) ? " ^input_wrap" : "") + (_filled_guard($scope0_reason, 8) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 9) ? " ^input_b" : "")).slice(1), $scope0_reason, 4);
			$wi__input_show__OR__input_wrap__OR__input_a__OR__input_b && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 6), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 6);
	$fg__input_wrap && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_wrap#3", "input_wrap");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#4", "input_a");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_b#5", "input_b");
	_scope($scope0_id, {
		input_wrap: _write_if($scope0_reason, 3) && ($ui__input_show__OR__input_a__OR__input_b || $ui__input_wrap__OR__input_a__OR__input_b) && input.wrap,
		input_a: _write_if($scope0_reason, 2) && ($ui__input_show__OR__input_wrap__OR__input_b || $ui__input_wrap__OR__input_a__OR__input_b || _unfilled_if($scope0_reason, 8)) && input.a,
		input_b: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_wrap__OR__input_a || $ui__input_wrap__OR__input_a__OR__input_b) && input.b,
		"ClosureScopes:input_a/8": _write_if($scope0_reason, 8) && $input_a__closures
	}, "__tests__/template.marko", 0, {
		input_wrap: ["input.wrap"],
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || ($fg__input_wrap && $ui__input_show__OR__input_a__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_wrap", input.wrap, !_server_guard($scope0_reason, 7)), $fg__input_a && $ui__input_show__OR__input_wrap__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 8)) && ($cg__input_show || _client_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_a#7", "input_a"), $fg__input_b && $ui__input_show__OR__input_wrap__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 9)));
}, 1);
