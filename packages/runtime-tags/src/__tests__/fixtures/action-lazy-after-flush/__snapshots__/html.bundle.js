// child.marko
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "a0");
	_html(`<button class=go>${_text_mark($scope0_id, "b", pending ? "pending" : "idle")}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, { d: go });
});

// template.marko
withLoadAssets(() => child_default, "a", flush, "_a");
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=open>open</button>${_el_mark($scope0_id, "a")}<button class=bump>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "d");
	_script($scope0_id, "b0");
	_scope($scope0_id, { f: n });
}, 1);
