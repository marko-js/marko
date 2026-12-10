// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_pick#1:6/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $sg__input_b = _server_guard($scope0_reason, 5), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2), $fg__input_a2 = _filled_guard($scope0_reason, 4), $fg__input_b2 = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4), $fg__input_b = _filled_guard($scope0_reason, 5);
			let flip = input.start;
			const one = input.a;
			$fg__input_a && _patch_write($scope1_id, "PatchMarkedWrite:one", one, !$sg__input_a);
			const two = input.b;
			$fg__input_b && _patch_write($scope1_id, "PatchMarkedWrite:two", two, !$sg__input_b);
			const pick = flip ? two : one;
			_if(() => {
				if (on) {
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "#text/0", pick)}</b>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:4/setup");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:5/setup");
			_client_guard($scope0_reason, 5) && _patch_render($scope1_id, "__tests__/template.marko_1_input_b#0:6/setup");
			_patch_render($scope1_id, "__tests__/template.marko_1_flip#2_one#3_two#4/setup", (($fg__input_a ? " one" : "") + ($fg__input_b ? " two" : "")).slice(1));
			_filled_guard($scope0_reason, 3) && _patch_let($scope1_id, "__tests__/template.marko_1_flip#2/fill", flip);
			_scope($scope1_id, {
				flip: _write_if($scope0_reason, 0) && flip,
				one,
				two,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "2:2", {
				flip: "3:8",
				one: "4:10",
				two: "5:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:4/setup", "input_start");
	$fg__input_a2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:5/setup", "input_a");
	$fg__input_b2 && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_b#0:6/setup", "input_b");
	_scope($scope0_id, {
		input_start: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start,
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.a,
		input_b: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.b,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		input_a: ["input.a"],
		input_b: ["input.b"],
		on: "1:8"
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 3)), $fg__input_a2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a), $fg__input_b2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !$sg__input_b));
}, 1);
