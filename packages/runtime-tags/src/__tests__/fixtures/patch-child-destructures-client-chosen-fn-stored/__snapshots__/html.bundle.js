// tags/label-view.marko
const $template = "<output> </output>";
const $walks = " D l";
const $setup$1 = [[]];
_shells({ b: "b; D ;<output> </output>" });
var label_view_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_get = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<output>${_text_mark($scope0_id, "b", input.get(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_get);
	_scope($scope0_id, { e: input.get }) || $fg__input_get && _patch_write($scope0_id, "xe", input.get, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !$sg__input_title);
	let upper = false;
	const up = _bind_resume(() => "U" + input.title, "a0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "a1", $scope0_id);
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	label_view_default({ get: low });
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_render($scope0_id, "a3", (($fg__input_title ? " g" : "") + ($fg__input_title ? " h" : "")).slice(1));
	_patch_let($scope0_id, "a4", upper);
	_scope($scope0_id, {
		e: input.title,
		f: upper,
		g: up,
		h: low,
		a: _existing_scope($childScope)
	}) || ($fg__input_title && _patch_write($scope0_id, "xg", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "xh", low, !$sg__input_title));
}, 1);
