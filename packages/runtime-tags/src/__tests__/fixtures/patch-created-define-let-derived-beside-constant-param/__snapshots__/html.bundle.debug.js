// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<i> </i><button>flip</button>";
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": `__tests__/template.marko/shell#2 !#childScope/0>__tests__/template.marko/effect#1;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks)};${$Box_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_o = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const Box = { content: _content("__tests__/template.marko/content#0", ({ o, a }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__a = _filled_guard($scope2_reason, 1);
		let obj = o;
		const m = obj + "!";
		const w = m + a;
		_html(`<i>${_text_mark($scope2_id, "#text/0", w)}</i><button>flip</button>${_el_mark($scope2_id, "#button/1")}`);
		_script($scope2_id, "__tests__/template.marko/effect#1");
		_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "PatchWrite:m", m, 1);
		_patch_render($scope2_id, "__tests__/template.marko/setup/a+m#4", $fg__a && "a");
		_scope($scope2_id, { a }, "__tests__/template.marko", "1:2", {
			a: "1:18",
			m: "3:10"
		}) || $fg__a && _patch_write($scope2_id, "PatchMarkedWrite:a", a, 1);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			Box.content({
				o: input.o,
				a: "A"
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_o#3");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 0);
	$fg__input_o && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_o#3", "input_o");
	_scope($scope0_id, { input_o: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.o }, "__tests__/template.marko", 0, { input_o: ["input.o"] }) || $fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 1));
}, 1);
