// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.obj.count;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/child.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/child.marko", 0, { count: "1:6" });
});

// parent.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush, "ready:__tests__/child.marko");
var parent_default = _template("__tests__/parent.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let obj = { count: 0 };
	$Child_withLoadAssets({ obj });
});

// template.marko
const $Parent_withLoadAssets = withLoadAssets(() => parent_default, "__tests__/parent.marko", flush, "ready:__tests__/parent.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	$Parent_withLoadAssets({});
	_script($scope0_id, "__tests__/template.marko/effect#0", 0);
}, 1);
