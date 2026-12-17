// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.obj.count;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { g: count });
});

// parent.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
var parent_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	$Child_withLoadAssets({ obj: { count: 0 } });
});

// template.marko
const $Parent_withLoadAssets = withLoadAssets(() => parent_default, "b", flush, "_b");
var template_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Parent_withLoadAssets({});
	_script($scope0_id, "c0", 0);
}, 1);
