// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "Ann";
	_html(`<button>${_text_mark($scope0_id, "b", name)}</button>${_el_mark($scope0_id, "a")}`);
	({ content: _content("a1", ({ icon, ...rest }) => {
		_scope_id();
		_scope_reason();
		_html(`<p>${_escape(String(rest.icon?.label))}</p>`);
	}, $scope0_id) }).content({ icon: attrTag({}) });
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: name });
}, 1);
