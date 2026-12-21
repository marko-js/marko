// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1;D ;<i> </i>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<u> </u>",
	"__tests__/template.marko/shell#5": "__tests__/template.marko/shell#5 __tests__/template.marko/setup/flip+one+two#8!__tests__/template.marko/effect#0;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko/shell#9": "__tests__/template.marko/shell#9 __tests__/template.marko/setup/pick#10;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_start = _write_guard($scope0_reason, 0), $cg__input_start = _client_guard($scope0_reason, 0), $wi__input_start = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (globalThis.__PICK_BRANCH_MOVED__) {
			const $scope1_id = _scope_id();
			_html(`<i>${_text_mark($scope1_id, "#text/0", input.start, $wg__input_start, $scope0_reason, 0)}</i>`);
			$cg__input_start && _patch_render($scope1_id, "__tests__/template.marko/setup/input_start#2");
			_scope($scope1_id, { _: $wi__input_start && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<u>${_text_mark($scope2_id, "#text/0", input.start, $wg__input_start, $scope0_reason, 0)}</u>`);
			$cg__input_start && _patch_render($scope2_id, "__tests__/template.marko/setup/input_start#4");
			_scope($scope2_id, { _: $wi__input_start && _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#1", "__tests__/template.marko/shell#3"], 0, 0);
	const on = true;
	_if(() => {
		if (input.show) {
			const $scope3_id = _scope_id();
			let flip = input.start;
			const one = "one";
			const two = "two";
			const pick = flip ? two : one;
			_if(() => {
				if (on) {
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "#text/0", pick)}</b>`);
					_scope($scope4_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "13:4");
					return 0;
				}
			}, $scope3_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#9"], 0, 0);
			_html(`<button>flip</button>${_el_mark($scope3_id, "#button/1")}`);
			_script($scope3_id, "__tests__/template.marko/effect#0");
			_patch_write($scope3_id, "PatchWrite:one", one, 1);
			_patch_write($scope3_id, "PatchWrite:two", two, 1);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
			$cg__input_start && _patch_render($scope3_id, "__tests__/template.marko/setup/input_start#7");
			_filled_guard($scope0_reason, 0) && _patch_let($scope3_id, "__tests__/template.marko/fill/flip#6", flip);
			_scope($scope3_id, {
				one,
				two,
				_: $wi__input_start && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "8:2", {
				one: "10:10",
				two: "11:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_start#7", "input_start");
	_scope($scope0_id, {
		input_start: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 0)) && input.start,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		on: "7:8"
	}) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 0));
}, 1);
