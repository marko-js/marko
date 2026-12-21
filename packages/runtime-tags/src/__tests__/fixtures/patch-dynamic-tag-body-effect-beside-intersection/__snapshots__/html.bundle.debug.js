// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#2",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 3), $cg__input_b = _client_guard($scope0_reason, 4), $ui__input_tag__OR__input_a = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_a__closures = new Set();
	const $input_b__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.tag, {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
		const $scope1_reason = _scope_reason();
		let n = 0;
		_html(`<button>${_text_mark($scope1_id, "#text/1", input.a + n)}</button>${_el_mark($scope1_id, "#button/0")}<p>${_text_mark($scope1_id, "#text/2", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
		_script($scope1_id, "__tests__/template.marko/effect/input_a#1", 1, $fg__input_a);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_a#3", $cg__input_a);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_b#4");
		_patch_render($scope1_id, "__tests__/template.marko/setup/input_a+input_b#8", (($fg__input_a ? " ^input_a" : "") + (_filled_guard($scope0_reason, 4) ? " ^input_b" : "")).slice(1), $scope0_reason, 1);
		!$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko/setup/input_a+n#9", $fg__input_a && "^input_a");
		_patch_let($scope1_id, "__tests__/template.marko/fill/n#5", n);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_b__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_a__closures, _scope($scope1_id, {
			n,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "1:4", { n: "2:8" }), $cg__input_a && "__tests__/template.marko/subscribe/input_a#3"), $cg__input_b && "__tests__/template.marko/subscribe/input_b#4");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_b#7", "input_b"), { input_b: input.b })]), 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
	_scope($scope0_id, {
		input_a: input.a,
		input_b: _write_if($scope0_reason, 0) && ($ui__input_tag__OR__input_a || _unfilled_if($scope0_reason, 1)) && input.b,
		"ClosureScopes:input_a/6": _write_if($scope0_reason, 3) && $input_a__closures,
		"ClosureScopes:input_b/7": _write_if($scope0_reason, 4) && $input_b__closures
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"]
	}) || (_filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_a#6", "input_a"), _filled_guard($scope0_reason, 4) && $ui__input_tag__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_b#7", "input_b"));
}, 1);
