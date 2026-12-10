// template.marko
const $AliasBox_content__walks = "b%b b";
const $AliasBox_content__template = "<!><!><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": `__tests__/template.marko_1*shell !>#childScope/0>__tests__/template.marko_2;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($AliasBox_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($AliasBox_content__template)}`,
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_out#2:11/setup;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 1), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_a = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const on = true;
	const AliasBox = { content: _content("__tests__/template.marko_2*content", ({ o, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		let obj = o;
		const m = obj.v ? obj.k : "x";
		const out = m + a;
		_if(() => {
			if (on) {
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "#text/0", out)}</b>`);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "7:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_3*shell"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope2_id, "#button/1")}`);
		_script($scope2_id, "__tests__/template.marko_2");
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "PatchWrite:m", m, 1);
		!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
		_patch_render($scope2_id, "__tests__/template.marko_2_a#5_m#9/setup", $fg__a && "a");
		_scope($scope2_id, {
			a,
			m: _write_if($scope2_reason, 1) && m,
			_: $wi__input_show && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			a: "2:23",
			m: "5:10"
		}) || $fg__a && _patch_write($scope2_id, "PatchMarkedWrite:a", a, !_server_guard($scope2_reason, 1));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 0, $scope0_id);
			AliasBox.content({
				o: input.o,
				a: input.a
			});
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:5/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "12:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:5/setup", "input_a");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a,
		on: $ui__input_show && on
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"],
		on: "1:8"
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
