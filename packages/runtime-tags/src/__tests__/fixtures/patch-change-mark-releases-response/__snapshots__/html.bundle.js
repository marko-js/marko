// tags/reader.marko
const $template = "<output></output>";
const $setup$1 = [[]];
_shells({ b: "b; ;<output></output>" });
var reader_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_read = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const read = input.read;
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_read);
	_scope($scope0_id, { e: read }) || $fg__input_read && _patch_write($scope0_id, "xe", read, !_server_guard($scope0_reason, 0));
});

// template.marko
const $Reader_withLoadAssets = withLoadAssets(() => reader_default, "b", flush, "_b");
const $setup = [
	[],
	[],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b%b/${_w0}&b`)(" b")};${((_w0) => `<output></output><!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 0));
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	$Reader_withLoadAssets({ read: _bind_resume(function() {
		return input.title + "!";
	}, "a0", $scope0_id) });
	_patch_child_end();
	_script($scope0_id, "a1", 1, $fg__input_title);
	_scope($scope0_id, {
		f: input.title,
		c: _existing_scope($childScope)
	});
}, 1);
