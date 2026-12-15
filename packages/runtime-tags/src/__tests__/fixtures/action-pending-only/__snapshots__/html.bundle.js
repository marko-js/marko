// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [busy, pending] = _action($scope0_id, "a0");
	_html(`<p>${_text_mark($scope0_id, "a", pending)}</p>`);
	_scope($scope0_id, {});
}, 1);
