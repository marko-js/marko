// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_Y#1:6/setup __tests__/template.marko_2_Z#1:7/setup;D lD ;<b> </b><i> </i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let flip = input.start;
			let other = input.o;
			const x = flip ? "X" : "x";
			const Y = x + other;
			const Z = x + flip;
			_if(() => {
				if (on) {
					const $scope2_id = _scope_id();
					_html(`<b>${_text_mark($scope2_id, "#text/0", Y)}</b><i>${_text_mark($scope2_id, "#text/1", Z)}</i>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "9:4");
					return 0;
				}
			}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:5/setup");
			_filled_guard($scope0_reason, 2) && _patch_let($scope1_id, "__tests__/template.marko_1_flip#2/fill", flip);
			_filled_guard($scope0_reason, 3) && _patch_let($scope1_id, "__tests__/template.marko_1_other#3/fill", other);
			_scope($scope1_id, {
				other,
				x,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "2:2", {
				other: "4:8",
				x: "5:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:4/setup", "input_start");
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:5/setup", "input_o");
	_scope($scope0_id, {
		input_start: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.o,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		input_o: ["input.o"],
		on: "1:8"
	}) || ($fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2)), $fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 3)));
}, 1);
