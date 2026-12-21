// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#4",
	"",
	"__tests__/template.marko/content#3"
]]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<b> </b>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;b%bD ;<!><!><span> </span>",
	"__tests__/template.marko": [$setup, ";D%;<main><!></main>"],
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show__OR__input_a = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 4), $cg__input_label = _client_guard($scope0_reason, 4), $ui__input_a = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_show__closures = new Set();
	const $input_label__closures = new Set();
	_html("<main>");
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.a, (a) => {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", a, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</b>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "4:8");
				}, 1, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_a#2", 1);
				$wi__input_show__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 3) && $input_a__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), _client_guard($scope0_reason, 3) && "__tests__/template.marko/subscribe/input_a#2", 0);
				$wi__input_show__OR__input_a && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 2);
		_html(`<span>${_text_mark($scope1_id, "#text/1", input.label, $wg__input_label, $scope0_reason, 4)}</span>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_show#0", $cg__input_show);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_show && "__tests__/template.marko/subscribe/input_show#0", $wg__input_show || $wg__input_label), $cg__input_label && "__tests__/template.marko/subscribe/input_label#1", $wg__input_show || $wg__input_label);
		$wg__input_show || $wg__input_label || _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko/content#3");
	_html("</main>");
	_scope($scope0_id, {
		input_a: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		"ClosureScopes:input_a/7": _write_if($scope0_reason, 3) && ($ui__input_a || $ui__input_show) && $input_a__closures,
		"ClosureScopes:input_show/6": $wi__input_show && $ui__input_show && $input_show__closures,
		"ClosureScopes:input_label/8": _write_if($scope0_reason, 4) && _unfilled_if($scope0_reason, 4) && $input_label__closures
	}, "__tests__/template.marko", 0, { input_a: ["input.a"] }) || _filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_a#6", "input_a");
}, 1);
