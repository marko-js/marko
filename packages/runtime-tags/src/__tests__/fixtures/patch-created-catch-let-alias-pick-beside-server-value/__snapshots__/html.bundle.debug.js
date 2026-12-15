// tags/pick-panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"PatchTryBody:#text/0",
	"__tests__/tags/pick-panel.marko_2*content",
	"__tests__/tags/pick-panel.marko_1*content"
]]];
_shells({
	"__tests__/tags/pick-panel.marko_2*content": "__tests__/tags/pick-panel.marko_2*content;D ;<p> </p>",
	"__tests__/tags/pick-panel.marko_1*content": "__tests__/tags/pick-panel.marko_1*content !__tests__/tags/pick-panel.marko_1",
	"__tests__/tags/pick-panel.marko": [$setup$1, ";b%;<!><!><!>"],
	"__tests__/tags/pick-panel.marko_3*shell": "__tests__/tags/pick-panel.marko_3*shell __tests__/tags/pick-panel.marko_3_out#1:8/setup;D ;<b> </b>"
});
var pick_panel_default = _template("__tests__/tags/pick-panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_o = _client_guard($scope0_reason, 0), $cg__input_a = _client_guard($scope0_reason, 1), $cg__input_error = _client_guard($scope0_reason, 2), $wg__input_error = _write_guard($scope0_reason, 2), $sg__input_a = _server_guard($scope0_reason, 1), $wi__input_a = _write_if($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_o__closures = new Set();
	const $input_a__closures = new Set();
	const $input_error__closures = new Set();
	const on = true;
	_try($scope0_id, "#text/0", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "#text/0", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "__tests__/tags/pick-panel.marko_2_input_error#0:5/subscribe", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }, "__tests__/tags/pick-panel.marko", "5:2"), $cg__input_error && "__tests__/tags/pick-panel.marko_2_input_error#0:5/subscribe", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 1);
		let obj = input.o;
		const m = obj.v ? obj.k : "x";
		const a = input.a + "";
		$fg__input_a && _patch_write($scope1_id, "PatchMarkedWrite:a", a, !$sg__input_a);
		const out = m + a;
		_if(() => {
			if (on) {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", out)}</b>`);
				_scope($scope3_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/pick-panel.marko", "13:6");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/tags/pick-panel.marko_3*shell"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/tags/pick-panel.marko_1");
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchWrite:m", m, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/pick-panel.marko_1_input_o#0:3/subscribe", $cg__input_o);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/tags/pick-panel.marko_1_input_a#0:4/subscribe", $cg__input_a);
		_patch_render($scope1_id, "__tests__/tags/pick-panel.marko_1_m#5_a#6/setup", $fg__input_a && "a");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_a__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_o__closures, _scope($scope1_id, {
			m: $wi__input_a && m,
			a,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/pick-panel.marko", "7:4", {
			m: "10:12",
			a: "11:12"
		}), $cg__input_o && "__tests__/tags/pick-panel.marko_1_input_o#0:3/subscribe"), $cg__input_a && "__tests__/tags/pick-panel.marko_1_input_a#0:4/subscribe");
	}, 0, "__tests__/tags/pick-panel.marko_1*content", "__tests__/tags/pick-panel.marko_2*content");
	_patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, {
		input_o: input.o,
		input_a: input.a,
		on,
		"ClosureScopes:input_o/7": _write_if($scope0_reason, 0) && $input_o__closures,
		"ClosureScopes:input_a/8": $wi__input_a && $input_a__closures,
		"ClosureScopes:input_error/9": $wi__input_error && _unfilled_if($scope0_reason, 2) && $input_error__closures
	}, "__tests__/tags/pick-panel.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"],
		on: "4:8"
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/pick-panel.marko_0_input_o#3/subscribers", "input_o"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a) && _patch_subscribers($scope0_id, "__tests__/tags/pick-panel.marko_0_input_a#4/subscribers", "input_a"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `D/${_w0}&l`)("b%c")};${((_w0) => `<main>${_w0}</main>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	pick_panel_default({
		error: input.error,
		a: input.a,
		o: input.o
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
