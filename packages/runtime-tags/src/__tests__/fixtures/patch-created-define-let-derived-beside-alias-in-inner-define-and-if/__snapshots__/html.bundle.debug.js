// template.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<b> </b>";
const $Box_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($Inner_content__walks);
const $Box_content__template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button>flip</button>`)($Inner_content__template);
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": `__tests__/template.marko_1*shell #childScope/0>#childScope/0>__tests__/template.marko_4_Y#2:14/subscribe!#childScope/0>__tests__/template.marko_2;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`,
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell __tests__/template.marko_3_w#2:13/setup;D ;<i> </i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_b = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1), $fg__input_f = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const Box = { content: _content("__tests__/template.marko_2*content", ({ o, a, b, f }) => {
		const $scope2_id = _scope_id();
		const $Box_content__Y__closures = new Set();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		let obj = o;
		const m = obj + "!";
		const w = m + a;
		const Y = m + obj;
		const Inner = { content: _content("__tests__/template.marko_4*content", ({ z }) => {
			const $scope4_id = _scope_id();
			const $scope4_reason = _scope_reason(), $fg__z = _filled_guard($scope4_reason, 0);
			_html(`<b>${_text_mark($scope4_id, "#text/0", Y + z)}</b>`);
			!_client_guard($scope4_reason, 0) && _patch_render($scope4_id, "__tests__/template.marko_4_Y#2:14_z#3/setup", $fg__z && "z");
			_subscribe($Box_content__Y__closures, _scope($scope4_id, {
				z,
				_: _scope_with_id($scope2_id)
			}, "__tests__/template.marko", "7:4", { z: "7:19" }), "__tests__/template.marko_4_Y#2:14/subscribe") || $fg__z && _patch_write($scope4_id, "PatchMarkedWrite:z", z, !_server_guard($scope4_reason, 0));
		}, $scope2_id) };
		_set_scope_reason(_updates_from($scope2_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
		Inner.content({ z: b });
		_patch_child_end();
		_if(() => {
			if (f) {
				const $scope3_id = _scope_id();
				_html(`<i>${_text_mark($scope3_id, "#text/0", w)}</i>`);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "11:4");
				return 0;
			}
		}, $scope2_id, "#text/1", 1, _write_guard($scope2_reason, 3), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope2_reason, 3);
		_html(`<button>flip</button>${_el_mark($scope2_id, "#button/2")}`);
		_script($scope2_id, "__tests__/template.marko_2");
		_patch_render($scope2_id, "__tests__/template.marko_2_a#6_m#10/setup", $fg__a && "a");
		_filled_guard($scope2_reason, 0) && _patch_let($scope2_id, "__tests__/template.marko_2_obj#9/fill", obj);
		_scope($scope2_id, {
			a,
			w: _write_if($scope2_reason, 3) && w,
			Y: _write_if($scope2_reason, 2) && Y,
			"ClosureScopes:Y/16": $Box_content__Y__closures,
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "1:2", {
			a: "1:18",
			m: "4:10",
			w: "5:10",
			Y: "6:10"
		}) || $fg__a && _patch_write($scope2_id, "PatchMarkedWrite:a", a, 1);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 5 | _updates_from($scope0_reason, 4) << 7);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			Box.content({
				o: input.o,
				a: "A",
				b: input.b,
				f: input.f
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_b#0:5/setup");
			_client_guard($scope0_reason, 4) && _patch_render($scope1_id, "__tests__/template.marko_1_input_f#0:6/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope2)
			}, "__tests__/template.marko", "14:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_b#0:5/setup", "input_b");
	$fg__input_f && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_f#0:6/setup", "input_f");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		input_b: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.b,
		input_f: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 4)) && input.f
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_b: ["input.b"],
		input_f: ["input.f"]
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 2)), $fg__input_b && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3)), $fg__input_f && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_f", input.f, !_server_guard($scope0_reason, 4)));
}, 1);
