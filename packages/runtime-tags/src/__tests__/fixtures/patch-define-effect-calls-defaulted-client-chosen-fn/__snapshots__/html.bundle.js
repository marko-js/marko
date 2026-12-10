// template.marko
const $Show_content__walks = " b";
const $Show_content__template = "<output></output>";
_shells({ a: `a !a5;${((_w0) => `/${_w0}& b`)($Show_content__walks)};${((_w0) => `${_w0}<button>toggle</button>`)($Show_content__template)}` });
function $g() {
	return "none";
}
_resume("a2", $g);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_title = _server_guard($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !$sg__input_title);
	let upper = false;
	const up = _bind_resume(() => "U" + input.title, "a0", $scope0_id);
	const low = _bind_resume(() => "l" + input.title, "a1", $scope0_id);
	const Show = { content: _content("a3", ({ get }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const g = get ?? $g;
		_html(`<output></output>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a4");
		_scope($scope1_id, { e: g });
	}, $scope0_id) };
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Show.content({ get: low });
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a5");
	_patch_render($scope0_id, "a6", (($fg__input_title ? " g" : "") + ($fg__input_title ? " h" : "")).slice(1));
	_patch_let($scope0_id, "a7", upper);
	_scope($scope0_id, {
		e: input.title,
		f: upper,
		g: up,
		h: low,
		a: _existing_scope($childScope)
	}) || ($fg__input_title && _patch_write($scope0_id, "xg", up, !$sg__input_title), $fg__input_title && _patch_write($scope0_id, "xh", low, !$sg__input_title));
}, 1);
