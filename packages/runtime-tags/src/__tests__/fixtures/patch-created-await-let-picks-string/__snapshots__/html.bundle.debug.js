// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content __tests__/template.marko_2_flip#4_one#5_two#6/setup!__tests__/template.marko_2;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_pick#2:8/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", input.start, (start) => {
				const $scope2_id = _scope_id();
				let flip = start;
				const one = "one";
				const two = "two";
				const pick = flip ? two : one;
				_if(() => {
					if (on) {
						const $scope3_id = _scope_id();
						_html(`<b>${_text_mark($scope3_id, "#text/0", pick)}</b>`);
						_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "8:6");
						return 0;
					}
				}, $scope2_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_3*shell"], 0, 0);
				_html(`<button>flip</button>${_el_mark($scope2_id, "#button/1")}`);
				_script($scope2_id, "__tests__/template.marko_2");
				_patch_write($scope2_id, "PatchWrite:one", one, 1);
				_patch_write($scope2_id, "PatchWrite:two", two, 1);
				!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
				_filled_guard($scope0_reason, 2) && _patch_let($scope2_id, "__tests__/template.marko_2_flip#4/fill", flip);
				_scope($scope2_id, {
					one,
					two
				}, "__tests__/template.marko", "3:4", {
					one: "5:12",
					two: "6:12"
				});
			}, 1, 0, 0, 0, $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:4/setup");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:4/setup", "input_start");
	_scope($scope0_id, {
		input_start: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.start,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		on: "1:8"
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2));
}, 1);
