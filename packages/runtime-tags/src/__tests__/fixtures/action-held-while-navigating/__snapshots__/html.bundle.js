// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let go = _action($scope0_id, "a0");
	let save = _action($scope0_id, "a1");
	_html(`<a href=/next>${_text_mark($scope0_id, "b", go.pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "a")}<form method=POST action=/save><button>${_text_mark($scope0_id, "d", save.pending ? "saving" : "save")}</button></form>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		e: go,
		g: save
	});
}, 1);
