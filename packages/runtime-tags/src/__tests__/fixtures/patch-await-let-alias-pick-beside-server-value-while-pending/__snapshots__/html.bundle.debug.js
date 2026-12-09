// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[[
	"PatchTryBody:#text/0",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_4*content"
]]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content !__tests__/template.marko_3;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content; ;<section></section>",
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"],
	"__tests__/template.marko_2*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko_5*shell": "__tests__/template.marko_5*shell __tests__/template.marko_5_out#3:10/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show__OR__input_o__OR__input_a = _write_if($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2), $ui__input_o = _unfilled_if($scope0_reason, 3), $ui__input_a = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 4), $wi__input_a = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const $input_o__closures = new Set();
	const $input_show__closures = new Set();
	const on = true;
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<section>");
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", input.o, (o) => {
					const $scope3_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 4);
					let obj = o;
					const m = obj.v ? obj.k : "x";
					const a = input.a + "";
					$fg__input_a && _patch_write($scope3_id, "PatchMarkedWrite:a", a, !$sg__input_a);
					const out = m + a;
					_if(() => {
						if (on) {
							const $scope5_id = _scope_id();
							_html(`<b>${_text_mark($scope5_id, "#text/0", out)}</b>`);
							_scope($scope5_id, { _: _scope_with_id($scope3_id) }, "__tests__/template.marko", "11:10");
							return 0;
						}
					}, $scope3_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_5*shell"], 0, 0);
					_html(`<button>flip</button>${_el_mark($scope3_id, "#button/1")}`);
					_script($scope3_id, "__tests__/template.marko_3");
					_filled_guard($scope0_reason, 3) && _patch_write($scope3_id, "PatchWrite:m", m, 1);
					!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_input_a#0:5/subscribe", $cg__input_a);
					_patch_render($scope3_id, "__tests__/template.marko_3_m#7_a#8/setup", $fg__input_a && "a");
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_a__closures, _scope($scope3_id, {
						m: $wi__input_a && m,
						a
					}, "__tests__/template.marko", "5:8", {
						m: "8:16",
						a: "9:16"
					}), $cg__input_a && "__tests__/template.marko_3_input_a#0:5/subscribe");
				}, 1, 0, 0, 0, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_o#0:4/subscribe", 1);
				$wi__input_show__OR__input_o__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 3) && $input_o__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:6"), _client_guard($scope0_reason, 3) && "__tests__/template.marko_2_input_o#0:4/subscribe", 0);
				$wi__input_show__OR__input_o__OR__input_a && _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#section/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 2);
		_html(`</section>${_el_mark($scope1_id, "#section/0", $wg__input_show)}`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_show#0:3/subscribe", $cg__input_show);
		$wi__input_show__OR__input_o__OR__input_a && _subscribe(_unfilled_if($scope0_reason, 2) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_show && "__tests__/template.marko_1_input_show#0:3/subscribe", $wg__input_show);
		$wg__input_show || $wi__input_show__OR__input_o__OR__input_a && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<em>loading</em>");
	}, void 0, "__tests__/template.marko_4*content");
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || $ui__input_o) && input.o,
		input_a: $wi__input_show && ($ui__input_show || $ui__input_a) && input.a,
		on: $ui__input_show && on,
		"ClosureScopes:input_a/9": $wi__input_a && ($ui__input_a || $ui__input_show) && $input_a__closures,
		"ClosureScopes:input_o/8": _write_if($scope0_reason, 3) && ($ui__input_o || $ui__input_show) && $input_o__closures,
		"ClosureScopes:input_show/7": $wi__input_show && $ui__input_show && $input_show__closures
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"],
		on: "1:8"
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_o#4/subscribers", "input_o"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_a#5/subscribers", "input_a"));
}, 1);
