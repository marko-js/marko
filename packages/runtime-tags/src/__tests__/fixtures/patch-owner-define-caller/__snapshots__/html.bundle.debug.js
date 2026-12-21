// template.marko
const $Row_content__walks = " D l";
const $Row_content__template = "<p> </p>";
const $template = "<!><!><output><!> <!></output>";
const $walks = "b%bD%c%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%bD%c%;<!><!><output><!> <!></output>",
	"__tests__/template.marko/shell#3": `__tests__/template.marko/shell#3 !#childScope/0>__tests__/template.marko/effect#2;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($Row_content__walks)};${$Row_content__template}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	$fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
	let picked = "";
	const Row = { content: _content("__tests__/template.marko/content#1", ({ item, pick }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<p>${_text_mark($scope2_id, "#text/1", item.text, _write_guard($scope2_reason, 1), $scope2_reason, 1)}</p>${_el_mark($scope2_id, "#p/0")}`);
		_script($scope2_id, "__tests__/template.marko/effect#2");
		_scope($scope2_id, {
			item_id: item?.id,
			pick
		}, "__tests__/template.marko", "2:2", {
			item_id: ["item.id", "2:15"],
			pick: "2:21"
		}) || (_filled_guard($scope2_reason, 0) && _patch_write($scope2_id, "PatchMarkedWrite:item_id", item?.id, !_server_guard($scope2_reason, 0)), _filled_guard($scope2_reason, 2) && _patch_write($scope2_id, "PatchMarkedWrite:pick", pick, !_server_guard($scope2_reason, 2)));
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3 | _updates_from($scope0_reason, 1) << 5);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		Row.content({
			item,
			pick: _bind_resume((id) => {
				picked = id + input.label;
			}, "__tests__/template.marko/fn/$pick#0", $scope1_id)
		});
		_patch_child_end();
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#4");
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "5:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 0);
	_html(`<output>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)} ${_text_mark($scope0_id, "#text/2", picked, 2, 0, 0)}</output>`);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#4", "input_label");
	_scope($scope0_id, { input_label: input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] });
}, 1);
