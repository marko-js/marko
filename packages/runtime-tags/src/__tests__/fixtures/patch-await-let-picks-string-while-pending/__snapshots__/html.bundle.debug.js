// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko/shell#4",
	"",
	"__tests__/template.marko/content#3"
]]];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7 __tests__/template.marko/setup/flip+one+two#9!__tests__/template.marko/effect#2;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4; ;<section></section>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#5": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko/shell#10": "__tests__/template.marko/shell#10 __tests__/template.marko/setup/pick#11;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show__OR__input_start = _write_if($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $cg__input_show = _client_guard($scope0_reason, 1), $ui__input_start = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = new Set();
	const $input_show__closures = new Set();
	const on = true;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.start, (start) => {
					const $scope3_id = _scope_id();
					let flip = start;
					const one = "one";
					const two = "two";
					const pick = flip ? two : one;
					_if(() => {
						if (on) {
							const $scope5_id = _scope_id();
							_html(`<b>${_text_mark($scope5_id, "#text/0", pick)}</b>`);
							_scope($scope5_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "10:10");
							return 0;
						}
					}, $scope3_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#10"], 0, 0);
					_html(`<button>flip</button>${_el_mark($scope3_id, "#button/1")}`);
					_script($scope3_id, "__tests__/template.marko/effect#2");
					_patch_write($scope3_id, "PatchWrite:one", one, 1);
					_patch_write($scope3_id, "PatchWrite:two", two, 1);
					!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
					_filled_guard($scope0_reason, 2) && _patch_let($scope3_id, "__tests__/template.marko/fill/flip#8", flip);
					_scope($scope3_id, {
						one,
						two
					}, "__tests__/template.marko", "5:8", {
						one: "7:16",
						two: "8:16"
					});
				}, 1, 0, 0, $scope0_reason, 2);
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_start#1", 1);
				$wi__input_show__OR__input_start && _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), _client_guard($scope0_reason, 2) && "__tests__/template.marko/subscribe/input_start#1", 0);
				$wi__input_show__OR__input_start && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#section/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#5"], $scope0_reason, 1);
		_html(`</section>${_el_mark($scope1_id, "#section/0", $wg__input_show)}`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_show#0", $cg__input_show);
		$wi__input_show__OR__input_start && _subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_show && "__tests__/template.marko/subscribe/input_show#0", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_start && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko/content#3");
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, {
		input_start: $wi__input_show && ($ui__input_show || $ui__input_start) && input.start,
		on: $ui__input_show && on,
		"ClosureScopes:input_start/7": _write_if($scope0_reason, 2) && ($ui__input_start || $ui__input_show) && $input_start__closures,
		"ClosureScopes:input_show/6": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		on: "1:8"
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_start#6", "input_start");
}, 1);
