// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_out#1:8/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $sg__input_a = _server_guard($scope0_reason, 3), $fg__input_o = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 0), $fg__input_b = _filled_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 3);
			let obj = input.o;
			const m = obj.k + input.b;
			const a = input.a + "";
			$fg__input_a && _patch_write($scope1_id, "PatchMarkedWrite:a", a, !$sg__input_a);
			const out = m + a;
			_if(() => {
				if (on) {
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "#text/0", out)}</b>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:4");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchWrite:k", obj.k, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:6/setup");
			_patch_render($scope1_id, "__tests__/template.marko_1_input_b#0:5_k#3/setup", _filled_guard($scope0_reason, 2) && "^input_b");
			_patch_render($scope1_id, "__tests__/template.marko_1_m#5_a#6/setup", $fg__input_a && "a");
			_scope($scope1_id, {
				k: _write_if($scope0_reason, 2) && obj.k,
				m: _write_if($scope0_reason, 3) && m,
				a,
				_: _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "2:2", {
				k: "4:12",
				m: "5:10",
				a: "6:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_b#0:5/setup", "input_b");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:6/setup", "input_a");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.o,
		input_b: input.b,
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_b: ["input.b"],
		input_a: ["input.a"],
		on: "1:8"
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 1)), $fg__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a));
}, 1);
