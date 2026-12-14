// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<i> </i>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;D ;<u> </u>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell !__tests__/template.marko_3;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell __tests__/template.marko_4_out#3:8/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_a = _write_guard($scope0_reason, 1), $cg__input_a = _client_guard($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 1), $fg__input_a2 = _filled_guard($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_o = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__ALIAS_PICK_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 1)}</i>`);
			$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:4/setup");
			_scope($scope1_id, { _: $wi__input_a && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 1)}</u>`);
			$cg__input_a && _patch_render($scope2_id, "__tests__/template.marko_2_input_a#0:4/setup");
			_scope($scope2_id, { _: $wi__input_a && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_1*shell", "__tests__/template.marko_2*shell"], 0, 0);
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 1);
			let obj = input.o;
			const m = obj.v ? obj.k : "x";
			const a = input.a + "";
			$fg__input_a && _patch_write($scope3_id, "PatchMarkedWrite:a", a, !$sg__input_a);
			const out = m + a;
			_if(() => {
				if (on) {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", out)}</b>`);
					_scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "14:4");
					return 0;
				}
			}, $scope3_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_4*shell"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope3_id, "#button/1")}`);
			_script($scope3_id, "__tests__/template.marko_3");
			_filled_guard($scope0_reason, 3) && _patch_write($scope3_id, "PatchWrite:m", m, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
			$cg__input_a && _patch_render($scope3_id, "__tests__/template.marko_3_input_a#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope3_id, "__tests__/template.marko_3_input_o#0:6/setup");
			_patch_render($scope3_id, "__tests__/template.marko_3_m#5_a#6/setup", $fg__input_a && "a");
			_scope($scope3_id, {
				m: $wi__input_a && m,
				a,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "8:2", {
				m: "11:10",
				a: "12:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_a#0:4/setup", "input_a");
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_3_input_o#0:6/setup", "input_o");
	_scope($scope0_id, {
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.a,
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_o: ["input.o"],
		on: "7:8"
	}) || ($fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a), $fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 3)));
}, 1);
