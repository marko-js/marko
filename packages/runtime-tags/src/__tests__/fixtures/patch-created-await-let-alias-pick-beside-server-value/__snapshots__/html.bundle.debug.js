// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content !__tests__/template.marko_2;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_out#2:10/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $ui__input_a = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_o = _filled_guard($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	let $input_a__closures;
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_a__closures ||= new Set();
			_await($scope1_id, "#text/0", input.o, (o) => {
				const $scope2_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4);
				let obj = o;
				const m = obj.v ? obj.k : "x";
				const a = input.a + "";
				$fg__input_a && _patch_write($scope2_id, "PatchMarkedWrite:a", a, !$sg__input_a);
				const out = m + a;
				_if(() => {
					if (on) {
						const $scope3_id = _scope_id();
						_html(`<b>${_text_mark($scope3_id, "#text/0", out)}</b>`);
						_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "9:6");
						return 0;
					}
				}, $scope2_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_3*shell"], 0, 0);
				_html(`<button>flip</button>${_el_mark($scope2_id, "#button/1")}`);
				_script($scope2_id, "__tests__/template.marko_2");
				_filled_guard($scope0_reason, 3) && _patch_write($scope2_id, "PatchWrite:m", m, 1);
				!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
				_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_a#0:5/subscribe", $cg__input_a);
				_patch_render($scope2_id, "__tests__/template.marko_2_m#7_a#8/setup", $fg__input_a && "a");
				_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope2_id, {
					m: $wi__input_a && m,
					a
				}, "__tests__/template.marko", "3:4", {
					m: "6:12",
					a: "7:12"
				}), $cg__input_a && "__tests__/template.marko_2_input_a#0:5/subscribe");
			}, 1, 0, 0, 0, $scope0_reason, 3);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_write_if($scope0_reason, 1) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		input_a: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		on: $ui__input_show && on,
		"ClosureScopes:input_a/8": $wi__input_a && ($ui__input_a || $ui__input_show) && $input_a__closures
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"],
		on: "1:8"
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_a#5/subscribers", "input_a"));
}, 1);
