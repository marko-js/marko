// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [busy, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#1/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending)}</p>`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
