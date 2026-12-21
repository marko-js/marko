// components/child.marko
const $template$2 = "<button><!>:<!></button>";
const $walks$2 = " D%c%l";
const $setup$2 = [[], ["__tests__/components/child.marko/effect#0"]];
_shells({ "__tests__/components/child.marko": "__tests__/components/child.marko !__tests__/components/child.marko/effect#0; D%c%;<button><!>:<!></button>" });
var child_default = _template("__tests__/components/child.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/components/child.marko/effect#0");
	_patch_let($scope0_id, "__tests__/components/child.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/components/child.marko", 0, { count: "1:6" });
});

// components/wrapper.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/components/child.marko", flush, "ready:__tests__/components/child.marko");
const $setup$1 = [[]];
_shells({
	"__tests__/components/wrapper.marko": "__tests__/components/wrapper.marko; ;<section></section>",
	"__tests__/components/wrapper.marko/shell#0": [[
		[],
		[],
		["#childScope/1>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$2)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$2)}`]
});
var wrapper_default = _template("__tests__/components/wrapper.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<section>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/1", 0);
			$Child_withLoadAssets({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/components/wrapper.marko/setup/input_label#1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope)
			}, "__tests__/components/wrapper.marko", "4:4");
			return 0;
		}
	}, $scope0_id, "#section/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/components/wrapper.marko/shell#0"], $scope0_reason, 0);
	_html(`</section>${_el_mark($scope0_id, "#section/0", $wg__input_show)}`);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/components/wrapper.marko/setup/input_label#1", "input_label");
	_scope($scope0_id, { input_label: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }, "__tests__/components/wrapper.marko", 0, { input_label: ["input.label"] }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; ;<main></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_show = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let mounted = false;
	_html("<main>");
	_if(() => {
		if (mounted) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			wrapper_default({
				show: input.show,
				label: input.label
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_show#2");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_label#3");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope) }, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#main/0", 1, 1, 1, "</main>", 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_show#2", "input_show");
	$fg__input_label && _patch_render($scope0_id, "__tests__/template.marko/setup/input_label#3", "input_label");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mounted#1", mounted);
	_scope($scope0_id, {
		input_show: input.show,
		input_label: input.label
	}, "__tests__/template.marko", 0, {
		input_show: ["input.show"],
		input_label: ["input.label"]
	}) || ($fg__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 1)), $fg__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)));
}, 1);
