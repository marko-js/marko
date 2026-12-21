// template.marko
const $Box_content__walks = "D lD l b";
const $Box_content__template = "<b> </b><i> </i><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": `__tests__/template.marko/shell#2 !#childScope/0>__tests__/template.marko/effect#1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_b = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Box = { content: _content("__tests__/template.marko/content#0", ({ o, a, b }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1), $fg__b = _filled_guard($scope2_reason, 2);
		let obj = o;
		const m = obj + "!";
		const w = m + a;
		const Y = m + obj;
		_html(`<b>${_text_mark($scope2_id, "#text/0", Y + b)}</b><i>${_text_mark($scope2_id, "#text/1", w)}</i><button>flip</button>${_el_mark($scope2_id, "#button/2")}`);
		_script($scope2_id, "__tests__/template.marko/effect#1");
		_patch_render($scope2_id, "__tests__/template.marko/setup/a+m#6", $fg__a && "a");
		!_client_guard($scope2_reason, 2) && _patch_render($scope2_id, "__tests__/template.marko/setup/b+Y#7", $fg__b && "b");
		_filled_guard($scope2_reason, 0) && _patch_let($scope2_id, "__tests__/template.marko/fill/obj#5", obj);
		_scope($scope2_id, {
			a,
			b,
			Y: _write_if($scope2_reason, 2) && Y
		}, "__tests__/template.marko", "1:2", {
			a: "1:18",
			b: "1:21",
			m: "4:10",
			Y: "6:10"
		}) || ($fg__a && _patch_write($scope2_id, "PatchMarkedWrite:a", a, 1), $fg__b && _patch_write($scope2_id, "PatchMarkedWrite:b", b, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 5);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Box.content({
				o: input.o,
				a: "A",
				b: input.b
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_o#3");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_b#4");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_o#3", "input_o");
	$fg__input_b && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_b#4", "input_b");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		input_b: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.b
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_b: ["input.b"]
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 2)), $fg__input_b && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 3)));
}, 1);
