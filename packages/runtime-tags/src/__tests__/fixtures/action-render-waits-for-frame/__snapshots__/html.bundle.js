// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let [go, pending] = _action($scope0_id, "a0");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", count)} ${_text_mark($scope0_id, "c", pending ? "pending" : "idle", 2)}</a>${_el_mark($scope0_id, "a")}<input>${_el_mark($scope0_id, "d")}<button>${_text_mark($scope0_id, "f", count)}</button>${_el_mark($scope0_id, "e")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		g: count,
		i: go
	});
}, 1);
