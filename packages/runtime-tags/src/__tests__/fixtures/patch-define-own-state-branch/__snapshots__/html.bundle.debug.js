// template.marko
const $Panel_content__walks = "b%b b";
const $Panel_content__template = "<!><!><button>toggle</button>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)($Panel_content__walks);
const $setup = [[], ["#childScope/0>__tests__/template.marko/effect#1"]];
_shells({ "__tests__/template.marko": `__tests__/template.marko !#childScope/0>__tests__/template.marko/effect#1;${((_w0) => `b/${_w0}&`)($Panel_content__walks)};${((_w0) => `<!>${_w0}`)($Panel_content__template)}` });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const Panel = { content: _content("__tests__/template.marko/content#0", ({ label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__label = _filled_guard($scope1_reason, 0);
		let open = false;
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "#text/0", label, _write_guard($scope1_reason, 0))}</em>`);
				_client_guard($scope1_reason, 0) && _patch_render($scope2_id, "__tests__/template.marko/setup/label#3");
				_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_html(`<button>toggle</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		$fg__label && _patch_render($scope1_id, "__tests__/template.marko/setup/label#3", "label");
		_patch_let($scope1_id, "__tests__/template.marko/fill/open#2", open);
		_scope($scope1_id, {
			label,
			open
		}, "__tests__/template.marko", "1:2", {
			label: "1:17",
			open: "2:8"
		}) || $fg__label && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	Panel.content({ label: input.label });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
