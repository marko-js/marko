// tags/widget/index.marko
const $template$1 = "<em><!> x<!></em><button class=bump>+</button>";
const $walks$1 = "D%c%l b";
const $setup$1 = [[], ["__tests__/tags/widget/index.marko/effect#0"]];
_shells({ "__tests__/tags/widget/index.marko": "^__tests__/tags/widget/index.marko !__tests__/tags/widget/index.marko/effect#0;D%c%l ;<em><!> x<!></em><button class=bump>+</button>" });
_stateful_return("__tests__/tags/widget/index.marko");
var widget_default = _template("__tests__/tags/widget/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 1;
	_html(`<em>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)} x${_text_mark($scope0_id, "#text/1", count, 2)}</em><button class=bump>+</button>${_el_mark($scope0_id, "#button/2")}`);
	const $return = count;
	_script($scope0_id, "__tests__/tags/widget/index.marko/effect#0");
	_patch_let($scope0_id, "__tests__/tags/widget/index.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/tags/widget/index.marko", 0, { count: "1:6" });
	return $return;
});

// template.marko
const $template = "<main><!><button class=toggle>t</button></main>";
const $walks = "D%b l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;D%b ;<main><!><button class=toggle>t</button></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let show = true;
	_html("<main>");
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			let w = widget_default({ label: input.label });
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/w#1");
			_patch_child_end();
			_html(`<p class=echo>${_text_mark($scope1_id, "#text/2", w)}</p>`);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:4");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "#button/1")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/show#2", show);
	_scope($scope0_id, {
		input_label: input.label,
		show
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		show: "1:6"
	}) || $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 0));
}, 1);
