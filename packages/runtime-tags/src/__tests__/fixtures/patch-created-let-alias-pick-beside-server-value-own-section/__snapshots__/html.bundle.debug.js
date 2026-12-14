// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1;D l ;<b> </b><button>flip</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $sg__input_a = _server_guard($scope0_reason, 3), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			let obj = input.o;
			const m = obj.v ? obj.k : "x";
			const a = input.a + "";
			$fg__input_a && _patch_write($scope1_id, "PatchMarkedWrite:a", a, !$sg__input_a);
			const out = m + a;
			_html(`<b>${_text_mark($scope1_id, "#text/0", out)}</b><button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_filled_guard($scope0_reason, 2) && _patch_write($scope1_id, "PatchWrite:m", m, 1);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:5/setup");
			_patch_render($scope1_id, "__tests__/template.marko_1_m#5_a#6/setup", $fg__input_a && "a");
			_scope($scope1_id, {
				m: _write_if($scope0_reason, 3) && m,
				a,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				m: "4:10",
				a: "5:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:5/setup", "input_a");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"]
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a));
}, 1);
