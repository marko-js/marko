// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !;b%;<!><!><!>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 __tests__/template.marko/setup/x+f#8;D ;<p> </p>"
});
function $f(v) {
	return v;
}
_resume("__tests__/template.marko/fn/$f#0", $f);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_w = _client_guard($scope0_reason, 3), $cg__input_inner = _client_guard($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $sg__input_w = _server_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_v = _filled_guard($scope0_reason, 1), $fg__input_inner = _filled_guard($scope0_reason, 2), $wi__input_w = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	let $input_w__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_w__closures ||= new Set();
			let x = input.v;
			const f = $f;
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					let y = f(x);
					_html(`<p>${_text_mark($scope2_id, "#text/0", y + input.w)}</p>`);
					_unfilled_if($scope0_reason, 3) && ($cg__input_w || $cg__input_show || $cg__input_inner) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_w#1");
					_patch_render($scope2_id, "__tests__/template.marko/setup/input_w+y#9", _filled_guard($scope0_reason, 3) && "^^input_w");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_w__closures, _scope($scope2_id, {
						y: $wi__input_w && y,
						_: _scope_with_id($scope1_id)
					}, "__tests__/template.marko", "4:4", { y: "5:10" }), $cg__input_w && "__tests__/template.marko/subscribe/input_w#1");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 2);
			_patch_write($scope1_id, "PatchWrite:f", f, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_v#4");
			$cg__input_inner && _patch_render($scope1_id, "__tests__/template.marko/setup/input_inner#5");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "__tests__/template.marko/fill/x#3", x);
			_scope($scope1_id, {
				x: _write_if($scope0_reason, 2) && x,
				f,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				x: "2:8",
				f: "3:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	$fg__input_v && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_v#4", "input_v");
	$fg__input_inner && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_inner#5", "input_inner");
	_scope($scope0_id, {
		input_v: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.v,
		input_inner: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.inner,
		input_w: (!$sg__input_w || $ui__input_show || $input_w__closures) && input.w,
		"ClosureScopes:input_w/9": $wi__input_w && $input_w__closures
	}, "__tests__/template.marko", 0, {
		input_v: ["input.v"],
		input_inner: ["input.inner"],
		input_w: ["input.w"]
	}) || ($fg__input_v && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_v", input.v, !_server_guard($scope0_reason, 1)), $fg__input_inner && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_inner", input.inner, !_server_guard($scope0_reason, 2)), _filled_guard($scope0_reason, 3) && (!$sg__input_w || $ui__input_show || $input_w__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_w", input.w, !$sg__input_w) && ($cg__input_show || $cg__input_inner) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_w#7", "input_w"));
}, 1);
