// template.marko
const $Panel_content__walks = "D l";
const $Panel_content__template = "<em> </em>";
_shells({
	a0: "a0",
	a: `a !a1;${((_w0) => `/${_w0}&%b b`)($Panel_content__walks)};${((_w0) => `${_w0}<!><button>toggle</button>`)($Panel_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = false;
	const Panel = { content: _content_resume("a0", (props) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "a", JSON.stringify(props), _write_guard($scope1_reason, 0), $scope1_reason, 0)}</em>`);
		_scope($scope1_id, {});
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Panel.content({ label: input.label });
	_patch_child_end();
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : Panel, { label: input.label }, 8);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a1");
	_patch_write($scope0_id, "wh", Panel, 1);
	_patch_render($scope0_id, "a2", $fg__input_label && "f");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		f: input.label,
		g: open,
		h: Panel,
		a: _existing_scope($childScope)
	}) || $fg__input_label && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0));
}, 1);
