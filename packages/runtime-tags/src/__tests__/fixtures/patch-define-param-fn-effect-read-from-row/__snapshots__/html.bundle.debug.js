// template.marko
const $Show_content__walks = " b b";
const $Show_content__template = "<button class=call>call</button><pre></pre>";
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<output id=out></output><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;b%;<!><!><!>",
	"__tests__/template.marko/shell#5": `__tests__/template.marko/shell#5;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Show_content__walks)};${$Show_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $sg__input_items = _server_guard($scope0_reason, 1), $fg__input_items = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $fg__fn = _filled_guard($scope2_reason, 0);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "#button/0")}<pre></pre>${_el_mark($scope2_id, "#pre/1")}`);
		_script($scope2_id, "__tests__/template.marko/effect/fn#2", 1, $fg__fn);
		_scope($scope2_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" }) || $fg__fn && _patch_write($scope2_id, "PatchMarkedWrite:fn", fn, !_server_guard($scope2_reason, 0));
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_for_of(input.items, (item) => {
				const $scope3_id = _scope_id();
				_filled_guard($scope0_reason, 1) && _patch_write($scope3_id, "PatchMarkedWrite:item", item, !$sg__input_items);
				_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
				const $childScope = _peek_scope_id($scope3_id, "#childScope/0", 0);
				Show.content({ fn: _bind_resume(() => {
					document.getElementById("out").textContent = "v:" + item;
				}, "__tests__/template.marko/fn/$fn#0", $scope3_id) });
				_patch_child_end();
				_scope($scope3_id, {
					item,
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "12:4", { item: "12:8" });
			}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#5", $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_items#4");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#3"], $scope0_reason, 0);
	$fg__input_items && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_items#4", "input_items");
	_scope($scope0_id, { input_items: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.items }, "__tests__/template.marko", 0, { input_items: ["input.items"] }) || $fg__input_items && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_items", input.items, !$sg__input_items);
}, 1);
